from django.db import models
from common.models.base import TimeStampedModel


class Order(TimeStampedModel):
    class Status(models.TextChoices):

        PENDING = "PENDING"
        PROCESSING = "PROCESSING"
        RESERVED = "RESERVED"
        PAID = "PAID"
        COMPLETED = "COMPLETED"
        FAILED = "FAILED"

    user = models.ForeignKey(
        "users.User", on_delete=models.CASCADE, related_name="orders"
    )
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.PENDING
    )
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"Order {self.id}"
