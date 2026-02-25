import { useQuery } from "@tanstack/react-query"
import { Layout } from "../components/Layout"

export function Inventory() {
  const { data: inventory, isLoading } = useQuery({
    queryKey: ["inventory"],
    queryFn: async () => {},
    refetchInterval: 5000,
  })

  return (
    <Layout>
      <div className="p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Inventory</h2>
          <p className="text-gray-600 mt-2">Track stock levels</p>
        </div>

        {isLoading ? (
          <p className="text-gray-600">Loading inventory...</p>
        ) : (
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Last Updated
                  </th>
                </tr>
              </thead>
              {/* <tbody className="divide-y divide-gray-200">
                {inventory?.map((item: any) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {item.products?.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <span
                        className={`inline-block px-3 py-1 rounded font-medium ${
                          item.quantity > 50
                            ? "bg-green-100 text-green-800"
                            : item.quantity > 20
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {item.quantity}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(item.updated_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody> */}
            </table>
          </div>
        )}
      </div>
    </Layout>
  )
}
