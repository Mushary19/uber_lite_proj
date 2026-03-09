import stripe
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from payments.services.payment import PaymentService

import logging


logger = logging.getLogger(__name__)


class StripeWebhookView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        payload = request.body
        sig_header = request.META.get("HTTP_STRIPE_SIGNATURE")

        try:
            event = stripe.Webhook.construct_event(
                payload, sig_header, settings.STRIPE_WEBHOOK_SECRET
            )
        except ValueError:
            logger.error("Invalid webhook payload")
            return Response({"error": "Invalid payload"}, 400)
        except stripe.error.SignatureVerificationError:
            logger.error("Invalid webhook signature")
            return Response({"error": "Invalid signature"}, 400)

        if event.type == "payment_intent.succeeded":
            PaymentService.handle_payment_success(event.data.object)
        elif event.type == "payment_intent.payment_failed":
            PaymentService.handle_payment_failure(event.data.object)

        return Response({"status": "ok"}, 200)
