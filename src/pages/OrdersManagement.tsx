import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface OrderItem {
  id: string;
  quantity: number;
  unitPrice: number;
  product: { name: string };
}

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
  totalAmount: number;
  status: 'PENDING' | 'PAID' | 'FAILED';
  paymentId?: string | null;
  createdAt: string;
  items: OrderItem[];
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const STATUS_BADGES: Record<Order['status'], { label: string; cls: string }> = {
  PAID: { label: 'Ödendi', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
  PENDING: { label: 'Bekliyor', cls: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
  FAILED: { label: 'Başarısız', cls: 'bg-red-500/15 text-red-400 border-red-500/30' },
};

export default function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch(`${API_URL}/api/admin/orders`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Siparişler</h1>
        <p className="text-slate-400 text-sm mt-1">Gelen siparişleri ve iyzico ödeme durumlarını görüntüleyin.</p>
      </div>

      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-400">Yükleniyor...</div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <ShoppingBag className="w-10 h-10 mx-auto mb-2 text-slate-600" />
            Henüz sipariş bulunmamaktadır.
          </div>
        ) : (
          <div className="divide-y divide-slate-800">
            {orders.map((order) => {
              const badge = STATUS_BADGES[order.status] || STATUS_BADGES.PENDING;
              return (
                <div key={order.id} className="p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="font-mono font-bold text-amber-400">{order.orderNumber}</span>
                      <span className="text-xs text-slate-400 ml-3">
                        {new Date(order.createdAt).toLocaleString('tr-TR')}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badge.cls}`}>
                        {badge.label}
                      </span>
                      <span className="font-bold text-white">
                        {order.totalAmount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-slate-300">
                    <span className="font-medium text-white">{order.customerName}</span> · {order.customerEmail} ·{' '}
                    {order.customerPhone}
                    <p className="text-xs text-slate-400 mt-1">
                      Adres: {order.shippingAddress} ({order.city})
                      {order.paymentId && ` · iyzico ID: ${order.paymentId}`}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {order.items.map((item) => (
                      <span
                        key={item.id}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300"
                      >
                        {item.product?.name} x {item.quantity} ({item.unitPrice.toLocaleString('tr-TR')} ₺)
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
