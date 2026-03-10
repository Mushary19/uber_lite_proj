import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js"
import { ChevronLeft, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { v4 as uuidv4 } from "uuid"
import { useCreateOrder } from "../hooks/order/useOrder"
import { useLoadProducts } from "../hooks/product/useProduct"
import { OrderModalProps } from "./OrderModal"

export function OrderModalContent({
  isOpen,
  onClose,
  onSuccess,
}: OrderModalProps) {
  const idempotencyKey = useRef<string>(uuidv4())
  const stripe = useStripe()
  const elements = useElements()

  const [productId, setProductId] = useState<number | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [tab, setTab] = useState<"order" | "payment">("order")
  const [cardError, setCardError] = useState<string | null>(null)
  const [isProcessingCard, setIsProcessingCard] = useState(false)

  const { data: products } = useLoadProducts()
  const createOrderMutation = useCreateOrder()

  const selectedProduct = products?.results?.find(
    (p: any) => p.id === productId,
  )
  const totalAmount = selectedProduct
    ? selectedProduct?.product?.price * quantity
    : 0

  const handleNext = () => {
    if (tab === "order" && productId) {
      setTab("payment")
    }
  }

  const handlePrev = () => {
    if (tab === "payment") setTab("order")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setIsProcessingCard(true)
    setCardError(null)

    try {
      // request 1 — frontend → Stripe directly, get pm_xxx
      const { paymentMethod, error } = await stripe.createPaymentMethod({
        type: "card",
        card: elements.getElement(CardElement)!,
      })

      if (error) {
        setCardError(error.message || "Card error occurred.")
        return
      }

      // request 2 — frontend → your backend with items + pm_xxx
      createOrderMutation.mutate({
        body: {
          items: [{ product_id: productId!, quantity }],
          payment_method_id: paymentMethod.id,
        },
        idempotencyKey: idempotencyKey.current,
      })
    } finally {
      setIsProcessingCard(false)
    }
  }

  useEffect(() => {
    if (createOrderMutation.isSuccess) {
      onSuccess()
      onClose()
    }
  }, [createOrderMutation.isSuccess])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            {tab === "order" ? "Create Order" : "Payment"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setTab("order")}
            className={`flex-1 px-4 py-3 font-medium text-sm ${
              tab === "order"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Order
          </button>
          <button
            onClick={() => setTab("payment")}
            disabled={!productId}
            className={`flex-1 px-4 py-3 font-medium text-sm ${
              tab === "payment"
                ? "border-b-2 border-blue-600 text-blue-600"
                : productId
                  ? "text-gray-600 hover:text-gray-900"
                  : "text-gray-300 cursor-not-allowed"
            }`}
          >
            Payment
          </button>
        </div>

        {tab === "order" && (
          <form className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product
              </label>
              <select
                value={Number(productId)}
                onChange={(e) => setProductId(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select a product</option>
                {products?.results?.map((product: any) => (
                  <option key={product.id} value={product.id}>
                    {product.name} - ${product.price}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {selectedProduct && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${Number(totalAmount.toFixed(2))}
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!productId}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
              >
                Next
              </button>
            </div>
          </form>
        )}

        {tab === "payment" && (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Order Summary</p>
              <p className="text-sm">
                <span className="font-medium">Product:</span>{" "}
                {selectedProduct?.product?.name}
              </p>
              <p className="text-sm">
                <span className="font-medium">Quantity:</span> {quantity}
              </p>
              <p className="text-lg font-bold text-blue-600 mt-2">
                Total: ${totalAmount.toFixed(2)}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Details
              </label>
              <div className="border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-blue-500">
                <CardElement
                  options={{
                    style: {
                      base: { fontSize: "16px", color: "#374151" },
                      invalid: { color: "#ef4444" },
                    },
                  }}
                />
              </div>
            </div>

            {cardError && (
              <p className="text-red-600 text-sm bg-red-50 p-3 rounded">
                {cardError}
              </p>
            )}

            {createOrderMutation.error && (
              <p className="text-red-600 text-sm bg-red-50 p-3 rounded">
                {(createOrderMutation.error as any).response?.data?.error ||
                  "Failed to create order"}
              </p>
            )}

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handlePrev}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
              >
                <ChevronLeft size={18} />
                Previous
              </button>
              <button
                type="submit"
                disabled={isProcessingCard || createOrderMutation.isPending}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
              >
                {isProcessingCard || createOrderMutation.isPending
                  ? "Processing..."
                  : "Pay Now"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
