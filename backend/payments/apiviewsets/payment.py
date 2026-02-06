from common.viewsets import AuthenticatedViewSet
from payments.models.payment import Payment
from payments.serializers.payment import PaymentSerializer


class PaymentViewSet(AuthenticatedViewSet):
    queryset = Payment.objects.order_by("-created_at")
    serializer_class = PaymentSerializer
