from inventories.exception import InsufficientStockError
from inventories.models.inventory import Inventory


class InventoryService:

    @staticmethod
    def deduct_from_inventory(order_items, product_ids):

        inventories = (
            Inventory.objects.select_for_update()
            .select_related("product")
            .filter(product_id__in=product_ids)
        )

        inventory_map = {inv.product_id: inv for inv in inventories}

        for item in order_items:
            inventory = inventory_map.get(item["product_id"])
            if not inventory or inventory.quantity < item["quantity"]:
                raise InsufficientStockError(
                    f"Insufficient stock for product {inventory.product.name}."
                )
            inventory.quantity -= item["quantity"]
        Inventory.objects.bulk_update(inventories, ["quantity"])
