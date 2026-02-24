from rest_framework import serializers

from orders.serializers.order_item import OrderItemSerializer
from orders.models.order import Order


class OrderSerializer(serializers.ModelSerializer):
    order_items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = "__all__"
