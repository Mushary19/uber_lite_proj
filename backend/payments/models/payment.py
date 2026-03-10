from django.db import models
from common.models.base import TimeStampedModel


class Payment(TimeStampedModel):
    class Status(models.TextChoices):
        PENDING = "PENDING"
        SUCCESS = "SUCCESS"
        FAILED = "FAILED"

    order = models.OneToOneField(
        "orders.Order", on_delete=models.CASCADE, related_name="payment"
    )
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.PENDING
    )
    provider_reference = models.CharField(max_length=255, null=True, blank=True)
    # payment_method_id = models.CharField(max_length=255, null=True, blank=True)
    # stripe_payment_id = models.CharField(max_length=255, blank=True, null=True)
    failure_message = models.TextField(blank=True, null=True)
    attempts = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"Payment {self.id} ({self.status})"
