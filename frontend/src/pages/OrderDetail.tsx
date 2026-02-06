import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';

export function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', id],
    queryFn: async () => {
      const { data } = await api.get(`/orders/${id}`);
      return data;
    },
    refetchInterval: 4000,
  });

  if (isLoading) return <div className="p-8">Loading...</div>;
  if (!order) return <div className="p-8">Order not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-2xl font-bold">Order Details</h1>
          <button
            onClick={() => navigate('/orders')}
            className="text-blue-600 hover:underline"
          >
            Back to Orders
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600">Order ID</p>
            <p className="font-mono text-sm">{order.id}</p>
          </div>

          <div>
            <p className="text-sm text-gray-600">Product</p>
            <p className="font-medium">{order.products.name}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Quantity</p>
              <p>{order.quantity}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Amount</p>
              <p>${order.total_amount}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600">Payment Status</p>
            <span
              className={`inline-block px-3 py-1 text-sm rounded ${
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

          <div>
            <p className="text-sm text-gray-600">Created At</p>
            <p>{new Date(order.created_at).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
