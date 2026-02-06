from django.contrib.auth.models import AbstractUser
from django.db import models

from common.models.base import TimeStampedModel
from users.managers import UserManager


class User(AbstractUser, TimeStampedModel):
    username = None  # remove username
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    objects = UserManager()

    def __str__(self):
        return self.email
