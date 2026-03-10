from django.contrib.auth.models import AbstractUser
from django.db import models

from common.models.base import TimeStampedModel
from users.managers import UserManager


class User(AbstractUser, TimeStampedModel):
    username = None  # remove username
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=True)
    stripe_customer_id = models.CharField(max_length=255, blank=True, null=True)
    default_payment_method = models.CharField(max_length=255, null=True, blank=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    objects = UserManager()

    def __str__(self):
        return self.email
