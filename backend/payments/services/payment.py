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

        try:
            payment = Payment.objects.select_for_update().get(id=payment_id)
        except Payment.DoesNotExist:
            logger.error(f"Payment {payment_id} not found.")

        payment.attempts += 1

        try:
            payment.status = Payment.Status.SUCCESS
            payment.provider_reference = "simulated_ref"

        except Exception as e:
            logger.exception(e)
            payment.status = Payment.Status.FAILED

        finally:
            payment.save(update_fields=["attempts", "status", "provider_reference"])
