import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  History,
  Languages,
  ScrollText,
  Search,
  X,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  ARCHIVE_CATEGORIES,
  ARCHIVE_ENTRIES,
  ORKHON_RUNES,
  TURKIC_TIMELINE,
  transliterateToOrkhon,
  type ArchiveCategory,
} from '../data/archive';
import { copyToClipboard } from '../utils/clipboard';

type ArchiveViewTab = 'kulliyat' | 'tamga' | 'kronoloji';

const SAMPLE_WORDS = ['TÜRK', 'TURAN', 'KAYSERİ', 'BİLGE KAĞAN'];

export default function ArchivePage() {
  const [activeTab, setActiveTab] = useState<ArchiveViewTab>('kulliyat');
  const [selectedCategory, setSelectedCategory] = useState<'Tümü' | ArchiveCategory>('Tümü');
  const [searchQuery, setSearchQuery] = useState('');
  const [runeInput, setRuneInput] = useState('TÜRK MİLLETİ');
  const [copiedRunes, setCopiedRunes] = useState(false);
  const [dbEntries, setDbEntries] = useState<typeof ARCHIVE_ENTRIES>([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    fetch(`${apiUrl}/api/archive`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          const mapped = data.map((item: any) => ({
            id: item.id,
            title: item.title,
            subtitle: item.subtitle || '',
            category: item.category as ArchiveCategory,
            era: item.era || '',
            locationOrOrigin: item.locationOrOrigin || '',
            summary: item.summary || '',
            content: item.content || '',
            imageUrl: item.imageUrl || undefined,
            featured: Boolean(item.featured),
            highlights: [],
            sections: item.content ? [{ heading: 'Detay', paragraphs: [item.content] }] : [],
            keyFigures: [],
            sources: [],
            tags: [],
          }));
          setDbEntries(mapped);
        }
      })
      .catch(console.error);
  }, []);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    let deletedStaticIds: string[] = [];
    try {
      deletedStaticIds = JSON.parse(localStorage.getItem('tdb_deleted_static_archive_ids') || '[]');
    } catch {
      deletedStaticIds = [];
    }
    const visibleStatic = ARCHIVE_ENTRIES.filter((e) => !deletedStaticIds.includes(e.id));
    return [...dbEntries, ...visibleStatic].filter((entry) => {
      const matchesCategory =
        selectedCategory === 'Tümü' || entry.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        entry.title.toLocaleLowerCase('tr-TR').includes(q) ||
        entry.subtitle.toLocaleLowerCase('tr-TR').includes(q) ||
        entry.summary.toLocaleLowerCase('tr-TR').includes(q) ||
        entry.era.toLocaleLowerCase('tr-TR').includes(q) ||
        entry.locationOrOrigin.toLocaleLowerCase('tr-TR').includes(q) ||
        entry.tags.some((t) => t.toLocaleLowerCase('tr-TR').includes(q)) ||
        (entry.keyFigures || []).some((f) => f.toLocaleLowerCase('tr-TR').includes(q))
      );
    });
  }, [selectedCategory, searchQuery, dbEntries]);

  const featuredEntry = useMemo(
    () => ARCHIVE_ENTRIES.find((entry) => entry.featured) || ARCHIVE_ENTRIES[0],
    []
  );

  const transliteratedRunes = useMemo(
    () => transliterateToOrkhon(runeInput),
    [runeInput]
  );

  const handleCopyRunes = async () => {
    if (!transliteratedRunes) return;
    await copyToClipboard(transliteratedRunes);
    setCopiedRunes(true);
    setTimeout(() => setCopiedRunes(false), 2000);
  };

  return (
    <div className="bg-[var(--color-bg-primary)] min-h-screen flex flex-col transition-colors duration-300">
      <Navbar />

      <main className="flex-1">
        {/* Sade & Ferah Editorial Başlık */}
        <header
          className="relative border-b border-[var(--color-border)] bg-gradient-to-b from-[var(--color-bg-secondary)]/60 to-[var(--color-bg-primary)] overflow-hidden"
          style={{ paddingTop: 'clamp(116px, 13vw, 152px)' }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#cc1616]/[0.07] blur-[120px] rounded-full pointer-events-none" />

          <div className="container-custom relative z-10 flex flex-col items-center text-center pb-10 sm:pb-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)]/60 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:border-[#cc1616]/50 transition-all mb-7 no-underline"
            >
              <ArrowLeft size={13} /> Ana Sayfa
            </Link>

            <div className="editorial-eyebrow justify-center mb-2">
              Türklük ve Kültür Hafızası
            </div>

            <h1 className="editorial-title text-4xl sm:text-5xl lg:text-6xl mb-4">
              KTDB <span className="text-[#cc1616]">ARŞİV</span>
            </h1>

            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-2xl leading-relaxed">
              Orhun Kitabelerinden Türk devlet geleneğine, edebiyatımızdan fikir mirasımıza kadar
              köklü kaynaklarımızı sade ve düzenli bir okuma deneyimiyle keşfedin.
            </p>
          </div>

          {/* Minimalist Alt Çizgili Sekme Geçişi */}
          <div className="container-custom relative z-10">
            <div className="flex items-center justify-center gap-6 sm:gap-10 overflow-x-auto no-scrollbar">
              {[
                { id: 'kulliyat' as const, label: 'Külliyat', Icon: BookOpen },
                { id: 'tamga' as const, label: 'Köktürk Alfabesi', Icon: Languages },
                { id: 'kronoloji' as const, label: 'Kronoloji', Icon: History },
              ].map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`relative inline-flex items-center gap-2 pb-4 px-1 text-xs sm:text-[13px] font-['Oswald'] font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[var(--color-text-primary)]'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
                    }`}
                  >
                    <Icon size={14} className={isActive ? 'text-[#cc1616]' : ''} />
                    <span>{label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#cc1616] rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Ana İçerik */}
        <div className="container-custom py-10 sm:py-14">
          {activeTab === 'kulliyat' && (
            <>
              {/* Öne Çıkan Anıt (Sade Mimari Vitrin) */}
              {featuredEntry && selectedCategory === 'Tümü' && !searchQuery.trim() && (
                <section
                  aria-label="Öne Çıkan Arşiv"
                  className="relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/80 overflow-hidden mb-10 sm:mb-12"
                >
                  <div className="h-[2px] w-full bg-gradient-to-r from-[#cc1616] via-[#cc1616]/40 to-transparent" />

                  <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em]">
                        <span className="text-[#cc1616]">Öne Çıkan Kaynak</span>
                        <span className="text-[var(--color-text-muted)]">·</span>
                        <span className="text-[var(--color-text-muted)]">{featuredEntry.era}</span>
                      </div>

                      {featuredEntry.originalScript && (
                        <div className="text-base sm:text-xl tracking-[0.18em] font-bold text-[#cc1616]">
                          {featuredEntry.originalScript}
                        </div>
                      )}

                      <h2 className="font-['Oswald'] text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-[var(--color-text-primary)] leading-tight">
                        {featuredEntry.title}
                      </h2>

                      <p className="text-sm sm:text-[15px] text-[var(--color-text-secondary)] leading-relaxed">
                        {featuredEntry.summary}
                      </p>

                      <div className="pt-2">
                        <Link
                          to={`/arsiv/${featuredEntry.id}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#cc1616] hover:bg-[#a81010] text-white font-['Oswald'] text-xs uppercase tracking-[0.14em] font-bold transition-colors no-underline"
                        >
                          <span>Dosyayı İncele</span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>

                    {featuredEntry.quote && (
                      <div className="lg:col-span-5 lg:border-l lg:border-[var(--color-border)] lg:pl-8">
                        <blockquote className="border-l-2 border-[#cc1616] pl-4 sm:pl-5 py-1">
                          <p className="text-sm sm:text-[15px] italic text-[var(--color-text-primary)] leading-relaxed">
                            &ldquo;{featuredEntry.quote.text}&rdquo;
                          </p>
                          <footer className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mt-3">
                            — {featuredEntry.quote.source}
                          </footer>
                        </blockquote>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Arama ve Kategori Şeridi */}
              <div className="flex flex-col gap-5 mb-8 sm:mb-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative w-full sm:max-w-sm">
                    <Search
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Arşivde ara..."
                      aria-label="KTDB Arşiv içinde ara"
                      className="w-full py-2.5 pl-10 pr-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[#cc1616]/60 transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Aramayı Temizle"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] cursor-pointer"
                      >
                        <X size={15} />
                      </button>
                    )}
                  </div>

                  <span className="text-xs text-[var(--color-text-muted)]">
                    {filteredEntries.length} kayıt gösteriliyor
                  </span>
                </div>

                {/* Mobilde Yatay Kaydırılabilir Tek Satır Kategoriler */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {ARCHIVE_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 border ${
                          isActive
                            ? 'bg-[#cc1616] border-[#cc1616] text-white'
                            : 'bg-transparent border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-light)] hover:text-[var(--color-text-primary)]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sade Arşiv Kartları Grid */}
              {filteredEntries.length === 0 ? (
                <div className="text-center py-16 px-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/60">
                  <ScrollText size={36} className="mx-auto mb-3 text-[#cc1616] opacity-75" />
                  <h3 className="font-['Oswald'] text-xl uppercase text-[var(--color-text-primary)] mb-2">
                    Sonuç Bulunamadı
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] mb-5">
                    Farklı bir arama terimi veya kategori deneyebilirsiniz.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('Tümü');
                    }}
                    className="px-5 py-2 rounded-lg bg-[#cc1616] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Tümünü Göster
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {filteredEntries.map((entry) => (
                    <Link
                      key={entry.id}
                      to={`/arsiv/${entry.id}`}
                      className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/80 hover:bg-[var(--color-bg-card)] hover:border-[#cc1616]/45 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 no-underline"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3.5 text-[11px]">
                          <span className="font-bold uppercase tracking-wider text-[#cc1616]">
                            {entry.category}
                          </span>
                          <span className="text-[var(--color-text-muted)] shrink-0">
                            {entry.era}
                          </span>
                        </div>

                        <h3 className="font-['Oswald'] text-xl font-bold uppercase tracking-wide text-[var(--color-text-primary)] group-hover:text-[#cc1616] transition-colors leading-snug mb-2">
                          {entry.title}
                        </h3>

                        <p className="text-xs text-[var(--color-text-muted)] mb-3 line-clamp-1">
                          {entry.subtitle}
                        </p>

                        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed line-clamp-3 mb-6">
                          {entry.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between text-xs font-semibold text-[var(--color-text-secondary)] group-hover:text-[#cc1616] transition-colors">
                        <span>Dosyayı İncele</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}

          {/* TAB 2: KÖKTÜRK ALFABESİ & ÇEVİRİCİ */}
          {activeTab === 'tamga' && (
            <div className="space-y-10 max-w-5xl mx-auto">
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/90 p-6 sm:p-9">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-[var(--color-border)]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-[#cc1616] font-['Oswald']">
                      İnteraktif Atölye
                    </div>
                    <h2 className="font-['Oswald'] text-2xl sm:text-3xl font-bold uppercase text-[var(--color-text-primary)] mt-0.5">
                      Köktürkçe Yazı Çevirici
                    </h2>
                  </div>
                  <Link
                    to="/arsiv/orhun-kitabeleri"
                    className="text-xs font-bold uppercase tracking-wider text-[#cc1616] hover:underline inline-flex items-center gap-1.5 no-underline"
                  >
                    Orhun Kitabeleri Dosyası <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                  <div className="flex flex-col justify-between gap-3">
                    <div>
                      <label
                        htmlFor="orkhon-input"
                        className="block text-xs font-semibold text-[var(--color-text-muted)] mb-2"
                      >
                        Türkçe Metin
                      </label>
                      <input
                        id="orkhon-input"
                        type="text"
                        value={runeInput}
                        onChange={(e) => setRuneInput(e.target.value)}
                        placeholder="Örn: TÜRK MİLLETİ, KAYSERİ..."
                        className="w-full px-4 py-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] text-base focus:outline-none focus:border-[#cc1616]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {SAMPLE_WORDS.map((word) => (
                        <button
                          key={word}
                          type="button"
                          onClick={() => setRuneInput(word)}
                          className="px-3 py-1 rounded-full border border-[var(--color-border)] hover:border-[#cc1616]/50 text-[11px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
                        >
                          {word}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-primary)]/70 p-5 flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#cc1616]">
                        Köktürk Tamgaları
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyRunes}
                        disabled={!transliteratedRunes}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] cursor-pointer disabled:opacity-40"
                      >
                        {copiedRunes ? (
                          <Check size={13} className="text-emerald-500" />
                        ) : (
                          <Copy size={13} />
                        )}
                        <span>{copiedRunes ? 'Kopyalandı' : 'Kopyala'}</span>
                      </button>
                    </div>
                    <div
                      dir="rtl"
                      className="text-2xl sm:text-3xl font-bold tracking-[0.22em] text-[var(--color-text-primary)] text-center py-2 break-words"
                    >
                      {transliteratedRunes || '—'}
                    </div>
                    <div className="text-[11px] text-[var(--color-text-muted)]">
                      Geleneksel olarak sağdan sola yazılır.
                    </div>
                  </div>
                </div>
              </div>

              {/* Sade Tamga Tablosu */}
              <div>
                <div className="mb-5">
                  <h3 className="font-['Oswald'] text-xl sm:text-2xl font-bold uppercase text-[var(--color-text-primary)]">
                    Temel Köktürk Damgaları
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-text-muted)] mt-1">
                    Ünsüzler ünlü uyumuna göre kalın ve ince tamgalar hâlinde ayrılır.
                  </p>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5 sm:gap-3.5">
                  {ORKHON_RUNES.map((rune) => (
                    <div
                      key={`${rune.char}-${rune.sound}`}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/70 hover:border-[#cc1616]/40 p-3.5 text-center transition-colors"
                    >
                      <div className="text-2xl sm:text-3xl font-bold text-[#cc1616] mb-1">
                        {rune.char}
                      </div>
                      <div className="text-xs font-semibold text-[var(--color-text-primary)]">
                        {rune.sound}
                      </div>
                      <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5 truncate">
                        {rune.example}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TÜRKLÜK TARİHİ KRONOLOJİSİ */}
          {activeTab === 'kronoloji' && (
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#cc1616] font-['Oswald']">
                  Tarihî Süreklilik
                </div>
                <h2 className="font-['Oswald'] text-2xl sm:text-3xl font-bold uppercase text-[var(--color-text-primary)] mt-1">
                  Türklük Tarihi Kronolojisi
                </h2>
              </div>

              <div className="relative pl-6 sm:pl-8 border-l border-[var(--color-border-light)] space-y-6 sm:space-y-8">
                {TURKIC_TIMELINE.map((milestone) => (
                  <div key={`${milestone.year}-${milestone.title}`} className="relative">
                    <span className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#cc1616] ring-4 ring-[var(--color-bg-primary)]" />

                    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/80 hover:border-[#cc1616]/40 p-5 sm:p-6 transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="font-['Oswald'] text-sm font-bold tracking-wider text-[#cc1616]">
                          {milestone.year}
                        </span>
                        <span className="text-[11px] text-[var(--color-text-muted)]">
                          {milestone.category}
                        </span>
                      </div>
                      <h3 className="font-['Oswald'] text-lg sm:text-xl font-bold uppercase text-[var(--color-text-primary)] mb-1.5">
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">
                        {milestone.summary}
                      </p>
                      {milestone.archiveId && (
                        <Link
                          to={`/arsiv/${milestone.archiveId}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#cc1616] hover:underline no-underline"
                        >
                          Dosyayı İncele <ArrowRight size={13} />
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
