from django.contrib import admin

from common.idempotency.models import IdempotencyKey
from common.tasks.models import TaskExecution

# Register your models here.
admin.site.register(IdempotencyKey)
admin.site.register(TaskExecution)
