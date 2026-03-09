from django.db import models
from common.models.base import TimeStampedModel


class Inventory(TimeStampedModel):
    product = models.OneToOneField(
        "products.Product", on_delete=models.CASCADE, related_name="inventory"
    )
    quantity = models.PositiveIntegerField()

    class Meta:
        verbose_name_plural = "Inventories"

        constraints = [
            models.CheckConstraint(
                check=models.Q(quantity__gte=0),
                name="inventory_quantity_non_negative",
            )
        ]

    def __str__(self):
        return f"{self.product.name} {self.quantity}"
