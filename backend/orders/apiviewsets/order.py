from common.idempotency.service import IdempotencyService
from payments.exception import PaymentException
from inventories.exception import InventoryException
from orders.exceptions import OrderException
from orders.services.order import OrderService
from orders.models.order import Order
from common.viewsets import AuthenticatedViewSet
from orders.serializers.order import OrderSerializer
from rest_framework.response import Response
import hashlib
import json

import logging

logger = logging.getLogger(__name__)


class OrderViewSet(AuthenticatedViewSet):
    queryset = Order.objects.order_by("-created_at").prefetch_related("items")
    serializer_class = OrderSerializer

    def create(self, request, *args, **kwargs):
        idempotency_key = request.headers.get("Idempotency-Key")
        if not idempotency_key:
            return Response({"error": "IdempotencyKey header is required"}, 400)

        request_hash = hashlib.sha256(
            json.dumps(request.data, sort_keys=True).encode()
        ).hexdigest()

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        cached_response, should_proceed = IdempotencyService.get_or_create(
            idempotency_key,
            request.user,
            request_hash,
        )

        if not should_proceed:
            return Response(cached_response, 200)

        order_items = serializer.validated_data["order_item"]

        try:
            order = OrderService.create_order(
                user=request.user, order_items_data=order_items
            )
            response_data = {
                "message": "Order created successfully.",
                "order_id": order.id,
            }
            IdempotencyService.complete(idempotency_key, request.user, response_data)
        except (OrderException, InventoryException, PaymentException) as e:
            return Response({"error": str(e)}, 400)
        except Exception as e:
            logger.exception(e)
            return Response({"error": "An unexpected error occurred."}, 500)

        return Response({"message": "Order has created successfully."}, 201)
