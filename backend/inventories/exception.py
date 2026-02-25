class InventoryException(Exception):
    pass


class InsufficientStockError(InventoryException):
    def __init__(self, msg):
        super().__init__(msg)
