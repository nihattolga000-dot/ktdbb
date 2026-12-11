import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Lock, CreditCard, ShieldCheck, X, Loader2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { CardAssociationLogo, BankBadge } from '../components/CardLogos';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

interface BinInfo {
  bankName?: string;
  cardFamily?: string;
  cardAssociation?: string;
  cardType?: string;
}

export default function CheckoutPage() {
  const { items, totalAmount } = useCart();

  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Kayseri',
    address: '',
  });

  const [card, setCard] = useState({
    cardHolderName: '',
    cardNumber: '',
    expireMonth: '',
    expireYear: '',
    cvc: '',
  });

  const [binInfo, setBinInfo] = useState<BinInfo | null>(null);
  const lastCheckedBin = useRef<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [threeDSHtml, setThreeDSHtml] = useState<string | null>(null);

  // Kart numarasının ilk 6-8 hanesi girildiğinde iyzico BIN sorgusu
  useEffect(() => {
    const digits = card.cardNumber.replace(/\D/g, '');
    if (digits.length < 6) {
      setBinInfo(null);
      lastCheckedBin.current = '';
      return;
    }
    const binPrefix = digits.slice(0, 6);
    if (binPrefix === lastCheckedBin.current) return;
    lastCheckedBin.current = binPrefix;

    fetch(`${API_URL}/api/payment/bin-check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ binNumber: digits.slice(0, 8) }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.status === 'success') {
          setBinInfo(data);
        }
      })
      .catch(() => {
        // BIN sorgusu başarısız olursa formu engelleme
      });
  }, [card.cardNumber]);

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/api/payment/3dsecure/initialize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          paymentCard: {
            ...card,
            cardNumber: card.cardNumber.replace(/\s+/g, ''),
          },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.threeDSHtmlContent) {
        setError(data.error || 'Ödeme başlatılamadı. Lütfen bilgilerinizi kontrol edin.');
        setSubmitting(false);
        return;
      }

      // Base64 decode (UTF-8 uyumlu)
      const decodedHtml = decodeURIComponent(
        Array.prototype.map
          .call(atob(data.threeDSHtmlContent), (c: string) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      setThreeDSHtml(decodedHtml);
    } catch {
      setError('Sunucuya bağlanılamadı. Lütfen tekrar deneyin.');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
        <Navbar />
        <main className="flex-1 pt-28 pb-16 px-4 max-w-3xl mx-auto w-full text-center">
          <p className="text-slate-400 text-lg mb-4">Ödeme yapmak için sepetinizde ürün olmalıdır.</p>
          <Link to="/magaza" className="text-amber-400 hover:underline font-semibold">
            Mağazaya Dön
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-white mb-8">Güvenli Ödeme</h1>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Teslimat Bilgileri */}
            <section className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
              <h2 className="text-lg font-bold text-white">Teslimat ve İletişim Bilgileri</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Ad Soyad</label>
                  <input
                    type="text"
                    required
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-500 outline-none"
                    placeholder="Ahmet Yılmaz"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">E-posta</label>
                  <input
                    type="email"
                    required
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-500 outline-none"
                    placeholder="ornek@eposta.com"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Telefon</label>
                  <input
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-500 outline-none"
                    placeholder="+90 555 000 00 00"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Şehir</label>
                  <input
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-500 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Teslimat Adresi</label>
                <textarea
                  required
                  rows={2}
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-500 outline-none"
                  placeholder="Açık adresinizi giriniz"
                />
              </div>
            </section>

            {/* Özel Kredi Kartı Formu (Marka Bağımsız + Dinamik Banka Logosu) */}
            <section className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-amber-400" />
                  <h2 className="text-lg font-bold text-white">Kart Bilgileri</h2>
                </div>
                {/* Dinamik Banka ve Kart Şeması Logosu */}
                <div className="flex items-center gap-3 min-h-[28px]">
                  {binInfo && (
                    <>
                      <BankBadge bankName={binInfo.bankName} cardFamily={binInfo.cardFamily} />
                      <CardAssociationLogo association={binInfo.cardAssociation} />
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Kart Üzerindeki İsim</label>
                  <input
                    type="text"
                    required
                    value={card.cardHolderName}
                    onChange={(e) => setCard({ ...card, cardHolderName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-500 outline-none uppercase"
                    placeholder="AHMET YILMAZ"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Kart Numarası</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={card.cardNumber}
                    onChange={(e) => setCard({ ...card, cardNumber: formatCardNumber(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-500 outline-none font-mono tracking-wider"
                    placeholder="0000 0000 0000 0000"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Ay (AA)</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={2}
                      required
                      value={card.expireMonth}
                      onChange={(e) => setCard({ ...card, expireMonth: e.target.value.replace(/\D/g, '') })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-500 outline-none text-center font-mono"
                      placeholder="12"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Yıl (YYYY)</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      required
                      value={card.expireYear}
                      onChange={(e) => setCard({ ...card, expireYear: e.target.value.replace(/\D/g, '') })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-500 outline-none text-center font-mono"
                      placeholder="2028"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">CVC / CVV</label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      required
                      value={card.cvc}
                      onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, '') })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-500 outline-none text-center font-mono"
                      placeholder="***"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400 pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Kart bilgileriniz veritabanımızda saklanmaz; 256-bit SSL ve 3D Secure ile korunur.</span>
              </div>
            </section>
          </div>

          {/* Sağ: Sipariş Özeti */}
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 h-fit space-y-4">
            <h2 className="text-lg font-bold text-white">Sipariş Özeti</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.productId} className="flex justify-between text-sm text-slate-300">
                  <span className="truncate pr-2">
                    {item.name} x {item.quantity}
                  </span>
                  <span className="font-medium shrink-0">
                    {(item.price * item.quantity).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-800 pt-4 flex justify-between text-lg font-bold text-white">
              <span>Toplam Tutar</span>
              <span className="text-amber-400">
                {totalAmount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
              </span>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold transition"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  3D Doğrulama Başlatılıyor...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Ödemeyi Tamamla
                </>
              )}
            </button>
          </div>
        </form>
      </main>

      {/* Site İçi Banka 3D Secure Doğrulama Modalı (Header altında) */}
      {threeDSHtml && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 text-white border-b border-slate-800">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                3D Secure Banka Doğrulaması
              </div>
              <button
                type="button"
                onClick={() => setThreeDSHtml(null)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-300"
                title="Kapat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <iframe
              title="3D Secure Doğrulama"
              srcDoc={threeDSHtml}
              className="w-full h-[520px] border-0 bg-white"
              sandbox="allow-forms allow-scripts allow-same-origin allow-top-navigation"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
