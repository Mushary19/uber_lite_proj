from celery import shared_task

from payments.services.payment import PaymentService

import logging

logger = logging.getLogger(__name__)


@shared_task(bind=True, max_retries=3, acks_late=True)
def process_payment_task(self, payment_id):
    try:
        PaymentService.process_payment(payment_id)
    except Exception as e:
        logger.exception(f"Payment {payment_id} failed.")
        raise self.retry(
            exc=e,
            countdown=2**self.request.retries * 60,
        )
