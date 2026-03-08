from payments.tasks import process_payment_task
from common.exception import IdempotencyConflictError, IdempotencyException
from common.idempotency.service import IdempotencyService
from payments.exception import PaymentException
from inventories.exception import InventoryException
from orders.exceptions import OrderException
from orders.services.order import OrderService
from orders.models.order import Order
from common.viewsets import AuthenticatedViewSet
from orders.serializers.order import OrderCreationSerializer, OrderSerializer
from rest_framework.response import Response
import hashlib
import json

import logging

logger = logging.getLogger(__name__)


class OrderViewSet(AuthenticatedViewSet):
    queryset = Order.objects.order_by("-created_at").prefetch_related("items")
    serializer_class = OrderSerializer

    def get_serializer_class(self):
        if self.action == "create":
            return OrderCreationSerializer
        return super().get_serializer_class()

    def create(self, request, *args, **kwargs):
        idempotency_key = request.headers.get("Idempotency-Key")
        if not idempotency_key:
            return Response({"error": "IdempotencyKey header is required"}, 400)

        request_hash = hashlib.sha256(
            json.dumps(request.data, sort_keys=True).encode()
        ).hexdigest()

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            cached_response, should_proceed = IdempotencyService.get_or_create(
                idempotency_key,
                request.user,
                request_hash,
            )
        except IdempotencyConflictError as e:
            return Response({"error": str(e)}, 409)

        if not should_proceed:
            return Response(cached_response, 200)

        order_items = serializer.validated_data["items"]
        payment_method_id = serializer.validated_data.get("payment_method_id")
        try:
            order, payment = OrderService.create_order(
                user=request.user,
                order_items_data=order_items,
                payment_method_id=payment_method_id,
            )
            process_payment_task.delay(payment.id)
            response_data = {
                "message": "Order created successfully.",
                "order_id": order.id,
            }
            IdempotencyService.complete(idempotency_key, request.user, response_data)
            return Response(response_data, 201)
        except (
            OrderException,
            InventoryException,
            PaymentException,
        ) as e:
            IdempotencyService.delete(idempotency_key, request.user)
            return Response({"error": str(e)}, 400)
        except Exception as e:
            IdempotencyService.delete(idempotency_key, request.user)
            logger.exception(e)
            return Response({"error": f"An unexpected error occurred."}, 500)

        # return Response({"message": "Order has created successfully."}, 201)
