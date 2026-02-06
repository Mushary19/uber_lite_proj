from rest_framework.routers import DefaultRouter

from inventories.apiviewsets.inventory import InventoryViewSet


router = DefaultRouter()

router.register("", InventoryViewSet, basename="inventories")

urlpatterns = [] + router.urls
