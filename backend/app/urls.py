"""
URL configuration for app project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from payments.apiviewsets.webhook import StripeWebhookView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/v1/auth/", include("auth.urls"), name="auth"),
    path("api/v1/users/", include("users.urls"), name="users"),
    path("api/v1/products/", include("products.urls"), name="products"),
    path("api/v1/inventories/", include("inventories.urls"), name="inventories"),
    path("api/v1/orders/", include("orders.urls"), name="orders"),
    path("webhooks/stripe/", StripeWebhookView.as_view(), name="stripe-webhook"),
    # path("api/payments/", include("payments.urls"), name="payments"),
]
