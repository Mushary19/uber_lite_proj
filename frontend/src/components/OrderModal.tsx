import { X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { v4 as uuidv4 } from "uuid"
import { useCreateOrder } from "../hooks/order/useOrder"
import { useLoadProducts } from "../hooks/product/useProduct"

interface OrderModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export function OrderModal({ isOpen, onClose, onSuccess }: OrderModalProps) {
  const idempotencyKey = useRef<string>(uuidv4())

  const [productId, setProductId] = useState<number | null>(null)
  const [quantity, setQuantity] = useState(1)

  const { data: products } = useLoadProducts()

  const createOrderMutation = useCreateOrder()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createOrderMutation.mutate({
      body: { items: [{ product_id: productId!, quantity }] },
      idempotencyKey: idempotencyKey.current,
    })
  }

  useEffect(() => {
    if (createOrderMutation.isSuccess) return onClose()
  }, [createOrderMutation.isSuccess])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Create Order</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product
            </label>
            <select
              value={productId!}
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

          {createOrderMutation.error && (
            <p className="text-red-600 text-sm bg-red-50 p-3 rounded">
              {(createOrderMutation.error as any).response?.data?.error ||
                "Failed to create order"}
            </p>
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
              type="submit"
              disabled={createOrderMutation.isPending}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
            >
              {createOrderMutation.isPending ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
