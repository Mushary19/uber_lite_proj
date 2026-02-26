class IdempotencyException(Exception):
    pass


class IdempotencyConflictError(IdempotencyException):
    def __init__(self, msg):
        super().__init__(msg)
