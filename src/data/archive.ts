export type ArchiveCategory =
  | 'Yazıtlar ve Kaynaklar'
  | 'Devlet Geleneği ve Tarih'
  | 'Kültür, Sanat ve Bilim'
  | 'Fikir ve Ülkü Mirası';

export interface ArchiveSection {
  heading: string;
  paragraphs: string[];
}

export interface PrimaryExcerpt {
  label: string;
  original?: string;
  translation: string;
  note?: string;
}

export interface ArchiveEntry {
  id: string;
  title: string;
  subtitle: string;
  category: ArchiveCategory;
  era: string;
  locationOrOrigin: string;
  featured?: boolean;
  originalScript?: string;
  quote?: {
    text: string;
    source: string;
  };
  summary: string;
  sections: ArchiveSection[];
  primaryExcerpts?: PrimaryExcerpt[];
  chronology?: { year: string; event: string }[];
  keyFigures?: string[];
  highlights: { label: string; value: string }[];
  sources?: string[];
  relatedIds?: string[];
  tags: string[];
}

export interface TimelineMilestone {
  year: string;
  title: string;
  summary: string;
  category: ArchiveCategory;
  archiveId?: string;
}

export interface OrkhonRuneInfo {
  char: string;
  sound: string;
  example: string;
  harmony: 'Kalın' | 'İnce' | 'Ortak / Ünlü';
}

export const ARCHIVE_CATEGORIES: ('Tümü' | ArchiveCategory)[] = [
  'Tümü',
  'Yazıtlar ve Kaynaklar',
  'Devlet Geleneği ve Tarih',
  'Kültür, Sanat ve Bilim',
  'Fikir ve Ülkü Mirası',
];

export const ORKHON_RUNES: OrkhonRuneInfo[] = [
  { char: '𐰀', sound: 'A / E', example: 'At, El', harmony: 'Ortak / Ünlü' },
  { char: '𐰃', sound: 'I / İ', example: 'İl, Bilge', harmony: 'Ortak / Ünlü' },
  { char: '𐰆', sound: 'O / U', example: 'Orhun, Ulus', harmony: 'Ortak / Ünlü' },
  { char: '𐰇', sound: 'Ö / Ü', example: 'Ötüken, Türk', harmony: 'Ortak / Ünlü' },
  { char: '𐰉', sound: 'B (Kalın)', example: 'Bodun (Millet)', harmony: 'Kalın' },
  { char: '𐰋', sound: 'B (İnce)', example: 'Bilge, Beg', harmony: 'İnce' },
  { char: '𐰑', sound: 'D (Kalın)', example: 'Ad, Yada', harmony: 'Kalın' },
  { char: '𐰓', sound: 'D (İnce)', example: 'Edgü (İyi)', harmony: 'İnce' },
  { char: '𐰍', sound: 'G / Ğ (Kalın)', example: 'Kağan, Yağız', harmony: 'Kalın' },
  { char: '𐰏', sound: 'G (İnce)', example: 'Tigin, Bilge', harmony: 'İnce' },
  { char: '𐰴', sound: 'K (Kalın)', example: 'Kağan, Kılıç', harmony: 'Kalın' },
  { char: '𐰚', sound: 'K (İnce)', example: 'Kül, Kök', harmony: 'İnce' },
  { char: '𐰞', sound: 'L (Kalın)', example: 'Al, Kılıç', harmony: 'Kalın' },
  { char: '𐰠', sound: 'L (İnce)', example: 'İl, Kül', harmony: 'İnce' },
  { char: '𐰢', sound: 'M', example: 'Men, Mengü', harmony: 'Ortak / Ünlü' },
  { char: '𐰣', sound: 'N (Kalın)', example: 'Kağan, Bodun', harmony: 'Kalın' },
  { char: '𐰤', sound: 'N (İnce)', example: 'Tenğri, Ötüken', harmony: 'İnce' },
  { char: '𐰭', sound: 'NG (Ň)', example: 'Tenğri, Mengü', harmony: 'Ortak / Ünlü' },
  { char: '𐰯', sound: 'P', example: 'Alp, Kapğan', harmony: 'Ortak / Ünlü' },
  { char: '𐰺', sound: 'R (Kalın)', example: 'Arslan, Bar', harmony: 'Kalın' },
  { char: '𐰼', sound: 'R (İnce)', example: 'Türk, Er', harmony: 'İnce' },
  { char: '𐰽', sound: 'S (Kalın)', example: 'Sub (Su), Asra', harmony: 'Kalın' },
  { char: '𐰾', sound: 'S (İnce)', example: 'Kes, Esen', harmony: 'İnce' },
  { char: '𐱁', sound: 'Ş', example: 'Yaş, Taş', harmony: 'Ortak / Ünlü' },
  { char: '𐱃', sound: 'T (Kalın)', example: 'Taş, Ata', harmony: 'Kalın' },
  { char: '𐱅', sound: 'T (İnce)', example: 'Türk, Tenğri', harmony: 'İnce' },
  { char: '𐰲', sound: 'Ç', example: 'Aç, Üç', harmony: 'Ortak / Ünlü' },
  { char: '𐰖', sound: 'Y (Kalın)', example: 'Yağız, Yurt', harmony: 'Kalın' },
  { char: '𐰘', sound: 'Y (İnce)', example: 'Yer, Yiğit', harmony: 'İnce' },
  { char: '𐰔', sound: 'Z', example: 'Yağız, Öz', harmony: 'Ortak / Ünlü' },
];

const BACK_VOWELS = new Set(['a', 'ı', 'o', 'u']);
const FRONT_VOWELS = new Set(['e', 'i', 'ö', 'ü']);

/**
 * Türkçe metni ünlü uyumunu (kalın/ince ünsüz ayrımı) dikkate alarak
 * Köktürk (Orhun) tamgalarına dönüştürür.
 */
export function transliterateToOrkhon(input: string): string {
  const words = input.trim().toLocaleLowerCase('tr-TR').split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';

  const convertedWords = words.map((word) => {
    let frontCount = 0;
    let backCount = 0;
    for (const ch of word) {
      if (FRONT_VOWELS.has(ch)) frontCount++;
      if (BACK_VOWELS.has(ch)) backCount++;
    }
    const isFront = frontCount > backCount;

    let result = '';
    for (let i = 0; i < word.length; i++) {
      const ch = word[i];
      const next = word[i + 1] || '';

      if (ch === 'n' && (next === 'g' || next === 'ğ')) {
        result += '𐰭';
        i++;
        continue;
      }

      switch (ch) {
        case 'a':
        case 'e':
          // Sözcük başında veya sonunda A/E gösterimi
          if (i === 0 || i === word.length - 1) result += '𐰀';
          break;
        case 'ı':
        case 'i':
          result += '𐰃';
          break;
        case 'o':
        case 'u':
          result += '𐰆';
          break;
        case 'ö':
        case 'ü':
          result += '𐰇';
          break;
        case 'b':
          result += isFront ? '𐰋' : '𐰉';
          break;
        case 'c':
        case 'ç':
          result += '𐰲';
          break;
        case 'd':
          result += isFront ? '𐰓' : '𐰑';
          break;
        case 'f':
        case 'p':
          result += '𐰯';
          break;
        case 'g':
        case 'ğ':
          result += isFront ? '𐰏' : '𐰍';
          break;
        case 'h':
        case 'k':
          result += isFront ? '𐰚' : '𐰴';
          break;
        case 'l':
          result += isFront ? '𐰠' : '𐰞';
          break;
        case 'm':
          result += '𐰢';
          break;
        case 'n':
          result += isFront ? '𐰤' : '𐰣';
          break;
        case 'r':
          result += isFront ? '𐰼' : '𐰺';
          break;
        case 's':
          result += isFront ? '𐰾' : '𐰽';
          break;
        case 'ş':
          result += '𐱁';
          break;
        case 't':
          result += isFront ? '𐱅' : '𐱃';
          break;
        case 'v':
        case 'y':
          result += isFront ? '𐰘' : '𐰖';
          break;
        case 'z':
          result += '𐰔';
          break;
        default:
          break;
      }
    }
    return result;
  });

  return convertedWords.filter(Boolean).join(' ⁚ ');
}

