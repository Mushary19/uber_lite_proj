from products.serializers.product import ProductSerializer
from common.viewsets import AuthenticatedViewSet
from products.models.product import Product


class ProductViewSet(AuthenticatedViewSet):
    queryset = Product.objects.order_by("-created_at")
    serializer_class = ProductSerializer
