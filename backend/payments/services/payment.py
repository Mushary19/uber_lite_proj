from django.db import IntegrityError, transaction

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

        try:
            # stripe
            provider_reference = "simulated_ref"
            Payment.objects.filter(id=payment_id).update(
                status=Payment.Status.SUCCESS,
                provider_reference=provider_reference,
            )
        except Exception as e:
            logger.exception(e)
            Payment.objects.filter(id=payment_id).update(
                status=Payment.Status.FAILED,
            )
            raise
        # finally:
        #     payment.save(update_fields=["attempts", "status", "provider_reference"])
