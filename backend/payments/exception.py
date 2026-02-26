class PaymentException(Exception):
    pass


class PaymentAlreadyExistError(PaymentException):
    def __init__(self):
        super().__init__("Payment already exists for this order")
