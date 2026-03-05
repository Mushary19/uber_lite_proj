from products.serializers.product import ProductSerializer
from common.viewsets import AuthenticatedViewSet
from products.models.product import Product
from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page


class ProductViewSet(AuthenticatedViewSet):
    queryset = Product.objects.order_by("-created_at")
    serializer_class = ProductSerializer

    @method_decorator(cache_page(60 * 15, key_prefix="product_list"))
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)
