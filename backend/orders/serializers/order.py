from rest_framework import serializers

from orders.serializers.order_item import (
    OrderItemCreationSerializer,
    OrderItemSerializer,
)
from orders.models.order import Order


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    payment_method_id = serializers.CharField(required=False, allow_null=True)

    class Meta:
        model = Order
        fields = "__all__"


class OrderCreationSerializer(serializers.Serializer):
    items = OrderItemCreationSerializer(many=True)

    def validate_items(self, value):
        if not value:
            raise serializers.ValidationError("Order cannot be empty")
        return value
