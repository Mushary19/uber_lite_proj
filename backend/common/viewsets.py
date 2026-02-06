from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated


class AuthenticatedViewSet(ModelViewSet):
    authentication_classes = [IsAuthenticated]

    def get_queryset(self):
        return super().get_queryset()
