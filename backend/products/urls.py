from rest_framework.routers import DefaultRouter

from products.apiviewsets.product import ProductViewSet

router = DefaultRouter()

router.register("", ProductViewSet, basename="products")

urlpatterns = [] + router.urls
