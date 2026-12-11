import { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

export default function OrderResultPage() {
  const [searchParams] = useSearchParams();
  const status = searchParams.get('status');
  const orderNumber = searchParams.get('orderNumber');
  const message = searchParams.get('message');
  const { clearCart } = useCart();

  const isSuccess = status === 'success';

  useEffect(() => {
    if (isSuccess) {
      clearCart();
    }
  }, [isSuccess, clearCart]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1 pt-28 pb-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full p-8 rounded-2xl bg-slate-900/70 border border-slate-800 text-center">
          {isSuccess ? (
            <>
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-white mb-2">Siparişiniz Alındı!</h1>
              <p className="text-slate-300 text-sm mb-4">
                Ödemeniz başarıyla tamamlandı.
              </p>
              {orderNumber && (
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 mb-6">
                  <span className="text-xs text-slate-400 block">Sipariş Numarası</span>
                  <span className="text-lg font-mono font-bold text-amber-400">{orderNumber}</span>
                </div>
              )}
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition"
              >
                Ana Sayfaya Dön
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          ) : (
            <>
              <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-white mb-2">Ödeme Başarısız</h1>
              <p className="text-slate-300 text-sm mb-6">
                {message || 'Ödeme işlemi sırasında bir hata oluştu. Lütfen tekrar deneyin.'}
              </p>
              <Link
                to="/odeme"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition"
              >
                Tekrar Dene
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
