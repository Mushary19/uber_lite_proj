from rest_framework.routers import DefaultRouter

from users.apiviewsets.user import UserViewSet

router = DefaultRouter()

router.register("", UserViewSet, basename="users")

urlpatterns = [] + router.urls
