from django.db import models
from common.models.base import TimeStampedModel


class TaskExecution(TimeStampedModel):

    class Status(models.TextChoices):
        PENDING = "PENDING"
        PROCESSING = "PROCESSING"
        FAILED = "FAILED"
        COMPLETED = "COMPLETED"

    task_id = models.CharField(max_length=255, unique=True)
    task_name = models.CharField(max_length=255)
    related_object_id = models.CharField(max_length=255, null=True, blank=True)
    status = models.CharField(
        max_length=50, choices=Status.choices, default=Status.PENDING
    )
    retries = models.PositiveIntegerField(default=0)
    started_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.task_name}, {self.status}"
