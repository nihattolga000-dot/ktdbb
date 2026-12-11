import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronRight,
  MapPin,
  ScrollText,
  Share2,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ARCHIVE_ENTRIES, type ArchiveCategory, type ArchiveEntry } from '../data/archive';
import { copyToClipboard } from '../utils/clipboard';

export default function ArchiveDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const staticEntry = ARCHIVE_ENTRIES.find((item) => item.id === id);
  const [dbEntry, setDbEntry] = useState<ArchiveEntry | null>(null);
  const [loading, setLoading] = useState(!staticEntry);

  const entry = staticEntry || dbEntry;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (staticEntry || !id) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    fetch(`${apiUrl}/api/archive/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((item) => {
        if (item) {
          setDbEntry({
            id: item.id,
            title: item.title,
            subtitle: item.subtitle || '',
            category: item.category as ArchiveCategory,
            era: item.era || '',
            locationOrOrigin: item.locationOrOrigin || '',
            summary: item.summary || '',
            featured: Boolean(item.featured),
            highlights: [],
            sections: item.content ? [{ heading: 'Detay', paragraphs: [item.content] }] : [],
            keyFigures: [],
            sources: [],
            tags: [],
          });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id, staticEntry]);

  const handleShare = async () => {
    await copyToClipboard(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!entry) {
    return (
      <div className="bg-[var(--color-bg-primary)] min-h-screen flex flex-col items-center justify-center p-6 text-center transition-colors duration-300">
        <Navbar />
        <div className="w-16 h-16 rounded-2xl bg-[#cc1616]/10 border border-[#cc1616]/25 flex items-center justify-center text-[#cc1616] mb-5">
          <ScrollText size={32} />
        </div>
        <h2 className="text-[var(--color-text-primary)] font-['Oswald'] text-2xl uppercase tracking-wider mb-2">
          Arşiv Kaydı Bulunamadı
        </h2>
        <p className="text-[var(--color-text-muted)] text-sm max-w-md mb-6">
          Aradığınız tarihî arşiv kaydı bulunamadı veya bağlantısı değişmiş olabilir.
        </p>
        <Link
          to="/arsiv"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#cc1616] text-white font-['Oswald'] text-xs uppercase tracking-wider font-bold hover:bg-[#a81010] transition-all no-underline"
        >
          <ArrowLeft size={16} /> KTDB Arşive Dön
        </Link>
      </div>
    );
  }

  const relatedEntries = (() => {
    const explicitlyRelated = (entry.relatedIds || [])
      .map((relId) => ARCHIVE_ENTRIES.find((e) => e.id === relId))
      .filter((e): e is NonNullable<typeof e> => Boolean(e));

    if (explicitlyRelated.length >= 3) return explicitlyRelated.slice(0, 3);

    const sameCategory = ARCHIVE_ENTRIES.filter(
      (e) =>
        e.id !== entry.id &&
        !explicitlyRelated.some((r) => r.id === e.id) &&
        e.category === entry.category
    );
    const others = ARCHIVE_ENTRIES.filter(
      (e) =>
        e.id !== entry.id &&
        !explicitlyRelated.some((r) => r.id === e.id) &&
        !sameCategory.some((s) => s.id === e.id)
    );

    return [...explicitlyRelated, ...sameCategory, ...others].slice(0, 3);
  })();

  return (
    <div className="bg-[var(--color-bg-primary)] min-h-screen text-[var(--color-text-primary)] selection:bg-[#cc1616] selection:text-white transition-colors duration-300">
      <Navbar />

      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[360px] bg-[#cc1616]/[0.06] blur-[120px] rounded-full" />
      </div>

      <main
        className="relative z-10 max-w-6xl mx-auto pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8"
        style={{ paddingTop: 'clamp(116px, 13vw, 152px)' }}
      >
        {/* Üst Gezinti Çubuğu */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (window.history.length > 1) {
                  navigate(-1);
                } else {
                  navigate('/arsiv');
                }
              }}
              className="inline-flex items-center gap-2 py-2 px-4 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border)] text-xs font-bold text-[var(--color-text-primary)] hover:border-[#cc1616] hover:text-[#cc1616] transition-all active:scale-95 cursor-pointer"
              title="Önceki Sayfaya Geri Dön"
            >
              <ArrowLeft size={15} />
              <span>Geri Dön</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
              <Link to="/" className="hover:text-[#cc1616] transition-colors no-underline">
                Ana Sayfa
              </Link>
              <ChevronRight size={13} className="opacity-50" />
              <Link to="/arsiv" className="hover:text-[#cc1616] transition-colors no-underline">
                KTDB Arşiv
              </Link>
              <ChevronRight size={13} className="opacity-50" />
              <span className="text-[var(--color-text-primary)] font-medium truncate max-w-[220px]">
                {entry.title}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 py-2 px-3.5 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-text-secondary)] hover:text-[#cc1616] hover:border-[#cc1616]/40 transition-all cursor-pointer"
            title="Bağlantıyı Kopyala"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Share2 size={14} />}
            <span>{copied ? 'Kopyalandı' : 'Paylaş'}</span>
          </button>
        </div>

        {/* Başlık Alanı */}
        <div className="mb-10 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 text-xs mb-3.5">
            <span className="font-['Oswald'] font-bold uppercase tracking-widest text-[#cc1616]">
              {entry.category}
            </span>
            <span className="text-[var(--color-text-muted)]">·</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
              <Calendar size={13} className="text-[#cc1616]" /> {entry.era}
            </span>
            <span className="text-[var(--color-text-muted)]">·</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--color-text-muted)]">
              <MapPin size={13} className="text-[#cc1616]" /> {entry.locationOrOrigin}
            </span>
          </div>

          {entry.originalScript && (
            <div className="text-lg sm:text-2xl tracking-[0.2em] font-bold text-[#cc1616] mb-3">
              {entry.originalScript}
            </div>
          )}

          <h1 className="font-['Oswald'] text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-[var(--color-text-primary)] leading-[1.12] break-words">
            {entry.title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--color-text-muted)] mt-3 leading-relaxed">
            {entry.subtitle}
          </p>
        </div>

        {/* 12-Kolon Editorial Düzen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sol Okuma Sütunu (8 Kolon) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Birleşik Ana Makale Kartı */}
            <article className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/90 p-6 sm:p-9 space-y-8">
              <p className="text-[15px] sm:text-base text-[var(--color-text-primary)] leading-[1.8] font-medium">
                {entry.summary}
              </p>

              {entry.quote && (
                <blockquote className="border-l-2 border-[#cc1616] pl-4 sm:pl-6 py-1">
                  <p className="text-sm sm:text-base italic text-[var(--color-text-primary)] leading-relaxed">
                    &ldquo;{entry.quote.text}&rdquo;
                  </p>
                  <footer className="text-xs font-semibold uppercase tracking-wider text-[#cc1616] mt-2.5">
                    — {entry.quote.source}
                  </footer>
                </blockquote>
              )}

              {entry.sections.map((section) => (
                <section key={section.heading} className="pt-6 border-t border-[var(--color-border)]">
                  <h2 className="font-['Oswald'] text-lg sm:text-xl uppercase tracking-wide text-[var(--color-text-primary)] font-bold mb-3.5 flex items-center gap-2.5">
                    <span className="w-4 h-[2px] bg-[#cc1616] rounded-full shrink-0" />
                    {section.heading}
                  </h2>
                  <div className="space-y-4 text-sm sm:text-[15px] text-[var(--color-text-secondary)] leading-[1.8]">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </article>

            {/* Özgün Metinler ve Kaynak Pasajlar */}
            {entry.primaryExcerpts && entry.primaryExcerpts.length > 0 && (
              <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/90 p-6 sm:p-9">
                <h2 className="font-['Oswald'] text-lg sm:text-xl uppercase tracking-wide text-[var(--color-text-primary)] font-bold pb-4 mb-6 border-b border-[var(--color-border)] flex items-center gap-2.5">
                  <span className="w-4 h-[2px] bg-[#cc1616] rounded-full shrink-0" />
                  Özgün Metinler ve Pasajlar
                </h2>

                <div className="space-y-6">
                  {entry.primaryExcerpts.map((excerpt) => (
                    <div
                      key={excerpt.label}
                      className="pb-6 border-b border-[var(--color-border)] last:border-b-0 last:pb-0 space-y-2.5"
                    >
                      <div className="text-xs font-bold uppercase tracking-wider text-[#cc1616]">
                        {excerpt.label}
                      </div>
                      {excerpt.original && (
                        <div className="text-sm sm:text-base tracking-wider font-semibold text-[var(--color-text-primary)] bg-[var(--color-bg-primary)]/60 rounded-xl px-4 py-3 border border-[var(--color-border)] break-words">
                          {excerpt.original}
                        </div>
                      )}
                      <p className="text-sm sm:text-[15px] text-[var(--color-text-primary)] italic leading-relaxed">
                        &ldquo;{excerpt.translation}&rdquo;
                      </p>
                      {excerpt.note && (
                        <p className="text-xs text-[var(--color-text-muted)]">{excerpt.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Dönüm Noktaları */}
            {entry.chronology && entry.chronology.length > 0 && (
              <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/90 p-6 sm:p-9">
                <h2 className="font-['Oswald'] text-lg sm:text-xl uppercase tracking-wide text-[var(--color-text-primary)] font-bold pb-4 mb-6 border-b border-[var(--color-border)] flex items-center gap-2.5">
                  <span className="w-4 h-[2px] bg-[#cc1616] rounded-full shrink-0" />
                  Önemli Dönüm Noktaları
                </h2>

                <div className="space-y-4">
                  {entry.chronology.map((item) => (
                    <div
                      key={`${item.year}-${item.event}`}
                      className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-1 sm:gap-4 pb-4 border-b border-[var(--color-border)] last:border-b-0 last:pb-0 items-baseline"
                    >
                      <span className="font-['Oswald'] text-xs font-bold tracking-wider text-[#cc1616]">
                        {item.year}
                      </span>
                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                        {item.event}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sağ Sticky Künye Sütunu (4 Kolon) */}
          <aside className="lg:col-span-4 flex flex-col gap-5 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/90 p-6">
              <h3 className="font-['Oswald'] text-sm uppercase tracking-widest text-[var(--color-text-primary)] font-bold pb-3 mb-4 border-b border-[var(--color-border)]">
                Arşiv Künyesi
              </h3>

              <dl className="space-y-3.5 text-xs">
                {entry.highlights.map((item) => (
                  <div key={item.label} className="pb-3 border-b border-[var(--color-border)] last:border-b-0 last:pb-0">
                    <dt className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {item.label}
                    </dt>
                    <dd className="text-[13px] font-semibold text-[var(--color-text-primary)] mt-0.5">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {entry.keyFigures && entry.keyFigures.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[var(--color-border)]">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#cc1616] mb-2">
                    Önemli Şahsiyetler
                  </div>
                  <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                    {entry.keyFigures.join(' · ')}
                  </p>
                </div>
              )}

              {entry.sources && entry.sources.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[var(--color-border)]">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#cc1616] mb-2">
                    Kaynakça
                  </div>
                  <ul className="space-y-1.5 text-[11px] text-[var(--color-text-muted)]">
                    {entry.sources.map((src) => (
                      <li key={src} className="leading-relaxed">
                        • {src}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="button"
                onClick={handleShare}
                className="w-full mt-5 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-text-primary)] hover:border-[#cc1616]/50 hover:text-[#cc1616] transition-all cursor-pointer"
              >
                {copied ? <Check size={14} className="text-emerald-500" /> : <Share2 size={14} />}
                <span>{copied ? 'Bağlantı Kopyalandı' : 'Bağlantıyı Paylaş'}</span>
              </button>
            </div>

            <Link
              to="/arsiv"
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/70 hover:border-[#cc1616]/45 p-5 flex items-center justify-between gap-3 transition-colors no-underline group"
            >
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#cc1616]">
                  KTDB Arşiv
                </div>
                <div className="font-['Oswald'] text-sm font-bold uppercase text-[var(--color-text-primary)] mt-0.5">
                  Tüm Arşive &amp; Tamga Atölyesine Dön
                </div>
              </div>
              <BookOpen
                size={18}
                className="text-[#cc1616] shrink-0 group-hover:scale-110 transition-transform"
              />
            </Link>
          </aside>
        </div>

        {/* İlgili Arşiv Kayıtları */}
        {relatedEntries.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[var(--color-border)]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-['Oswald'] text-xl sm:text-2xl font-bold uppercase text-[var(--color-text-primary)]">
                İlgili Arşiv Kayıtları
              </h3>
              <Link
                to="/arsiv"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#cc1616] hover:underline no-underline"
              >
                Tümü <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedEntries.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/arsiv/${rel.id}`}
                  className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/80 hover:border-[#cc1616]/45 p-5 transition-all duration-200 flex flex-col justify-between no-underline"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5 text-[10px]">
                      <span className="font-bold uppercase tracking-wider text-[#cc1616]">
                        {rel.category}
                      </span>
                      <span className="text-[var(--color-text-muted)]">{rel.era}</span>
                    </div>
                    <h4 className="font-['Oswald'] text-lg font-bold uppercase text-[var(--color-text-primary)] group-hover:text-[#cc1616] transition-colors mb-1.5">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2 leading-relaxed mb-4">
                      {rel.summary}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#cc1616]">
                    İncele <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
