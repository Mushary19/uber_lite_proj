from inventories.models.inventory import Inventory
from common.viewsets import AuthenticatedViewSet
from inventories.serializers.inventory import InventorySerializer


class InventoryViewSet(AuthenticatedViewSet):
    queryset = Inventory.objects.order_by("-created_at").select_related("product")
    serializer_class = InventorySerializer
