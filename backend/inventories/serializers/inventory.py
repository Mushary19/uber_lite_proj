from rest_framework import serializers

from products.serializers.product import ProductSerializer
from inventories.models.inventory import Inventory


class InventorySerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)

    class Meta:
        model = Inventory
        fields = "__all__"
