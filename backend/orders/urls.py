from rest_framework.routers import DefaultRouter

from orders.apiviewsets.order import OrderViewSet
from orders.models.order_item import OrderItem

router = DefaultRouter()

router.register("order-item", OrderItem, basename="order-items")
router.register("", OrderViewSet, basename="orders")

urlpatterns = [] + router.urls
