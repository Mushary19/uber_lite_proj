import stripe
from django.conf import settings

stripe.api_key = settings.STRIPE_SECRET_KEY


class StripeService:

    @staticmethod
    def create_payment_intent(
        amount, currency, payment_method_id, idempotency_key, stripe_customer_id
    ):
        return stripe.PaymentIntent.create(
            amount=int(amount * 100),
            currency=currency,
            customer=stripe_customer_id,
            payment_method=payment_method_id,
            confirm=True,
            idempotency_key=idempotency_key,
        )

    @staticmethod
    def get_or_create_stripe_customer(user):

        if user.stripe_customer_id:
            return user.stripe_customer_id

        customer = stripe.Customer.create(email=user.email)
        user.stripe_customer_id = customer.id
        user.save(update_fields=["stripe_customer_id"])

        return customer.id

    @staticmethod
    def refund(payment_intent_id):
        return stripe.Refund.create(payment_intent=payment_intent_id)
