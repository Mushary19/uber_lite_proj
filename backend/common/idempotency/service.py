from common.exception import IdempotencyConflictError
from common.idempotency.models import IdempotencyKey
from django.db import transaction, IntegrityError


class IdempotencyService:
    @staticmethod
    @transaction.atomic
    def get_or_create(key, user, request_hash):

        try:
            record, created = IdempotencyKey.objects.select_for_update().get_or_create(
                key=key, user=user, defaults={"request_hash": request_hash}
            )
        except IntegrityError:
            record = IdempotencyKey.objects.select_for_update().get(key=key, user=user)
            created = False

        if not created:
            if record.request_hash != request_hash:
                raise IdempotencyConflictError(
                    "Key already used with different request data."
                )

            if record.is_completed:
                return record.response_data, False

            raise IdempotencyConflictError(
                "Request with this key is already being processed."
            )

        return None, True

    @staticmethod
    def complete(key, user, response_data):
        IdempotencyKey.objects.filter(key=key, user=user).update(
            response_data=response_data,
            is_completed=True,
        )

    @staticmethod
    def delete(idempotency, user):
        IdempotencyKey.objects.filter(key=idempotency, user=user).delete()
