import { Plus } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Layout } from "../components/Layout"
import { OrderModal } from "../components/OrderModal"
import { useLoadOrder } from "../hooks/order/useOrder"
import { IOrder } from "../types/order"

export function Orders() {
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { data: orders, isLoading } = useLoadOrder()

  const handleOrderCreated = () => {}

  return (
    <Layout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Orders</h2>
            <p className="text-gray-600 mt-2">Track all customer orders</p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
          >
            <Plus size={20} />
            Create Order
          </button>
        </div>

        <OrderModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={handleOrderCreated}
        />

        {isLoading ? (
          <p className="text-gray-600">Loading orders...</p>
        ) : orders?.results?.length === 0 ? (
          <p className="text-gray-600">No orders yet.</p>
        ) : (
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Products
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Total Amount
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {orders?.results?.map((order: IOrder) => {
                  const productNames =
                    order.items
                      ?.map((item: any) => item.product?.name)
                      .join(", ") || "-"

                  const totalQuantity =
                    order.items?.reduce(
                      (sum: number, item: any) => sum + item.quantity,
                      0,
                    ) || 0

                  return (
                    <tr
                      key={order.id}
                      onClick={() => navigate(`/orders/${order.id}`)}
                      className="hover:bg-gray-50 cursor-pointer"
                    >
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {productNames}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-900">
                        {totalQuantity}
                      </td>

                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            order.status === "COMPLETED" ||
                            order.status === "PAID"
                              ? "bg-green-700 text-white"
                              : order.status === "FAILED"
                                ? "bg-red-600 text-white"
                                : "bg-yellow-600 text-white"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-900">
                        ${order.total_amount}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  )
}
