from inventories.exception import InventoryException
from orders.exceptions import OrderException
from orders.services.order import OrderService
from orders.models.order import Order
from common.viewsets import AuthenticatedViewSet
from orders.serializers.order import OrderSerializer
from rest_framework.response import Response

import logging

logger = logging.getLogger(__name__)


class OrderViewSet(AuthenticatedViewSet):
    queryset = Order.objects.order_by("-created_at").prefetch_related("items")
    serializer_class = OrderSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        order_items = serializer.validated_data["order_item"]

        try:
            OrderService.create_order(user=request.user, order_items_data=order_items)
        except (OrderException, InventoryException) as e:
            return Response({"error": str(e)}, 400)
        except Exception as e:
            logger.exception(e)
            return Response({"error": "An unexpected error occurred."}, 500)

        return Response({"message": "Order has created successfully."}, 201)
