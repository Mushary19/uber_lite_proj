class OrderException(Exception):
    pass


class EmptyOrderError(OrderException):
    def __init__(self):
        super().__init__("An order must contain at-least 1 item")


class InvalidOrderItemError(OrderException):
    def __init__(self, reason: str):
        super().__init__(f"Invalid order item: {reason}")


class OrderCreationError(OrderException):
    def __init__(self):
        super().__init__("Failed to create order, Please try again")
