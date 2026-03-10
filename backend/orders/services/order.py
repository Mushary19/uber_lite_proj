from payments.exception import PaymentException
from payments.services.payment import PaymentService
from inventories.services.inventory import InventoryService
from orders.exceptions import EmptyOrderError, InvalidOrderItemError
from products.models.product import Product
from orders.models.order import Order
from orders.models.order_item import OrderItem
from django.db import transaction


class OrderService:

    @staticmethod
    def create_order(user, order_items_data, payment_method_id):
        if not order_items_data:
            raise EmptyOrderError()

        if payment_method_id:
            user.default_payment_method = payment_method_id
            user.save(update_fields=["default_payment_method"])
        elif not user.default_payment_method:
            raise PaymentException("No payment method provided")

        product_ids = [item["product_id"] for item in order_items_data]

        with transaction.atomic():

            products = Product.objects.filter(id__in=product_ids).in_bulk()

            for item in order_items_data:
                if item["product_id"] not in products:
                    raise InvalidOrderItemError(
                        f"Product {item['product_id']} does not exist."
                    )

            order = Order.objects.create(user=user, total_amount=0)
            items = []
            for item in order_items_data:
                product = products[item["product_id"]]
                items.append(
                    OrderItem(
                        order=order,
                        product=product,
                        unit_price=product.price,
                        quantity=item["quantity"],
                    )
                )

            OrderItem.objects.bulk_create(items)
            InventoryService.deduct_from_inventory(order_items_data, product_ids)

            total = OrderService.calculate_order_total(items)
            order.total_amount = total
            order.save(update_fields=["total_amount"])
            payment = PaymentService.create_payment(order)
            return order, payment

    @staticmethod
    def calculate_order_total(items):
        return sum(item.unit_price * item.quantity for item in items)
