from rest_framework.routers import DefaultRouter

from orders.apiviewsets.order_item import OrderItemViewSet
from orders.apiviewsets.order import OrderViewSet

router = DefaultRouter()

router.register("order-item", OrderItemViewSet, basename="order-items")
router.register("", OrderViewSet, basename="orders")

urlpatterns = [] + router.urls
