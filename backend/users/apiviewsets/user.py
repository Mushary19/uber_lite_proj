from common.viewsets import AuthenticatedViewSet
from users.models import User
from users.serializers.user import UserSerializer


class UserViewSet(AuthenticatedViewSet):
    queryset = User.objects.order_by("-created_at")
    serializer_class = UserSerializer
