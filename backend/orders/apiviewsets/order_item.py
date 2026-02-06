from orders.models.order_item import OrderItem
from common.viewsets import AuthenticatedViewSet
from orders.serializers.order_item import OrderItemSerializer


class OrderItemViewSet(AuthenticatedViewSet):
    queryset = OrderItem.objects.order_by("-created_at")
    serializer_class = OrderItemSerializer
