from celery import shared_task

from common.tasks.models import TaskExecution
from payments.services.payment import PaymentService
from django.db import transaction
import logging
from django.utils import timezone

logger = logging.getLogger(__name__)

from datetime import timedelta

TASK_TIMEOUT = timedelta(minutes=5)


@shared_task(bind=True, max_retries=3, acks_late=True)
def process_payment_task(self, payment_id):
    task_id = self.request.id

    with transaction.atomic():
        execution, created = TaskExecution.objects.select_for_update().get_or_create(
            task_id=task_id,
            defaults={
                "task_name": "process_payment_task",
                "related_object_id": str(payment_id),
                "status": TaskExecution.Status.PROCESSING,
                "started_at": timezone.now(),
            },
        )

        if not created:
            if execution.status == TaskExecution.Status.COMPLETED:
                logger.info(f"Task {task_id} already completed, skipping.")
                return
            if execution.status == TaskExecution.Status.PROCESSING:
                is_stale = timezone.now() - execution.started_at > TASK_TIMEOUT
                if not is_stale:
                    logger.info(f"Task {task_id} already being processed, skipping.")
                    return

                logger.warning(f"Task {task_id} is stale, resetting")
                execution.status = TaskExecution.Status.PROCESSING
                execution.started_at = timezone.now()
                execution.save(update_fields=["status", "started_at"])

        try:
            PaymentService.process_payment(payment_id)
            execution.status = TaskExecution.Status.COMPLETED
            execution.save(update_fields=["status"])
        except Exception as e:
            execution.retries += 1
            execution.status = TaskExecution.Status.FAILED
            logger.exception(f"Payment {payment_id} failed.")
            execution.save(update_fields=["retries", "status"])
            raise self.retry(
                exc=e,
                countdown=2**self.request.retries * 60,
            )
