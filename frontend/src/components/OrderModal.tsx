import { Elements } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import { OrderModalContent } from "./OrderModalContent"

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

export interface OrderModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export function OrderModal(props: OrderModalProps) {
  return (
    <Elements stripe={stripePromise}>
      <OrderModalContent {...props} />
    </Elements>
  )
}
