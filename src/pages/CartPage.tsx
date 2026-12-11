import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Package } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, totalAmount } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-white mb-8">Sepetim</h1>

        {items.length === 0 ? (
          <div className="text-center py-20 rounded-2xl bg-slate-900/40 border border-slate-800">
            <ShoppingBag className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400 text-lg mb-6">Sepetiniz şu anda boş.</p>
            <Link
              to="/magaza"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold transition"
            >
              Mağazaya Git
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/70 border border-slate-800"
                >
                  <div className="w-20 h-20 rounded-xl bg-slate-800 overflow-hidden shrink-0 flex items-center justify-center">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl.startsWith('http') ? item.imageUrl : `${API_URL}${item.imageUrl}`}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Package className="w-8 h-8 text-slate-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link to={`/urun/${item.productId}`} className="font-semibold text-white hover:text-amber-400 truncate block">
                      {item.name}
                    </Link>
                    <p className="text-amber-400 font-bold mt-1">
                      {item.price.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                    </p>
                  </div>
                  <div className="flex items-center border border-slate-700 rounded-lg bg-slate-950">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="px-2.5 py-1.5 hover:bg-slate-800"
                    >
                      -
                    </button>
                    <span className="px-3 py-1.5 text-sm font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="px-2.5 py-1.5 hover:bg-slate-800"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="p-2 text-slate-400 hover:text-red-400 transition"
                    title="Kaldır"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 h-fit">
              <h2 className="text-lg font-bold text-white mb-4">Sipariş Özeti</h2>
              <div className="flex justify-between text-slate-300 mb-2">
                <span>Ara Toplam</span>
                <span>{totalAmount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺</span>
              </div>
              <div className="flex justify-between text-slate-300 mb-4">
                <span>Kargo</span>
                <span className="text-emerald-400">Ücretsiz</span>
              </div>
              <div className="border-t border-slate-800 pt-4 flex justify-between text-lg font-bold text-white mb-6">
                <span>Toplam</span>
                <span className="text-amber-400">{totalAmount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺</span>
              </div>
              <Link
                to="/odeme"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition"
              >
                Ödemeye Geç
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