export const TURKIC_TIMELINE: TimelineMilestone[] = [
  {
    year: 'MÖ 209',
    title: 'Büyük Hun İmparatorluğu (Mete Han)',
    summary: 'İlk düzenli Onlu Ordu Sistemi kuruldu ve Türk boyları tek siyasi birlik altında toplandı.',
    category: 'Devlet Geleneği ve Tarih',
    archiveId: 'buyuk-hun-imparatorlugu',
  },
  {
    year: '552',
    title: 'Göktürk Kağanlığı Kuruldu',
    summary: 'Bumin Kağan ve İstemi Yabgu önderliğinde "Türk" adını resmen taşıyan ilk kağanlık kuruldu.',
    category: 'Devlet Geleneği ve Tarih',
    archiveId: 'gokturk-kaganligi',
  },
  {
    year: '720–735',
    title: 'Orhun Kitabeleri Dikildi',
    summary: 'Bilge Tonyukuk, Kül Tigin ve Bilge Kağan yazıtlarıyla Türk dili ve devlet felsefesi taşa kazındı.',
    category: 'Yazıtlar ve Kaynaklar',
    archiveId: 'orhun-kitabeleri',
  },
  {
    year: '744',
    title: 'Uygur Kağanlığı Dönemi',
    summary: 'Şehirleşme, kâğıt-matbaa kullanımı ve yazılı edebiyat Orta Asya’da yüksek bir kültür hamlesine dönüştü.',
    category: 'Kültür, Sanat ve Bilim',
    archiveId: 'uygur-kultur-mirasi',
  },
  {
    year: '1069–1074',
    title: 'Kutadgu Bilig & Dîvânu Lugâti’t-Türk',
    summary: 'Yusuf Has Hacib ve Kaşgarlı Mahmud, Türk devlet düşüncesi ile Türk dilinin iki temel başyapıtını yazdı.',
    category: 'Yazıtlar ve Kaynaklar',
    archiveId: 'divanu-lugatit-turk',
  },
  {
    year: '1071',
    title: 'Malazgirt Zaferi',
    summary: 'Sultan Alparslan komutasındaki Büyük Selçuklu ordusu Anadolu’nun kapılarını ebedî Türk yurdu olarak açtı.',
    category: 'Devlet Geleneği ve Tarih',
    archiveId: 'buyuk-selcuklu-malazgirt',
  },
  {
    year: '1420',
    title: 'Semerkant Rasathanesi',
    summary: 'Uluğ Bey gökbilim araştırmalarıyla Türkistan Rönesansı’nın bilimsel zirvesini inşa etti.',
    category: 'Kültür, Sanat ve Bilim',
    archiveId: 'ulug-bey-semerkant',
  },
  {
    year: '1513',
    title: 'Piri Reis Dünya Haritası',
    summary: 'Türk denizcilik tarihinin zirvesi Kitâb-ı Bahriye ve Atlantik’i de gösteren Dünya Haritası çizildi.',
    category: 'Kültür, Sanat ve Bilim',
    archiveId: 'piri-reis-kitab-i-bahriye',
  },
  {
    year: '1883',
    title: 'Tercüman Gazetesi (İsmail Gaspıralı)',
    summary: '"Dilde, fikirde, işte birlik" şiarıyla tüm Türk dünyasını kucaklayan büyük aydınlanma hareketi başladı.',
    category: 'Fikir ve Ülkü Mirası',
    archiveId: 'ismail-gaspirali',
  },
  {
    year: '1923',
    title: 'Türkiye Cumhuriyeti’nin İlanı',
    summary: 'Gazi Mustafa Kemal Atatürk önderliğinde millî egemenliğe dayalı çağdaş Türk devleti kuruldu.',
    category: 'Devlet Geleneği ve Tarih',
    archiveId: 'cumhuriyet-ve-ataturk',
  },
];

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: 'orhun-kitabeleri',
    title: 'Orhun Kitabeleri (Göktürk Yazıtları)',
    subtitle: 'Türk Adının, Devlet Aklının ve Millî Bilincin Taşa Kazınmış Bengü Taşları',
    category: 'Yazıtlar ve Kaynaklar',
    era: 'VIII. Yüzyıl (720–735)',
    locationOrOrigin: 'Orhun Vadisi — Ötüken (Bugünkü Moğolistan)',
    featured: true,
    originalScript: '𐱅𐰇𐰼𐰰 ⁚ 𐰋𐰃𐰠𐰏𐰀 ⁚ 𐰴𐰍𐰣',
    quote: {
      text: 'Üstte mavi gök çökmedikçe, altta yağız yer delinmedikçe, Türk milleti, senin ilini ve töreni kim bozabilir? Türk milleti, titre ve kendine dön!',
      source: 'Kül Tigin & Bilge Kağan Yazıtları (Doğu Yüzü)',
    },
    summary:
      'İkinci Göktürk Kağanlığı döneminde Vezir Bilge Tonyukuk, Başkomutan Kül Tigin ve Bilge Kağan adına dikilen Orhun Kitabeleri; Türkçenin günümüze ulaşan ilk büyük yazılı anıtları, Türk devlet felsefesinin temel beyannamesi ve 38 harfli Köktürk alfabesinin ölmez şaheserleridir.',
    sections: [
      {
        heading: 'Tarihî Arka Plan ve Üç Büyük Anıt',
        paragraphs: [
          'Birinci Göktürk Kağanlığı’nın ardından yaklaşık yarım yüzyıl süren esaret dönemini İlteriş Kutluk Kağan önderliğinde sona erdiren II. Göktürk Kağanlığı, Türk milletinin yeniden doğuşunu yalnızca kılıçla değil, gelecek nesillere bırakılacak kalıcı "bengü taşlarla" (ebedî taşlarla) mühürlemiştir.',
          'Orhun külliyesinin üç temel anıtı şunlardır: Bilge Tonyukuk Yazıtı (yaklaşık 720–726, iki dikili taş hâlinde), Kül Tigin Yazıtı (732, kardeşi Bilge Kağan tarafından diktirilmiştir) ve Bilge Kağan Yazıtı (735, oğlu Tengri Kağan döneminde tamamlanmıştır). Kül Tigin ve Bilge Kağan yazıtlarının metinleri yeğenleri Yolluğ Tigin tarafından yazılmış ve taşa işlenmiştir.',
        ],
      },
      {
        heading: 'Devlet Felsefesi, Töre ve Sosyal Sorumluluk',
        paragraphs: [
          'Orhun Kitabeleri sıradan birer mezar taşı değil, bir kağanın milletine verdiği hesap ve gelecek kuşaklara bıraktığı siyasî vasiyetnamedir. Yazıtlarda hükümdarların milleti için "gece uyumadığı, gündüz oturmadığı", ölesiye çalışarak "aç milleti doyurduğu, çıplak milleti giydirdiği, az milleti çoğalttığı" vurgulanır.',
          'Metinlerde "İl" (bağımsız devlet) ile "Töre" (yazısız anayasa ve hukuk düzeni) birbirinden ayrılmaz iki temel direk olarak tanımlanır. Devletini ve töresini yitiren milletin beylik oğullarının kul, hanımlık kızlarının cariye olacağı açık bir dille hatırlatılarak bağımsızlık şuurunun daima uyanık tutulması öğütlenir.',
        ],
      },
      {
        heading: 'Keşfi, Çözülmesi ve Dilbilimsel Değeri',
        paragraphs: [
          'Yüzyıllar boyunca bozkırda ayakta kalan yazıtlar 1889 yılında Rus araştırmacı Nikolay Yadrintsev tarafından yeniden bilim dünyasına tanıtıldı. Yazıtların kuzey ve batı yüzlerindeki Çince metinler ile Köktürk harfli metinlerin karşılaştırılması sonucu Danimarkalı dilbilimci Vilhelm Thomsen, 15 Aralık 1893’te Kopenhag Bilimler Akademisi’nde Köktürk alfabesini çözdüğünü ilan etti.',
          'Thomsen’in okuduğu ilk sözcükler "Tenğri" (𐱅𐰭𐰼𐰃) ve "Türk" (𐱅𐰇𐰼𐰰) oldu. Sağdan sola yazılan 38 harfli Köktürk alfabesinin Türkçenin ses yapısına ve kalın-ince ünlü uyumuna olan mükemmel uyumu, VIII. yüzyıldan çok daha önce köklü bir yazı geleneğinin bulunduğunu göstermektedir.',
        ],
      },
    ],
    primaryExcerpts: [
      {
        label: 'Kül Tigin Yazıtı — Doğu Yüzü (Yaratılış ve Töre)',
        original: '𐰇𐰔𐰀 ⁚ 𐰚𐰇𐰚 ⁚ 𐱅𐰭𐰼𐰃 ⁚ 𐰀𐰽𐰺𐰀 ⁚ 𐰖𐰍𐰕 ⁚ 𐰘𐰼 ⁚ 𐰴𐰃𐰞𐰣𐰑𐰸𐰑𐰀',
        translation:
          'Üstte mavi gök, altta yağız yer kılındıkta, ikisi arasında insanoğlu kılınmış. İnsanoğlunun üzerine atalarım Bumin Kağan, İstemi Kağan oturmuş. Oturarak Türk milletinin ilini, töresini tutuvermiş, düzenleyivermiş.',
        note: 'Kül Tigin Yazıtı Doğu Yüzü 1. satır; Türk kozmolojisi ve devlet kuruluşunu özetler.',
      },
      {
        label: 'Kül Tigin Yazıtı — Doğu Yüzü (Bağımsızlık Çağrısı)',
        original: '𐱅𐰇𐰼𐰰 ⁚ 𐰉𐰆𐰑𐰣 ⁚ 𐰅𐰼𐱅𐰤 ⁚ 𐰇𐰚𐰤',
        translation:
          'Türk Oğuz beyleri, milleti, işitin: Üstte gök basmasa, altta yer delinmese, Türk milleti, senin ilini ve töreni kim bozabilir? Türk milleti, vazgeç, pişman ol, titre ve kendine dön!',
        note: 'İhanet ve gaflet sonucu yaşanan felaketlerden ders çıkarılmasını öğütleyen tarihî hitap.',
      },
      {
        label: 'Bilge Kağan Yazıtı — Doğu Yüzü (Millet Sevgisi)',
        translation:
          'Türk milleti için gece uyumadım, gündüz oturmadım. Kardeşim Kül Tigin ile ölesiye yitesiye çalıştım. Ölecek milleti diriltip besledim; çıplak milleti giydirdim, fakir milleti zengin kıldım, az milleti çok kıldım.',
        note: 'Türk hakanının sosyal devlet ve halka hizmet anlayışının özeti.',
      },
      {
        label: 'Bilge Tonyukuk Yazıtı (Strateji ve Öngörü)',
        translation:
          'Yufka olanı delmek kolaydır, ince olanı kırmak kolaydır. Yufka kalın olsa delmek zordur; ince yoğun olsa kırmak zordur.',
        note: 'Türk boylarının birlik içinde hareket etmesinin önemini anlatan bilgece uyarı.',
      },
    ],
    chronology: [
      { year: '682', event: 'İlteriş Kutluk Kağan ve Bilge Tonyukuk önderliğinde II. Göktürk Kağanlığı kuruldu.' },
      { year: '720–726', event: 'Bilge Tonyukuk kendi adına iki dikili taş yazdırdı.' },
      { year: '731', event: 'Kül Tigin vefat etti; 732 yılında Kül Tigin Anıtı dikildi.' },
      { year: '734', event: 'Bilge Kağan vefat etti; 735 yılında Bilge Kağan Anıtı dikildi.' },
      { year: '1889', event: 'N. M. Yadrintsev Orhun Vadisi’nde yazıtları yeniden keşfetti.' },
      { year: '1893', event: 'Vilhelm Thomsen Köktürk alfabesini çözdü.' },
    ],
    keyFigures: ['Bilge Kağan', 'Kül Tigin', 'Bilge Tonyukuk', 'Yolluğ Tigin', 'İlteriş Kutluk Kağan'],
    highlights: [
      { label: 'Dönem', value: 'II. Göktürk Kağanlığı (MS 720–735)' },
      { label: 'Alfabe', value: '38 Harfli Köktürk (Orhun) Alfabesi' },
      { label: 'Başlıca Anıtlar', value: 'Tonyukuk, Kül Tigin, Bilge Kağan' },
      { label: 'Yazarı', value: 'Yolluğ Tigin & Bilge Tonyukuk' },
      { label: 'Çözülme Tarihi', value: '15 Aralık 1893 (Vilhelm Thomsen)' },
      { label: 'Konum', value: 'Ötüken / Orhun Vadisi (Moğolistan)' },
    ],
    sources: [
      'Muharrem Ergin — Orhun Abideleri',
      'Talat Tekin — Orhon Yazıtları',
      'Vilhelm Thomsen — Inscriptions de l’Orkhon déchiffrées (1896)',
      'Ahmet Bican Ercilasun — Türk Kağanlığı ve Türk Bengü Taşları',
    ],
    relatedIds: ['gokturk-kaganligi', 'yenisey-yazitlari', 'divanu-lugatit-turk'],
    tags: ['Orhun', 'Göktürk', 'Kül Tigin', 'Bilge Kağan', 'Tonyukuk', 'Töre', 'Köktürkçe'],
  },
  {
    id: 'divanu-lugatit-turk',
    title: "Dîvânu Lugâti't-Türk",
    subtitle: 'Türk Dilinin İlk Büyük Sözlüğü, Dilbilgisi Kitabı ve Türk Dünyası Ansiklopedisi',
    category: 'Yazıtlar ve Kaynaklar',
    era: 'XI. Yüzyıl (1072–1074)',
    locationOrOrigin: 'Kaşgar / Bağdat (Karahanlı Dönemi)',
    quote: {
      text: 'Türk dilini öğreniniz; çünkü onların uzun sürecek bir egemenlikleri vardır.',
      source: "Kaşgarlı Mahmud — Dîvânu Lugâti't-Türk Mukaddimesi",
    },
    summary:
      'Kaşgarlı Mahmud tarafından 1072–1074 yılları arasında kaleme alınan eser, yaklaşık 7.500 Türkçe sözcüğü açıklamasının yanı sıra dönemin Türk boylarını, ağız özelliklerini, atasözlerini (sav), şiirlerini (koşuk/sagu), coğrafyasını ve ünlü Türk Dünyası Haritasını içerir.',
    sections: [
      {
        heading: 'Yazılış Amacı ve Bilimsel Yöntem',
        paragraphs: [
          'XI. yüzyılda Türklerin siyasi nüfuzunun Asya ve Ortadoğu’ya yayıldığı dönemde Kaşgarlı Mahmud, Türkçenin Arapça kadar zengin ve köklü bir kültür dili olduğunu göstermek ve yabancılara Türkçeyi öğretmek amacıyla bu eşsiz eseri yazmıştır.',
          'Kaşgarlı Mahmud yalnızca masa başında çalışmamış; Türk illerini, obalarını ve şehirlerini yıllarca dolaşarak Oğuz, Kıpçak, Karluk, Uygur, Yağma, Çiğil ve Kırgız gibi boyların söz varlığını, ses değişimlerini ve dilbilgisi kurallarını doğrudan saha derlemesiyle kayıt altına almıştır.',
        ],
      },
      {
        heading: 'İlk Türk Dünyası Haritası ve Halk Edebiyatı',
        paragraphs: [
          'Eserin içinde yer alan renkli dairesel dünya haritası, XI. yüzyıl coğrafya tarihinin ve Türk dünyası tasavvurunun en değerli belgelerinden biridir. Haritanın merkezine Balasagun ve çevresindeki Türk yurtları yerleştirilmiş; dağlar, nehirler, denizler ve komşu ülkeler gösterilmiştir.',
          'Ayrıca İslamiyet öncesi ve erken dönem Türk edebiyatının Alp Er Tunga Sagusu gibi paha biçilmez sözlü ürünleri, yüzlerce atasözü (sav), deyim, halk hekimliği bilgisi ve mutfak kültürü unsuru da bu eser sayesinde günümüze ulaşmıştır.',
        ],
      },
      {
        heading: 'İstanbul Nüshasının Bulunuşu',
        paragraphs: [
          'Eserin günümüze ulaşan tek el yazması nüshası 1915 yılında İstanbul Sahaflar Çarşısı’nda büyük kitapsever ve araştırmacı Ali Emîrî Efendi tarafından tesadüfen bulunmuş, Kilisli Rifat Bilge’nin titiz çalışmasıyla yayımlanarak ilim dünyasına kazandırılmıştır.',
        ],
      },
    ],
    primaryExcerpts: [
      {
        label: 'Alp Er Tunga Sagusu’ndan',
        original: 'Alp Er Tunga öldi mü / Issız ajun kaldı mu / Ödlek öçin aldı mu / Emdi yürek yırtılur',
        translation:
          'Alp Er Tunga öldü mü, kötü dünya kaldı mı, felek öcünü aldı mı? Şimdi (onun acısıyla) yürek parçalanır.',
        note: 'Türk sözlü edebiyatının bilinen en eski ağıt (sagu) örneklerinden biridir.',
      },
      {
        label: 'Sav (Atasözü) Örnekleri',
        translation:
          'Bir karga ile kış gelmez. / Erdemsizden kut kaçar. / Kanı kan ile yumazlar (Kan kanla yıkanmaz).',
        note: 'Kaşgarlı Mahmud’un derlediği XI. yüzyıl Türk atasözlerinden.',
      },
    ],
    chronology: [
      { year: '1072', event: 'Kaşgarlı Mahmud eseri kaleme almaya başladı.' },
      { year: '1074–1077', event: 'Eser Bağdat’ta tamamlanıp Halife Muktedî-Biemrillâh’a sunuldu.' },
      { year: '1266', event: 'Muhammed bin Ebî Bekr ed-Dımaşkî tarafından Şam’da istinsah edilen tek nüsha yazıldı.' },
      { year: '1915', event: 'Ali Emîrî Efendi tarafından İstanbul’da bulundu.' },
    ],
    keyFigures: ['Kaşgarlı Mahmud', 'Ali Emîrî Efendi', 'Kilisli Rifat Bilge', 'Besim Atalay'],
    highlights: [
      { label: 'Müellif', value: 'Kaşgarlı Mahmud' },
      { label: 'Yazılış Tarihi', value: '1072–1074 (Tamamlanış: 1077)' },
      { label: 'Madde Sayısı', value: 'Yaklaşık 7.500 Türkçe Sözcük' },
      { label: 'İçerik', value: 'Sözlük, Dilbilgisi, Sav/Sagu/Koşuk, Dünya Haritası' },
      { label: 'Keşif', value: 'Ali Emîrî Efendi (1915, İstanbul)' },
    ],
    sources: [
      'Besim Atalay — Divanü Lûgat-it-Türk Tercümesi (TDK)',
      'Ahmet Bican Ercilasun & Ziyat Akkoyunlu — Kâşgarlı Mahmud Dîvânu Lugâti’t-Türk',
    ],
    relatedIds: ['kutadgu-bilig', 'orhun-kitabeleri', 'ali-sir-nevai'],
    tags: ['Kaşgarlı Mahmud', 'Türkçe', 'Sözlük', 'Karahanlı', 'Sav', 'Harita'],
  },
  {
    id: 'kutadgu-bilig',
    title: 'Kutadgu Bilig (Mutluluk Veren Bilgi)',
    subtitle: 'Türk Devlet Felsefesi ve Töre Hukukunun Ölümsüz Başyapıtı',
    category: 'Yazıtlar ve Kaynaklar',
    era: 'XI. Yüzyıl (1069–1070)',
    locationOrOrigin: 'Balasagun / Kaşgar (Karahanlı Dönemi)',
    quote: {
      text: 'Memleket tutmak için çok asker ve ordu lâzımdır; askeri beslemek için de çok mal ve servete ihtiyaç vardır. Bu malı elde etmek için halkın zengin olması gerekir; halkın zengin olması için de doğru kanunlar konulmalıdır.',
      source: 'Yusuf Has Hacib — Kutadgu Bilig (2057–2059. beyitler)',
    },
    summary:
      'Balasagunlu Yusuf Has Hacib tarafından 18 ayda 6.645 beyit olarak kaleme alınan ve Karahanlı hükümdarı Tavgaç Buğra Han’a sunulan Kutadgu Bilig, Türk devlet ve siyaset düşüncesinin ilk büyük yazılı siyasetnamesidir.',
    sections: [
      {
        heading: 'Dört Alegorik Sembol ve Devlet Dengesi',
        paragraphs: [
          'Yusuf Has Hacib eserini tiyatrovari bir diyalog örgüsü içinde dört sembolik şahsiyet üzerine inşa eder: Hükümdar Kün Togdı "Adalet ve Kanunu (Köni Törü)", Vezir Ay Toldı "Devlet Saadeti ve Kutu", vezirin oğlu Ögdülmiş "Aklı ve Bilgiyi", akraba Odgurmış ise "Akıbeti ve Manevî Ölçülülüğü" temsil eder.',
          'Bu dört sütun bir araya geldiğinde hem bireyin hem devletin dünya ve ahiret saadetine erişeceği anlatılır. Eserde adalet (töre) devletin varlık sebebi sayılır; zulmün bulunduğu yerde hükümdarlığın uzun ömürlü olamayacağı vurgulanır.',
        ],
      },
      {
        heading: 'Liyakat, Bilim ve Toplum Düzeni',
        paragraphs: [
          'Kutadgu Bilig’de yalnızca saray ve yönetim değil; bilginler, hekimler, çiftçiler, zanaatkârlar, tüccarlar ve elçiler de dahil toplumun bütün kesimlerinin görev ve hakları ele alınır.',
          'Özellikle "bilig" (bilgi) ve "ukuş" (akıl) kavramları en üstün insanî değerler olarak övülür; yöneticilerin öfkeden kaçınması, sözünün eri olması, liyakatli kişileri göreve getirmesi gerektiği belirtilir.',
        ],
      },
    ],
    primaryExcerpts: [
      {
        label: 'Adalet ve Töre Üzerine',
        translation:
          'Beylik iyidir, fakat daha iyi olanı töredir; onu doğru tatbik etmek gerekir. Zulüm ateş gibidir, yaklaşanı yakar; kanun ise su gibidir, nereye akarsa orada nimet biter.',
        note: 'Kün Togdı’nın hükümdarlık anlayışını özetleyen beyitler.',
      },
      {
        label: 'Bilgi ve Dilin Kıymeti',
        translation:
          'İnsanı yükselten bilgidir; akıl neredeyse ululuk oradadır. Dil, aklın ve bilginin tercümanıdır; insanı kıymetli kılan da sözüdür.',
        note: 'Kutadgu Bilig’den akıl, bilgi ve söz ahlakı üzerine.',
      },
    ],
    chronology: [
      { year: '1069–1070', event: 'Yusuf Has Hacib eseri Kaşgar’da tamamlayarak Tavgaç Buğra Han’a sundu ve "Has Hacib" unvanını aldı.' },
      { year: 'XV. yy', event: 'Viyana (Herat), Kahire ve Fergana (Namangan) nüshaları istinsah edildi.' },
    ],
    keyFigures: ['Yusuf Has Hacib', 'Tavgaç Buğra Han', 'Reşid Rahmeti Arat'],
    highlights: [
      { label: 'Müellif', value: 'Balasagunlu Yusuf Has Hacib' },
      { label: 'Tamamlanma Yılı', value: '1069–1070 (H. 462)' },
      { label: 'Hacim', value: '6.645 Beyit (Aruz vezni + 173 dörtlük)' },
      { label: 'Dört Temel İlke', value: 'Adalet, Kut, Akıl, Akıbet' },
      { label: 'Bilinen Nüshalar', value: 'Viyana, Kahire, Fergana' },
    ],
    sources: [
      'Reşid Rahmeti Arat — Kutadgu Bilig (Metin ve Çeviri, TTK / TDK)',
      'Halil İnalcık — Kutadgu Bilig’de Türk ve İran Siyaset Nazariye ve Gelenekleri',
    ],
    relatedIds: ['divanu-lugatit-turk', 'orhun-kitabeleri', 'atabetul-hakayik'],
    tags: ['Yusuf Has Hacib', 'Siyasetname', 'Adalet', 'Töre', 'Karahanlı', 'Kut'],
  },
  {
    id: 'yenisey-yazitlari',
    title: 'Yenisey ve Talas Yazıtları',
    subtitle: 'Güney Sibirya’dan Orta Asya’ya Uzanan Erken Dönem Bengü Taşlar',
    category: 'Yazıtlar ve Kaynaklar',
    era: 'VI.–VIII. Yüzyıllar',
    locationOrOrigin: 'Yukarı Yenisey Havzası (Tuva / Hakasya) ve Talas Vadisi',
    summary:
      'Orhun Kitabelerinden daha erken veya çağdaş dönemlere tarihlenen yüzü aşkın mezar ve anı taşından oluşan Yenisey ve Talas Yazıtları, Köktürk yazısının geniş bir coğrafyada günlük ve anıtsal kullanıma sahip olduğunu ortaya koyar.',
    sections: [
      {
        heading: 'Bozkırın Taşlaşmış Ağıtları',
        paragraphs: [
          'Yukarı Yenisey havzası (Tuva, Hakasya, Altay) ile Kırgızistan’daki Talas vadisinde bulunan yazıtlar genellikle bey, alp ve boy büyüklerinin mezarları başına dikilmiş küçük-orta ölçekli "bengü taşlardır".',
          'Orhun yazıtlarındaki büyük devlet hitabesinin aksine, Yenisey yazıtlarında insanî duygular ön plandadır: ölen yiğidin yaşadığı topraklara, eşine, çocuklarına, atlarına ve gök yüzüne duyduğu özlem "ayrıldım / bökmedim (doyamadım)" ifadeleriyle dile getirilir.',
        ],
      },
      {
        heading: 'Yazı Kültürünün Yaygınlığı',
        paragraphs: [
          'Sayıları 150’yi aşan bu taşlar, yalnızca başkent çevresinde değil, Sibirya’dan Yedisu’ya kadar sıradan boy beylerinin ve alp kişilerin dahi Köktürk alfabesini okuyup yazabildiğini kanıtlamaktadır.',
        ],
      },
    ],
    primaryExcerpts: [
      {
        label: 'Tipik Bir Yenisey Bengü Taşı İfadesi',
        translation:
          'Altın okluğumu belime bağladım; yüz erimden, eşimden, oğullarımdan doymadan ayrıldım. Gök ve yer baki kalsın!',
        note: 'Uybat ve Barık yöresi yazıtlarında sıkça görülen ayrılık ve yiğitlik motifi.',
      },
    ],
    keyFigures: ['H. N. Orkun', 'S. E. Malov', 'Osman Fikri Sertkaya'],
    highlights: [
      { label: 'Dönem', value: 'VI.–VIII. Yüzyıl' },
      { label: 'Buluntu Sayısı', value: '150+ Bengü Taş' },
      { label: 'Coğrafya', value: 'Tuva, Hakasya, Altay, Talas' },
    ],
    sources: ['Hüseyin Namık Orkun — Eski Türk Yazıtları', 'Talat Tekin — Yenisey Yazıtları'],
    relatedIds: ['orhun-kitabeleri', 'gokturk-kaganligi'],
    tags: ['Yenisey', 'Talas', 'Bengü Taş', 'Epigrafi', 'Sibirya'],
  },
  {
    id: 'atabetul-hakayik',
    title: "Atabetü'l-Hakâyık & Dîvân-ı Hikmet",
    subtitle: 'Hakikatlerin Eşiği ve Türkistan’ın Manevî Hikmet Pınarı',
    category: 'Yazıtlar ve Kaynaklar',
    era: 'XII. Yüzyıl',
    locationOrOrigin: 'Türkistan / Yesi (Semerkant – Yüknek)',
    quote: {
      text: 'Bilim ile bilinir saadet yolu; bilim öğren, bilginin sonu yoktur.',
      source: "Edib Ahmed Yükneki — Atabetü'l-Hakâyık",
    },
    summary:
      'XII. yüzyılda Edib Ahmed Yükneki’nin yazdığı "Atabetü’l-Hakâyık" ile Türkistan’ın büyük mutasavvıfı Hoca Ahmed Yesevî’nin sade Türkçe hikmetlerinden oluşan "Dîvân-ı Hikmet", Karahanlı ve Orta Asya Türkçesinin ahlak, ilim ve gönül dünyasını Anadolu’ya taşımıştır.',
    sections: [
      {
        heading: 'Edib Ahmed Yükneki ve Atabetü’l-Hakâyık',
        paragraphs: [
          'Hakaniye Türkçesiyle kaleme alınan ve Emir Muhammed Dad İspehsalar Bey’e sunulan Atabetü’l-Hakâyık ("Hakikatlerin Eşiği"), bilginin faziletini, cehaletin zararını, dilini tutmayı, cömertliği, alçakgönüllülüğü ve dünyanın geçiciliğini öğütleyen ahlaki bir eserdir.',
        ],
      },
      {
        heading: 'Hoca Ahmed Yesevî ve Anadolu’ya Uzanan Köprü',
        paragraphs: [
          'Yesi’de (bugünkü Türkistan şehri) yetiştirdiği binlerce derviş-alpereni ("Horasan Erenleri") Anadolu ve Balkanlara gönderen Hoca Ahmed Yesevî, sade halk Türkçesiyle söylediği dörtlüklerle (Hikmetler) Türkçenin bir inanç ve hikmet dili olarak yaşamasını sağlamıştır.',
          'Yunus Emre’den Hacı Bektaş-ı Velî’ye kadar Anadolu irfan geleneğinin kökleri doğrudan Yesevî ocağına dayanır.',
        ],
      },
    ],
    keyFigures: ['Edib Ahmed Yükneki', 'Hoca Ahmed Yesevî', 'Yunus Emre', 'Fuad Köprülü'],
    highlights: [
      { label: 'Dönem', value: 'XII. Yüzyıl' },
      { label: 'Temel Eserler', value: "Atabetü'l-Hakâyık & Dîvân-ı Hikmet" },
      { label: 'Kültürel Etki', value: 'Türkistan’dan Anadolu’ya İrfan Köprüsü' },
    ],
    sources: [
      'Reşid Rahmeti Arat — Atebetü’l-Hakayık',
      'Mehmet Fuad Köprülü — Türk Edebiyatında İlk Mutasavvıflar',
    ],
    relatedIds: ['kutadgu-bilig', 'divanu-lugatit-turk', 'dede-korkut-kitabi'],
    tags: ['Ahmed Yesevî', 'Yükneki', 'Hikmet', 'Ahlak', 'Türkçe'],
  },
  {
    id: 'buyuk-hun-imparatorlugu',
    title: 'Büyük Hun İmparatorluğu ve Onlu Teşkilat',
    subtitle: 'Bozkırın İlk Büyük Siyasi Birliği, Ordu Düzeni ve Vatan Anlayışı',
    category: 'Devlet Geleneği ve Tarih',
    era: 'MÖ 209 — MS 216',
    locationOrOrigin: 'Ötüken Merkezli Orta Asya Coğrafyası',
    quote: {
      text: 'Atımı isteyene veririm, eşimi de veririm; fakat milletimin toprağından bir karış dahi vermem. Çünkü toprak devletin temelidir!',
      source: 'Mete Han (MÖ 209)',
    },
    summary:
      'Teoman Yabgu döneminde temelleri atılan ve Mete Han (MÖ 209) ile imparatorluğa dönüşen Büyük Hun Devleti, dağınık Türk boylarını ilk kez tek bayrak altında birleştirmiş ve askerî tarihin dönüm noktası olan "Onlu Teşkilat" sistemini kurmuştur.',
    sections: [
      {
        heading: 'Mete Han ve Onlu Askerî Sistem',
        paragraphs: [
          'MÖ 209 yılında tahta çıkan Mete Han, ıslıklı ok (çavuş oku) ile eğittiği disiplinli süvari birliklerini 10, 100, 1.000 ve 10.000 (tümen) kişilik hiyerarşik birimlere ayırarak tarihteki ilk düzenli ordu teşkilatını kurmuştur. Bu tarih günümüzde de Türk Kara Kuvvetleri’nin kuruluş yıl dönümü olarak anılır.',
          'Bu teşkilat modeli sadece Hunlarla sınırlı kalmamış; Göktürkler, Uygurlar, Selçuklular, Osmanlılar ve çağdaş ordulara kadar uzanan bir komuta zinciri standardı oluşturmuştur.',
        ],
      },
      {
        heading: 'Toprak Egemenliği ve Kurultay Geleneği',
        paragraphs: [
          'Komşularının sınırındaki çorak bir arazi parçasını istemesi üzerine bazı danışmanların "değersiz bir toprak" diyerek verilmesini önermesine karşılık Mete Han’ın "Toprak devletin temelidir, nasıl verilir!" diyerek o beyleri cezalandırması, Türk tarihinde vatan toprağının kutsallığını ilan eden ilk büyük beyan kabul edilir.',
          'Devlet işleri yılın belirli zamanlarında boy beylerinin katıldığı Kurultay (Toy) meclislerinde görüşülür; kağanın yönetimi töreye ve danışma geleneğine dayanırdı.',
        ],
      },
    ],
    primaryExcerpts: [
      {
        label: 'Tarihî Kayıtlarda Mete Han’ın Toprak Cevabı',
        translation:
          'Toprak devletin temelidir; hiç kimsenin şahsi malı değildir ki başkasına bağışlansın!',
        note: 'MÖ 209 sonrası Doğu Hu (Tung-hu) elçilerine verilen cevap.',
      },
    ],
    chronology: [
      { year: 'MÖ 220', event: 'Teoman Yabgu döneminde Hun siyasi birliğinin ilk çekirdeği güçlendi.' },
      { year: 'MÖ 209', event: 'Mete Han Tanhu (Şanyü) oldu ve Onlu Ordu Sistemi kuruldu.' },
      { year: 'MÖ 200', event: 'Baiden (Paiteng) Kuşatması ile Çin Hanedanı vergiye bağlandı.' },
      { year: 'MÖ 174', event: 'Mete Han’ın vefatı; yerine oğlu Ki-ok geçti.' },
    ],
    keyFigures: ['Teoman Yabgu', 'Mete Han (Oğuz Kağan ile özdeşleştirilir)', 'Çi-Çi Yabgu'],
    highlights: [
      { label: 'Kuruluş / Zirve', value: 'MÖ 209 (Mete Han)' },
      { label: 'Askerî Miras', value: 'Onlu Sistem (Onbaşı – Tümenbaşı)' },
      { label: 'Meclis Geleneği', value: 'Toy / Kurultay' },
      { label: 'Devlet İlkesi', value: 'Toprak = Devletin Temeli' },
    ],
    sources: [
      'Bahaeddin Ögel — Büyük Hun İmparatorluğu Tarihi',
      'İbrahim Kafesoğlu — Türk Millî Kültürü',
    ],
    relatedIds: ['gokturk-kaganligi', 'orhun-kitabeleri', 'buyuk-selcuklu-malazgirt'],
    tags: ['Mete Han', 'Hunlar', 'Onlu Sistem', 'Devlet Geleneği', 'Kurultay'],
  },
  {
    id: 'gokturk-kaganligi',
    title: 'Göktürk Kağanlığı ve Ergenekon Ruhu',
    subtitle: 'Tarihte "Türk" Adıyla Kurulan İlk Büyük İmparatorluk',
    category: 'Devlet Geleneği ve Tarih',
    era: '552 — 744',
    locationOrOrigin: 'Ötüken Merkezli Avrasya Bozkırları',
    summary:
      '552 yılında Bumin Kağan ve kardeşi İstemi Yabgu önderliğinde kurulan Göktürk Kağanlığı, "Türk" adını resmî devlet adı olarak tarihe yazdıran ilk büyük imparatorluktur. Doğuda Mançurya’dan batıda Karadeniz ve Kafkasya’ya kadar uzanmıştır.',
    sections: [
      {
        heading: 'Bağımsızlık Kıvılcımı ve İkili Teşkilat',
        paragraphs: [
          'Altay dağlarında demircilik yapan Aşina soyundan Bumin Kağan, 552 yılında Juan-Juan (Avar) hâkimiyetine son vererek "İl Kağan" unvanını aldı. Devletin doğu kanadını merkez Ötüken’den Bumin Kağan, batı kanadını ise İstemi Yabgu yönetti.',
          'İstemi Yabgu döneminde İpek Yolu ticareti güvence altına alınarak Sasaniler ve Bizans İmparatorluğu ile doğrudan elçilik heyetleri teati edildi. 568 yılında Bizans elçisi Zemarkhos’un Türk başkentine gelişi, Türk diplomasisinin küresel ölçeğini göstermektedir.',
        ],
      },
      {
        heading: 'II. Göktürk Dirilişi ve Ergenekon Destanı',
        paragraphs: [
          '630–680 yılları arasında Çin baskısı altında geçen elli yıllık fetret devrinin ardından Kürşad ihtilalinin yaktığı bağımsızlık ateşi, 682’de İlteriş Kutluk Kağan ve Bilge Tonyukuk ile II. Göktürk Kağanlığı’nı doğurdu.',
          'Ergenekon Destanı’nda sarp demir dağları körüklerle eritip yeniden bozkıra çıkan Türklerin diriliş hikâyesi, Göktürklerin tarih sahnesine çıkışı ve esareti reddeden karakterinin ebedî sembolüdür.',
        ],
      },
    ],
    chronology: [
      { year: '552', event: 'Bumin Kağan I. Göktürk Kağanlığını kurdu.' },
      { year: '568', event: 'İstemi Yabgu Bizans İmparatorluğu ile diplomatik ittifak kurdu.' },
      { year: '639', event: 'Kürşad ve 40 yiğidin bağımsızlık ihtilali gerçekleşti.' },
      { year: '682', event: 'İlteriş Kutluk Kağan II. Göktürk Kağanlığını kurdu.' },
    ],
    keyFigures: ['Bumin Kağan', 'İstemi Yabgu', 'Mukan Kağan', 'Kürşad', 'İlteriş Kutluk Kağan'],
    highlights: [
      { label: 'Kuruluş', value: '552 (Bumin Kağan & İstemi Yabgu)' },
      { label: 'II. Kağanlık', value: '682 (İlteriş Kutluk Kağan)' },
      { label: 'Başkent', value: 'Ötüken' },
      { label: 'Diplomasi', value: 'Bizans ve Sasani Elçilik İlişkileri' },
    ],
    sources: [
      'Ahmet Taşağıl — Gök-Türkler I-II-III',
      'İbrahim Kafesoğlu — Eski Türk Devletleri',
    ],
    relatedIds: ['orhun-kitabeleri', 'buyuk-hun-imparatorlugu', 'uygur-kultur-mirasi'],
    tags: ['Göktürk', 'Bumin Kağan', 'İstemi Yabgu', 'Ergenekon', 'Ötüken', 'Kürşad'],
  },
  {
    id: 'buyuk-selcuklu-malazgirt',
    title: 'Büyük Selçuklu Devleti ve Malazgirt (1071)',
    subtitle: 'Anadolu’nun Kapılarını Açan Zafer ve Nizamiye Medreseleri Medeniyeti',
    category: 'Devlet Geleneği ve Tarih',
    era: '1040 — 1157',
    locationOrOrigin: 'Horasan / İran / Anadolu',
    quote: {
      text: 'Size öyle bir vatan aldım ki, ebediyen sizin olacaktır!',
      source: 'Sultan Alparslan (26 Ağustos 1071)',
    },
    summary:
      '1040 Dandanakan Zaferi ile Tuğrul ve Çağrı Beyler tarafından kurulan Büyük Selçuklu Devleti, 26 Ağustos 1071 Malazgirt Meydan Muharebesi ile Anadolu’nun kapılarını Türklere açmış; Nizamiye Medreseleri ile bilim ve devlet teşkilatında yeni bir çağ başlatmıştır.',
    sections: [
      {
        heading: 'Malazgirt ve Anadolu’nun Türkleşmesi',
        paragraphs: [
          'Sultan Alparslan’ın 26 Ağustos 1071 Cuma günü Malazgirt ovasında kendisinden katbekat kalabalık Bizans ordusuna karşı kazandığı zafer, dünya tarihinin akışını değiştirdi.',
          'Zaferin ardından komutanlarına Anadolu’nun fethini emreden Sultan Alparslan; Mengücek, Saltuk, Artuk, Danişmend ve Anadolu Selçuklu beyliklerinin kuruluşuyla Anadolu’yu kısa sürede kalıcı Türk yurdu hâline getirdi.',
        ],
      },
      {
        heading: 'Nizamiye Medreseleri ve İlim Hamlesi',
        paragraphs: [
          'Büyük Vezir Nizamülmülk’ün öncülüğünde Bağdat’tan Nişabur’a kadar kurulan Nizamiye Medreseleri, tarihteki ilk burslu ve teşkilatlı yükseköğretim kurumları arasında yer aldı. Bu medreseler hem devlet adamları hem de çağın büyük bilginlerini yetiştirdi.',
        ],
      },
    ],
    keyFigures: ['Tuğrul Bey', 'Çağrı Bey', 'Sultan Alparslan', 'Melikşah', 'Nizamülmülk'],
    highlights: [
      { label: 'Kuruluş', value: '1040 (Dandanakan)' },
      { label: 'Dönüm Noktası', value: '26 Ağustos 1071 Malazgirt Zaferi' },
      { label: 'Bilim Kurumu', value: 'Nizamiye Medreseleri' },
    ],
    sources: ['Osman Turan — Selçuklular Tarihi ve Türk-İslâm Medeniyeti'],
    relatedIds: ['buyuk-hun-imparatorlugu', 'cumhuriyet-ve-ataturk', 'divanu-lugatit-turk'],
    tags: ['Selçuklu', 'Malazgirt', 'Alparslan', 'Anadolu', 'Nizamülmülk'],
  },
  {
    id: 'cumhuriyet-ve-ataturk',
    title: 'Türkiye Cumhuriyeti ve Atatürk’ün Türk Dünyası Vizyonu',
    subtitle: 'Millî Egemenlik, Çağdaşlık ve Dil-Tarih Bilinci',
    category: 'Devlet Geleneği ve Tarih',
    era: '1923 — Günümüz',
    locationOrOrigin: 'Ankara / Türkiye Cumhuriyeti',
    quote: {
      text: 'Bugün Sovyetler Birliği dostumuzdur, komşumuzdur, müttefikimizdir. Bu dostluğa ihtiyacımız vardır. Fakat yarın ne olacağını kimse bugünden kestiremez... Onun için bizim oradaki kardeşlerimizi manen, lisanen, tarihen muhafaza etmeye ve köprüleri sağlam tutmaya mecburiyetimiz vardır.',
      source: 'Gazi Mustafa Kemal Atatürk (29 Ekim 1933)',
    },
    summary:
      'Gazi Mustafa Kemal Atatürk önderliğinde kurulan Türkiye Cumhuriyeti, millet iradesine dayanan çağdaş Türk devletini inşa ederken; Türk Tarih Kurumu (1931) ve Türk Dil Kurumu (1932) ile Türk kültür ve tarih araştırmalarını kurumsal güvenceye almıştır.',
    sections: [
      {
        heading: 'Millî Mücadele ve Cumhuriyet’in İnşası',
        paragraphs: [
          '19 Mayıs 1919’da Samsun’a çıkışla başlayan Millî Mücadele, Türk milletinin topyekûn istiklal iradesiyle zafere ulaştı ve 29 Ekim 1923’te Cumhuriyet’in ilanıyla taçlandı.',
          'Atatürk, Türk tarihini sadece birkaç yüzyıla hapsetmeyen derin bir tarih görüşüyle, Orta Asya’dan Anadolu’ya uzanan büyük Türk medeniyetinin bilimsel olarak araştırılmasını devlet politikası hâline getirdi.',
        ],
      },
      {
        heading: 'Türk Dünyası ile Köprüleri Sağlam Tutmak',
        paragraphs: [
          'Atatürk, Cumhuriyet’in 10. yıl dönümünde (29 Ekim 1933) yaptığı tarihî konuşmada, Sovyetler Birliği’nin dağılabileceğini yarım yüzyıl önceden öngörerek dış Türklerle dil, tarih ve gönül bağlarının mutlaka korunması gerektiğini vurgulamıştır.',
          'Gençliğe Hitabe ve Nutuk ise Türk gençliğine bağımsızlığı, aklı, bilimi ve Cumhuriyeti her koşulda savunma görevini emanet etmektedir.',
        ],
      },
    ],
    primaryExcerpts: [
      {
        label: 'Onuncu Yıl Nutku’ndan',
        translation:
          'Türk milletinin yürümekte olduğu terakki ve medeniyet yolunda, elinde ve kafasında tuttuğu meşale, müspet ilimdir... Ne mutlu Türk’üm diyene!',
        note: '29 Ekim 1933 — Ankara Hipodrom Meydanı.',
      },
    ],
    chronology: [
      { year: '19 Mayıs 1919', event: 'Millî Mücadele Samsun’da başlatıldı.' },
      { year: '29 Ekim 1923', event: 'Türkiye Cumhuriyeti ilan edildi.' },
      { year: '1931–1932', event: 'Türk Tarih Kurumu (1931) ve Türk Dil Kurumu (1932) kuruldu.' },
    ],
    keyFigures: ['Gazi Mustafa Kemal Atatürk', 'İsmet İnönü', 'Fevzi Çakmak', 'Ziya Gökalp'],
    highlights: [
      { label: 'Cumhuriyet İlanı', value: '29 Ekim 1923' },
      { label: 'Kurumlar', value: 'TTK (1931) & TDK (1932)' },
      { label: 'Temel Şiar', value: 'Ne Mutlu Türk’üm Diyene!' },
    ],
    sources: ['Gazi Mustafa Kemal Atatürk — Nutuk (1927)', 'Atatürk’ün Söylev ve Demeçleri'],
    relatedIds: ['ziya-gokalp', 'yusuf-akcura', 'ismail-gaspirali'],
    tags: ['Atatürk', 'Cumhuriyet', 'Nutuk', 'TDK', 'TTK', 'Türk Dünyası'],
  },
  {
    id: 'uygur-kultur-mirasi',
    title: 'Uygur Kağanlığı, Matbaa ve Şehir Medeniyeti',
    subtitle: 'Yerleşik Hayat, Kâğıt-Matbaa Sanatı ve Çok Dilli Yazılı Kültür',
    category: 'Kültür, Sanat ve Bilim',
    era: '744 — 840 (ve Turfan Uygurları)',
    locationOrOrigin: 'Orhun – Karabalasagun & Turfan Havzası',
    summary:
      '744 yılında Göktürklerin ardından kurulan Uygur Kağanlığı ve sonrasında Turfan-Koço bölgesinde devam eden Uygur devletleri; tarım, mimari, fresk sanatı, kâğıt üretimi ve hareketli ahşap harf matbaasıyla Türk medeniyet tarihinde çığır açmıştır.',
    sections: [
      {
        heading: 'Hareketli Matbaa ve Kütüphaneler',
        paragraphs: [
          'Turfan kazılarında elde edilen binlerce el yazması ve blok/ahşap harfli baskı sayfası, Uygur Türklerinin Gutenberg’den yüzyıllar önce hareketli harflerle kitap bastığını belgelemektedir.',
          'Soğd yazısından uyarlanan 14–18 harfli Uygur alfabesi; Karahanlılar, Harezm, Altın Orda ve hatta erken Osmanlı saray yazışmalarında ("bahşılar" vasıtasıyla) yüzyıllar boyunca kullanılmıştır.',
        ],
      },
      {
        heading: 'Hukuk Belgeleri ve Sanat',
        paragraphs: [
          'Uygurlardan günümüze kira sözleşmeleri, alım-satım senetleri, tıp reçeteleri, tiyatro metinleri (Maitrisimit) ve zengin minyatür örnekleri kalmıştır. Karabalasagun Yazıtı ise üç dilde (Uygurca, Soğdca, Çince) yazılmış önemli bir tarihî belgedir.',
        ],
      },
    ],
    keyFigures: ['Kutluk Bilge Kül Kağan', 'Bögü Kağan', 'Reşid Rahmeti Arat'],
    highlights: [
      { label: 'Dönem', value: '744–840 (Büyük Kağanlık) & IX–XIV. yy Turfan' },
      { label: 'Başkentler', value: 'Ordu-Balık (Karabalasagun), Koço' },
      { label: 'Buluş & Miras', value: 'Hareketli Ahşap Matbaa, Uygur Alfabesi' },
    ],
    sources: ['Ögel, Bahaeddin — İslamiyetten Önce Türk Kültür Tarihi', 'Ahmet Caferoğlu — Uygur Sözlüğü'],
    relatedIds: ['gokturk-kaganligi', 'orhun-kitabeleri', 'ulug-bey-semerkant'],
    tags: ['Uygur', 'Matbaa', 'Turfan', 'Karabalasagun', 'Sanat'],
  },
  {
    id: 'ulug-bey-semerkant',
    title: 'Uluğ Bey ve Semerkant Rasathanesi',
    subtitle: 'Türkistan Rönesansı’nın Gökbilim ve Matematik Zirvesi',
    category: 'Kültür, Sanat ve Bilim',
    era: 'XV. Yüzyıl (1420–1449)',
    locationOrOrigin: 'Semerkant (Timurlu Dönemi)',
    summary:
      'Timurlu hükümdarı ve astronom Uluğ Bey’in Semerkant’ta kurduğu medrese ve rasathane, XV. yüzyıl dünya biliminin en ileri gözlem merkezi olmuş; hazırlanan "Zîc-i Uluğ Bey" yüzyıllarca Doğu ve Batı astronomisinde temel başvuru eseri olarak kullanılmıştır.',
    sections: [
      {
        heading: 'Zîc-i Uluğ Bey ve Ölçüm Hassasiyeti',
        paragraphs: [
          '1420’de inşa edilen Semerkant Rasathanesi’nde yerin derinliğine uzanan 40 metrelik devasa meridyen kadranı (Fakhri sekstantı) kullanılmıştır. Uluğ Bey, Kadızâde-i Rûmî ve Ali Kuşçu’nun ortak çalışmalarıyla 1.018 yıldızın koordinatları yeniden ölçülmüştür.',
          'Hesapladığı yıldız yılı uzunluğu (365 gün, 6 saat, 10 dakika, 8 saniye), modern astronomik ölçümlere olağanüstü bir doğrulukla yaklaşmaktadır.',
        ],
      },
      {
        heading: 'Semerkant’tan İstanbul’a Bilim Köprüsü',
        paragraphs: [
          'Uluğ Bey’in şehadetinin ardından yetiştirdiği büyük astronom ve matematikçi Ali Kuşçu, önce Akkoyunlu hükümdarı Uzun Hasan’ın, ardından Fatih Sultan Mehmed’in davetiyle İstanbul’a gelerek Sahn-ı Seman Medreseleri’nde dersler vermiş ve Türkistan bilim mirasını Osmanlı başkentine taşımıştır.',
        ],
      },
    ],
    keyFigures: ['Uluğ Bey', 'Ali Kuşçu', 'Kadızâde-i Rûmî', 'Gıyaseddin Cemşid el-Kâşî'],
    highlights: [
      { label: 'Kurucu', value: 'Uluğ Bey (1394–1449)' },
      { label: 'Temel Eser', value: 'Zîc-i Uluğ Bey (1.018 Yıldız Kataloğu)' },
      { label: 'Bilim Çevresi', value: 'Ali Kuşçu, Kadızâde-i Rûmî' },
    ],
    sources: ['Aydın Sayılı — The Observatory in Islam', 'Adnan Adıvar — Osmanlı Türklerinde İlim'],
    relatedIds: ['ali-sir-nevai', 'piri-reis-kitab-i-bahriye'],
    tags: ['Uluğ Bey', 'Semerkant', 'Astronomi', 'Ali Kuşçu', 'Bilim'],
  },
  {
    id: 'dede-korkut-kitabi',
    title: 'Dede Korkut Hikâyeleri',
    subtitle: 'Oğuz Türklerinin Destansı Hafızası, Töre ve Bilgelik Kitabı',
    category: 'Kültür, Sanat ve Bilim',
    era: 'IX.–XI. Yüzyıl Olayları / XV. Yüzyıl Yazımı',
    locationOrOrigin: 'Sirderya’dan Anadolu ve Kafkasya’ya Oğuz Yurdu',
    summary:
      'Oğuz Türklerinin kahramanlıklarını, aile bağlarını, kadın-erkek dayanışmasını, adaleti, konukseverliği ve bilge ozanlık geleneğini anlatan Dede Korkut Kitabı; Türk dünyasının ortak sözlü ve yazılı kültür hazinesidir.',
    sections: [
      {
        heading: 'Nüshaları ve Boyların Yapısı',
        paragraphs: [
          'Uzun yüzyıllar sözlü gelenekte kopuz eşliğinde anlatılan destanlar XV. yüzyılın sonu ile XVI. yüzyılın başında yazıya geçirilmiştir. Uzun süre Dresden (12 boy) ve Vatikan (6 boy) nüshalarıyla bilinen eserin yakın dönemde bulunan Günbet nüshası, "Salur Kazan’ın Yedi Başlı Ejderhayı Öldürmesi" adlı 13. boyu da kazandırmıştır.',
          'Hikâyelerde Dirse Han Oğlu Boğaç Han, Bamsı Beyrek, Deli Dumrul, Basat ve Tepegöz gibi karakterler üzerinden yiğitlik, anne-baba duası, eş sadakati ve toplumsal dayanışma işlenir.',
        ],
      },
      {
        heading: 'UNESCO Ortak Mirası',
        paragraphs: [
          'Türkiye, Azerbaycan ve Kazakistan’ın ortak başvurusuyla Dede Korkut mirası 2018 yılında UNESCO İnsanlığın Somut Olmayan Kültürel Mirası Temsilî Listesi’ne kaydedilmiştir.',
        ],
      },
    ],
    primaryExcerpts: [
      {
        label: 'Dede Korkut’un Duasından',
        translation:
          'Yerli kara dağların yıkılmasın! Gölgelice kaba ağacın kesilmesin! Kamın akan görklü suyun kurumasın! Kadir Tanrı seni namerde muhtaç etmesin!',
        note: 'Her boyun sonunda Dede Korkut’un kopuzuyla ettiği geleneksel hayır dua.',
      },
    ],
    keyFigures: ['Dede Korkut (Korkut Ata)', 'Salur Kazan', 'Bamsı Beyrek', 'Boğaç Han', 'Muharrem Ergin'],
    highlights: [
      { label: 'Bilinen Nüshalar', value: 'Dresden, Vatikan, Günbet (13 Boy)' },
      { label: 'Kültür Öğesi', value: 'Kopuz, Ozanlık, Oğuz Töresi' },
      { label: 'UNESCO', value: 'Somut Olmayan Kültürel Miras (2018)' },
    ],
    sources: ['Muharrem Ergin — Dede Korkut Kitabı (TDK)', 'Orhan Şaik Gökyay — Dedem Korkudun Kitabı'],
    relatedIds: ['atabetul-hakayik', 'divanu-lugatit-turk', 'ali-sir-nevai'],
    tags: ['Dede Korkut', 'Oğuz', 'Destan', 'Kopuz', 'Edebiyat'],
  },
  {
    id: 'ali-sir-nevai',
    title: 'Ali Şîr Nevâî ve Muhâkemetü’l-Lugateyn',
    subtitle: 'Türkçenin Edebiyat ve Sanat Dili Olarak Savunucusu',
    category: 'Kültür, Sanat ve Bilim',
    era: 'XV. Yüzyıl (1441–1501)',
    locationOrOrigin: 'Herat (Timurlu Dönemi)',
    quote: {
      text: 'Türk dili öyle engin ve zengin bir dildir ki, duygu ve düşüncenin en ince ayrıntılarını ifadede hiçbir dilden geri kalmaz.',
      source: 'Ali Şîr Nevâî — Muhâkemetü’l-Lugateyn (1499)',
    },
    summary:
      'Çağatay Türkçesinin en büyük şairi, devlet adamı ve kültür hamisi Ali Şîr Nevâî, yazdığı Hamse ve "Muhâkemetü’l-Lugateyn" (İki Dilin Muhakemesi) adlı eseriyle Türkçenin yüksek şiir, felsefe ve sanat dili olduğunu ispatlamıştır.',
    sections: [
      {
        heading: 'Türkçe Şuurunun Abidesi: Muhâkemetü’l-Lugateyn',
        paragraphs: [
          'XV. yüzyıl edebiyat çevrelerinde Farsça yazmanın moda kabul edildiği bir ortamda Nevâî, genç Türk şairlerine seslenerek kendi ana dillerinin gücünü görmelerini istemiştir.',
          '1499’da yazdığı Muhâkemetü’l-Lugateyn’de Türkçenin yüzlerce fiil nüansı, ek zenginliği ve ifade kıvraklığı bakımından Farsçadan üstün olduğu yönleri örneklerle ortaya koymuştur.',
        ],
      },
      {
        heading: 'Bütün Türk Dünyasını Birleştiren Ekol',
        paragraphs: [
          'Türkçede ilk "Hamse"yi (beş büyük mesnevi) yazan Nevâî’nin eserleri yalnızca Orta Asya’da değil; İstanbul’dan Tebriz’e, Kazan’dan Kırım’a kadar okunmuş, şairlere "Nevâî dili" olarak ilham vermiştir.',
        ],
      },
    ],
    keyFigures: ['Ali Şîr Nevâî', 'Hüseyin Baykara', 'Agâh Sırrı Levend'],
    highlights: [
      { label: 'Temel Eserler', value: 'Muhâkemetü’l-Lugateyn (1499), Hamse' },
      { label: 'Edebiyat Lehçesi', value: 'Çağatay Türkçesi' },
      { label: 'Tarihî Rol', value: 'Türkçeyi Yüksek Sanat Dili Yapma Mücadelesi' },
    ],
    sources: ['Agâh Sırrı Levend — Ali Şîr Nevâî (TDK)', 'Kemal Eraslan — Alî-Şîr Nevâyî'],
    relatedIds: ['divanu-lugatit-turk', 'ulug-bey-semerkant', 'ismail-gaspirali'],
    tags: ['Ali Şîr Nevâî', 'Türkçe', 'Çağatay', 'Edebiyat'],
  },
  {
    id: 'piri-reis-kitab-i-bahriye',
    title: 'Piri Reis ve Kitâb-ı Bahriye',
    subtitle: 'Türk Denizcilik Biliminin Zirvesi ve 1513 Dünya Haritası',
    category: 'Kültür, Sanat ve Bilim',
    era: 'XVI. Yüzyıl (1513–1526)',
    locationOrOrigin: 'Gelibolu / İstanbul (Osmanlı Dönemi)',
    summary:
      'Büyük Türk amirali ve haritacısı Piri Reis (Ahmed Muhiddin Piri), 1513 yılında ceylan derisi üzerine çizdiği Dünya Haritası ve Akdeniz’in bütün kıyı, liman ve adalarını anlattığı "Kitâb-ı Bahriye" ile XVI. yüzyıl kartografya tarihinin en önemli eserlerini vermiştir.',
    sections: [
      {
        heading: '1513 Dünya Haritası',
        paragraphs: [
          'Gelibolu’da hazırlanan ve Yavuz Sultan Selim’e sunulan 1513 haritasının günümüze ulaşan batı parçası; İspanya, Portekiz, Batı Afrika kıyıları ile Orta ve Güney Amerika kıyılarını olağanüstü detaylarla gösterir.',
          'Piri Reis, haritasının kenar notlarında yirmiye yakın haritadan (aralarında Kristof Kolomb’un haritası da olmak üzere) yararlanarak bilimsel bir derleme yaptığını dürüstçe açıklamıştır.',
        ],
      },
      {
        heading: 'Kitâb-ı Bahriye',
        paragraphs: [
          '1521 ve 1526 yıllarında iki kez düzenlenen Kitâb-ı Bahriye, Akdeniz havzasının deniz yollarını, rüzgârlarını, sığlıklarını ve şehir planlarını yüzlerce harita eşliğinde sunan eşsiz bir denizcilik kılavuzudur.',
        ],
      },
    ],
    keyFigures: ['Piri Reis', 'Kemal Reis', 'Yavuz Sultan Selim', 'Kanuni Sultan Süleyman'],
    highlights: [
      { label: 'Dünya Haritası', value: '1513 (Ceylan Derisi Üzerine)' },
      { label: 'Denizcilik Atlası', value: 'Kitâb-ı Bahriye (1521 / 1526)' },
      { label: 'Önemi', value: 'Türk Kartografya & Denizcilik Zirvesi' },
    ],
    sources: ['Afet İnan — Pîrî Reis’in Hayatı ve Eserleri'],
    relatedIds: ['ulug-bey-semerkant', 'cumhuriyet-ve-ataturk'],
    tags: ['Piri Reis', 'Harita', 'Denizcilik', 'Osmanlı', 'Bilim'],
  },
  {
    id: 'ismail-gaspirali',
    title: 'İsmail Gaspıralı — "Dilde, Fikirde, İşte Birlik"',
    subtitle: 'Türk Dünyası Aydınlanmasının ve Ortak Kültür Şuurunun Öncüsü',
    category: 'Fikir ve Ülkü Mirası',
    era: 'XIX.–XX. Yüzyıl (1851–1914)',
    locationOrOrigin: 'Bahçesaray / Kırım',
    quote: {
      text: 'Dilde, fikirde, işte birlik!',
      source: 'İsmail Gaspıralı — Tercüman Gazetesi',
    },
    summary:
      'Kırımlı büyük mütefekkir ve eğitimci İsmail Gaspıralı, 1883’te Bahçesaray’da yayımlamaya başladığı Tercüman gazetesi ve Usûl-i Cedîd okullarıyla Kırım’dan Kazan’a, İstanbul’dan Türkistan’a kadar tüm Türk dünyasını ortak bir dil ve aydınlanma ideali etrafında buluşturmuştur.',
    sections: [
      {
        heading: 'Tercüman Gazetesi ve Ortak Türkçe İdeali',
        paragraphs: [
          '10 Nisan 1883’te ilk sayısı çıkan Tercüman gazetesi, yerel ağız ve yabancı terkip ağırlığından arındırılmış sade bir Türkçe kullanarak "Boğaziçi’ndeki kayıkçının da Kaşgar’daki deve sürücüsünün de anlayabileceği" bir ortak edebî dil oluşturmayı hedefledi.',
          'Gazetenin başlığının altında yer alan "Dilde, fikirde, işte birlik" ilkesi, günümüzde Türk Devletleri Teşkilatı’ndan sivil toplum kuruluşlarına kadar Türk dünyası iş birliğinin temel şiarı olarak yaşamaktadır.',
        ],
      },
      {
        heading: 'Usûl-i Cedîd Eğitim Devrimi',
        paragraphs: [
          'Okuma-yazmayı hızla öğreten ses temelli yeni yöntemle (Usûl-i Cedîd) Kırım, İdil-Ural, Azerbaycan ve Türkistan’da binlerce modern okul açılmasına öncülük etti. Müslüman-Türk kadınının eğitim ve toplum hayatındaki yerini güçlendirmek için "Âlem-i Nisvân" dergisini çıkardı.',
        ],
      },
    ],
    chronology: [
      { year: '1851', event: 'Kırım’ın Bahçesaray yakınlarındaki Avcıköy’de doğdu.' },
      { year: '1883', event: 'Tercüman gazetesini yayımlamaya başladı.' },
      { year: '1905–1906', event: 'Rusya Müslümanları Kongrelerinin toplanmasında öncü rol oynadı.' },
      { year: '1914', event: 'Bahçesaray’da vefat etti; Zincirli Medrese avlusuna defnedildi.' },
    ],
    keyFigures: ['İsmail Gaspıralı', 'Şefika Gaspıralı', 'Yusuf Akçura'],
    highlights: [
      { label: 'Yayın', value: 'Tercüman Gazetesi (1883–1918)' },
      { label: 'Eğitim Hamlesi', value: 'Usûl-i Cedîd Mektepleri' },
      { label: 'Temel Şiar', value: 'Dilde, Fikirde, İşte Birlik' },
    ],
    sources: ['Nadir Devlet — İsmail Bey Gaspıralı', 'Yavuz Akpınar — İsmail Gaspıralı Seçilmiş Eserleri'],
    relatedIds: ['yusuf-akcura', 'ziya-gokalp', 'cumhuriyet-ve-ataturk'],
    tags: ['İsmail Gaspıralı', 'Kırım', 'Tercüman', 'Birlik', 'Usûl-i Cedîd'],
  },
  {
    id: 'yusuf-akcura',
    title: 'Yusuf Akçura — Üç Tarz-ı Siyaset',
    subtitle: 'Modern Türk Siyasi Düşüncesinin Tarihî Manifestosu',
    category: 'Fikir ve Ülkü Mirası',
    era: 'XX. Yüzyıl (1904)',
    locationOrOrigin: 'Kazan / Kahire / İstanbul / Ankara',
    summary:
      'Kazanlı Türk tarihçi ve düşünür Yusuf Akçura, 1904 yılında Kahire’de yayımlanan "Türk" gazetesinde kaleme aldığı "Üç Tarz-ı Siyaset" makalesiyle Osmanlıcılık, İslamcılık ve Türkçülük akımlarını tarihî gerçeklik ışığında tahlil etmiştir.',
    sections: [
      {
        heading: 'Üç Siyasetin Mukayesesi',
        paragraphs: [
          'Akçura, XX. yüzyılın başında Osmanlı Devleti’nin bekası için öne sürülen üç yolu —"Osmanlı milleti meydana getirmek", "İslam birliği kurmak" ve "Irka/millete dayalı Türk birliği siyaseti"— nesnel şartlar bakımından incelemiş; millî devlet ve Türk dünyası dayanışmasının yükselen tarihî gerçeklik olduğunu ortaya koymuştur.',
        ],
      },
      {
        heading: 'Türk Yurdu ve Cumhuriyet Dönemi Tarih Çalışmaları',
        paragraphs: [
          '1911 yılında İstanbul’da "Türk Yurdu" dergisini kuran ve Türk Ocakları’nın kuruluşunda yer alan Yusuf Akçura, Cumhuriyet döneminde Ankara Hukuk Mektebi’nde dersler vermiş ve Türk Tarih Kurumu’nun ilk başkanlarından biri olarak millî tarih tezinin şekillenmesine büyük katkı sunmuştur.',
        ],
      },
    ],
    keyFigures: ['Yusuf Akçura', 'İsmail Gaspıralı', 'Ahmet Ağaoğlu', 'Mehmed Emin Yurdakul'],
    highlights: [
      { label: 'Temel Eser', value: 'Üç Tarz-ı Siyaset (1904)' },
      { label: 'Kurumsal Katkı', value: 'Türk Yurdu Dergisi & Türk Tarih Kurumu' },
    ],
    sources: ['Yusuf Akçura — Üç Tarz-ı Siyaset (TTK)', 'François Georgeon — Türk Milliyetçiliğinin Kökenleri'],
    relatedIds: ['ismail-gaspirali', 'ziya-gokalp', 'cumhuriyet-ve-ataturk'],
    tags: ['Yusuf Akçura', 'Üç Tarz-ı Siyaset', 'Türk Yurdu', 'Kazan', 'Fikir Tarihi'],
  },
  {
    id: 'ziya-gokalp',
    title: 'Ziya Gökalp — Türkçülüğün Esasları',
    subtitle: 'Millî Kültür (Hars), Çağdaşlık ve Turan Mefkûresinin Fikrî Çerçevesi',
    category: 'Fikir ve Ülkü Mirası',
    era: 'XX. Yüzyıl (1876–1924)',
    locationOrOrigin: 'Diyarbakır / Selanik / İstanbul / Ankara',
    quote: {
      text: 'Vatan ne Türkiyedir Türklere, ne Türkistan; Vatan büyük ve müebbet bir ülkedir: Turan.',
      source: 'Ziya Gökalp — Turan (1911)',
    },
    summary:
      'Türk sosyolojisinin kurucusu Ziya Gökalp, "Türkleşmek, İslamlaşmak, Muasırlaşmak" ve "Türkçülüğün Esasları" (1923) adlı eserleriyle millî kültür ile evrensel medeniyeti telif eden sistemli bir kültür ve devlet programını ortaya koymuştur.',
    sections: [
      {
        heading: 'Hars (Millî Kültür) ve Medeniyet Ayrımı',
        paragraphs: [
          'Gökalp’e göre "hars" bir milletin dili, dini, ahlakı, hukuku, güzel sanatları ve geleneklerinden oluşan özgün ruhudur; "medeniyet" ise milletlerarası bilimsel yöntem ve tekniktir. Türk milleti kendi millî harsını koruyup yücelterek çağdaş bilim ve medeniyette en ön safa geçmelidir.',
        ],
      },
      {
        heading: 'Dil, Tarih ve Turan Ülküsü',
        paragraphs: [
          'Genç Kalemler hareketi içinde Ömer Seyfettin ve Ali Canip Yöntem ile "Yeni Lisan" (sade, konuşulan İstanbul Türkçesi) hareketini başlatarak modern Türkçenin önünü açmıştır.',
          '1923’te yayımladığı "Türkçülüğün Esasları", Dilde, Ahlakta, Hukukta, İktisatta ve Siyasette millî programın başucu eseri olmuştur.',
        ],
      },
    ],
    keyFigures: ['Ziya Gökalp', 'Ömer Seyfettin', 'Ali Canip Yöntem', 'Gazi Mustafa Kemal Atatürk'],
    highlights: [
      { label: 'Temel Eserler', value: 'Türkçülüğün Esasları (1923), Kızıl Elma' },
      { label: 'Dil Hareketi', value: 'Genç Kalemler / Yeni Lisan (1911)' },
      { label: 'Ana Kavramlar', value: 'Hars, Medeniyet, Mefkûre' },
    ],
    sources: ['Ziya Gökalp — Türkçülüğün Esasları', 'Mehmet Kaplan — Türk Edebiyatı Üzerinde Araştırmalar'],
    relatedIds: ['ismail-gaspirali', 'yusuf-akcura', 'cumhuriyet-ve-ataturk'],
    tags: ['Ziya Gökalp', 'Turan', 'Hars', 'Yeni Lisan', 'Türkçülük'],
  },
];
