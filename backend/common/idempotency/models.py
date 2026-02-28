from django.db import models
from common.models.base import TimeStampedModel


class IdempotencyKey(TimeStampedModel):
    key = models.CharField(max_length=255)
    user = models.ForeignKey("users.User", on_delete=models.CASCADE)
    request_hash = models.CharField(max_length=64)
    response_data = models.JSONField(null=True, blank=True)
    is_completed = models.BooleanField(default=False)

    class Meta:
        unique_together = ("key", "user")

    def __str__(self):
        return f"{self.user.email} - {self.is_completed}"
