from django.db import models
from common.models.base import TimeStampedModel


class TaskExecution(TimeStampedModel):
    task_id = models.CharField(max_length=255, unique=True)
    task_name = models.CharField(max_length=255)
    related_object_id = models.CharField(max_length=255, null=True, blank=True)
    status = models.CharField(max_length=50)
    retries = models.PositiveIntegerField(default=0)
