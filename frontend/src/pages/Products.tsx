import { useState } from "react"
import { Layout } from "../components/Layout"
import { useLoadProducts } from "../hooks/product/useProduct"

export function Products() {
  const [cursor, setCursor] = useState<string | null>(null)
  const [cursorHistory, setCursorHistory] = useState<(string | null)[]>([null])
  const [historyIndex, setHistoryIndex] = useState(0)

  const { data: products, isLoading } = useLoadProducts()

  const handleNext = () => {
    if (products?.next) {
      const nextCursor = new URL(products.next).searchParams.get("cursor")
      const newHistory = [
        ...cursorHistory.slice(0, historyIndex + 1),
        nextCursor,
      ]
      setCursorHistory(newHistory)
      setHistoryIndex(newHistory.length - 1)
      setCursor(nextCursor)
    }
  }

  const handlePrev = () => {
    if (historyIndex > 0) {
      const prevIndex = historyIndex - 1
      setHistoryIndex(prevIndex)
      setCursor(cursorHistory[prevIndex])
    }
  }

  const hasPrev = historyIndex > 0
  const hasNext = !!products?.next

  return (
    <Layout>
      <div className="p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Products</h2>
          <p className="text-gray-600 mt-2">Manage your product catalog</p>
        </div>
        {isLoading ? (
          <p className="text-gray-600">Loading products...</p>
        ) : (
          <>
            <div className="overflow-x-auto bg-white rounded-lg shadow">
              <table className="w-full">
                <thead className="bg-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {products?.results?.map((product: any) => (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {product?.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        ${product?.price}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {product.description || "-"}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            product.is_active
                              ? "bg-green-700 text-white"
                              : "bg-gray-700 text-white"
                          }`}
                        >
                          {product.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-end gap-2 mt-4">
              <button
                onClick={handlePrev}
                disabled={!hasPrev}
                className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ← Previous
              </button>
              <button
                onClick={handleNext}
                disabled={!hasNext}
                className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next →
              </button>
            </div>
          </>
        )}
      </div>
    </Layout>
  )
}
