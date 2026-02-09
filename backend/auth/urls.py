from django.urls import path

from backend.auth.views import RegisterView

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
]
