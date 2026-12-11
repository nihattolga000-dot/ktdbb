import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Package, Check } from 'lucide-react';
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

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) return;
    fetch(`${API_URL}/api/products/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setProduct(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    if (!product) return;
    addToCart(
      { productId: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl, stock: product.stock },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <Link to="/magaza" className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 mb-8 transition">
          <ArrowLeft className="w-4 h-4" />
          Mağazaya Dön
        </Link>

        {loading ? (
          <div className="h-96 rounded-2xl bg-slate-900/60 animate-pulse border border-slate-800" />
        ) : !product ? (
          <div className="text-center py-20 rounded-2xl bg-slate-900/40 border border-slate-800">
            <p className="text-slate-400 text-lg">Ürün bulunamadı.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="aspect-square rounded-xl bg-slate-800 overflow-hidden flex items-center justify-center">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl.startsWith('http') ? product.imageUrl : `${API_URL}${product.imageUrl}`}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Package className="w-16 h-16 text-slate-600" />
              )}
            </div>

            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-white">{product.name}</h1>
              <p className="text-2xl font-bold text-amber-400 mt-4">
                {product.price.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
              </p>
              <p className="text-sm text-slate-400 mt-2">
                Stok Durumu:{' '}
                <span className={product.stock > 0 ? 'text-emerald-400 font-medium' : 'text-red-400 font-medium'}>
                  {product.stock > 0 ? `${product.stock} adet mevcut` : 'Stokta yok'}
                </span>
              </p>

              <div className="mt-6 text-slate-300 leading-relaxed whitespace-pre-line flex-1">
                {product.description}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-4">
                <div className="flex items-center border border-slate-700 rounded-xl overflow-hidden bg-slate-950">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2.5 hover:bg-slate-800 text-slate-200"
                  >
                    -
                  </button>
                  <span className="px-4 py-2.5 font-semibold text-white">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                    className="px-3.5 py-2.5 hover:bg-slate-800 text-slate-200"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={product.stock <= 0}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold transition"
                >
                  {added ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
                  {added ? 'Sepete Eklendi' : 'Sepete Ekle'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleAdd();
                    navigate('/sepet');
                  }}
                  disabled={product.stock <= 0}
                  className="px-5 py-3 rounded-xl border border-amber-500/50 text-amber-400 hover:bg-amber-500/10 font-semibold transition"
                >
                  Hemen Al
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
