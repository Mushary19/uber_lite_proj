import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { removeToken } from '../lib/auth';

export function Orders() {
  const navigate = useNavigate();

  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const { data } = await api.get('/orders');
      return data;
    },
    refetchInterval: 4000,
  });

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Orders</h1>
          <div className="space-x-4">
            <Link
              to="/orders/create"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Create Order
            </Link>
            <button
              onClick={handleLogout}
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Logout
            </button>
          </div>
        </div>

        {isLoading ? (
          <p>Loading orders...</p>
        ) : orders?.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <div className="space-y-4">
            {orders?.map((order: any) => (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
                className="block p-4 bg-white rounded shadow hover:shadow-md"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{order.products.name}</p>
                    <p className="text-sm text-gray-600">
                      Quantity: {order.quantity} | Total: ${order.total_amount}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      order.payment_status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : order.payment_status === 'failed'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {order.payment_status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
