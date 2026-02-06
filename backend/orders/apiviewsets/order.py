from orders.models.order import Order
from common.viewsets import AuthenticatedViewSet
from orders.serializers.order import OrderSerializer


class OrderViewSet(AuthenticatedViewSet):
    queryset = Order.objects.order_by("-created_at")
    serializer_class = OrderSerializer
