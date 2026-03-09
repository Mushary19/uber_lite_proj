from django.db import IntegrityError, transaction
from payments.services.stripe import StripeService
from payments.exception import PaymentAlreadyExistError
from payments.models.payment import Payment

import logging

logger = logging.getLogger(__name__)


class PaymentService:

    @staticmethod
    def create_payment(order):
        try:
            return Payment.objects.create(
                order=order,
                amount=order.total_amount,
                status=Payment.Status.PENDING,
            )
        except IntegrityError:
            raise PaymentAlreadyExistError()

    @staticmethod
    def process_payment(payment_id):
        with transaction.atomic():
            try:
                payment = Payment.objects.select_for_update().get(id=payment_id)
            except Payment.DoesNotExist:
                logger.error(f"Payment {payment_id} not found.")
                return

            if payment.status != Payment.Status.PENDING:
                logger.info(f"Payment {payment_id} already processed, skipping.")
                return

            if payment.attempts >= 3:
                logger.error(f"Payment {payment_id} exceeded max attempts.")
                payment.status = Payment.Status.FAILED
                payment.save(update_fields=["status"])
                return

            payment.attempts += 1
            payment.save(update_fields=["attempts"])

            user = payment.order.user

            if not user.default_payment_method:
                logger.error(
                    f"No payment method for user {user.id}, payment {payment_id}"
                )
                Payment.objects.filter(id=payment_id).update(
                    status=Payment.Status.FAILED
                )
                return

        try:
            # stripe
            stripe_customer_id = StripeService.get_or_create_stripe_customer(user)

            intent = StripeService.create_payment_intent(
                amount=payment.amount,
                currency="usd",
                payment_method_id=user.default_payment_method,
                idempotency_key=f"payment_{payment.id}",
                stripe_customer_id=stripe_customer_id,
            )

            Payment.objects.filter(id=payment_id).update(
                # status=Payment.Status.SUCCESS,
                provider_reference=intent.id,
            )
        except Exception as e:
            logger.exception(e)
            Payment.objects.filter(id=payment_id).update(
                status=Payment.Status.FAILED,
            )
            raise
        # finally:
        #     payment.save(update_fields=["attempts", "status", "provider_reference"])

    @staticmethod
    def handle_payment_success(payment_intent):
        provider_reference = payment_intent.id

        Payment.objects.filter(provider_reference=provider_reference).update(
            status=Payment.Status.SUCCESS
        )

    @staticmethod
    def handle_payment_failure(payment_intent):
        provider_reference = payment_intent.id
        error_message = (
            payment_intent.last_payment_error.message
            if payment_intent.last_payment_error
            else "Payment failed"
        )

        Payment.objects.filter(provider_reference=provider_reference).update(
            status=Payment.Status.FAILED,
            failure_message=error_message,
        )
