import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Package, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl?: string | null;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Mağaza</h1>
            <p className="text-slate-400 mt-2">Resmi yayınlar, hatıra ürünleri ve özel tasarımlar</p>
          </div>
          <Link
            to="/sepet"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold transition"
          >
            <ShoppingCart className="w-5 h-5" />
            Sepete Git
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 rounded-2xl bg-slate-900/60 animate-pulse border border-slate-800" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 rounded-2xl bg-slate-900/40 border border-slate-800">
            <Package className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400 text-lg">Henüz satışta ürün bulunmamaktadır.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="group rounded-2xl bg-slate-900/70 border border-slate-800 overflow-hidden flex flex-col hover:border-amber-500/50 transition"
              >
                <Link to={`/urun/${product.id}`} className="block aspect-[4/3] bg-slate-800 overflow-hidden">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl.startsWith('http') ? product.imageUrl : `${API_URL}${product.imageUrl}`}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-600">
                      <Package className="w-12 h-12" />
                    </div>
                  )}
                </Link>
                <div className="p-5 flex-1 flex flex-col">
                  <Link to={`/urun/${product.id}`} className="text-lg font-semibold text-white hover:text-amber-400 transition">
                    {product.name}
                  </Link>
                  <p className="text-sm text-slate-400 mt-1 line-clamp-2 flex-1">{product.description}</p>
                  <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                    <span className="text-xl font-bold text-amber-400">
                      {product.price.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                    </span>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/urun/${product.id}`}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
                        title="Detay"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => addToCart({ productId: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl, stock: product.stock })}
                        disabled={product.stock <= 0}
                        className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-semibold text-sm transition"
                      >
                        {product.stock > 0 ? 'Sepete Ekle' : 'Tükendi'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
