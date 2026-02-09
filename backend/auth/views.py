from rest_framework.generics import GenericAPIView
from rest_framework import permissions
from rest_framework.response import Response
from auth.serializers.register import RegisterSerializer

# Create your views here.


class RegisterView(GenericAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response({"message": "Account registered successfully."}, 201)


class LoginView:
    pass


class LogoutView:
    pass
