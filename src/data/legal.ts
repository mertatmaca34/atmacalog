import type { Lang } from '../i18n/ui';
import { LEGAL_COMMON_EXTRA, LEGAL_CONTENT_EXTRA } from './legal-extra';

export const LEGAL_PAGE_KEYS = [
  'notice',
  'privacy',
  'terms',
  'ai-transparency',
  'contact',
] as const;

export type LegalPageKey = (typeof LEGAL_PAGE_KEYS)[number];

export const SITE_LEGAL_META = {
  siteName: 'AtmacaLog',
  domain: 'atmacalog.com',
  siteUrl: 'https://atmacalog.com',
  publisherName: 'Mert Atmaca',
  contactEmail: 'mert@atmacalog.com',
  hostingProvider: 'Cloudflare, Inc.',
  hostingAddress: '101 Townsend St., San Francisco, CA 94107, USA',
  hostingPhone: '+1 (888) 993-5273',
  hostingUrl: 'https://www.cloudflare.com',
  lastUpdatedIso: '2026-12-18',
} as const;

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPageContent {
  navLabel: string;
  title: string;
  subtitle: string;
  metaDescription: string;
  sections: LegalSection[];
}

export interface ContactAction {
  id: string;
  title: string;
  description: string;
  subjectPrefix: string;
  ctaLabel: string;
}

export const LEGAL_COMMON: Record<
  Lang,
  {
    eyebrow: string;
    lastUpdatedLabel: string;
    lastUpdatedValue: string;
    legalNavAria: string;
    reportBannerTitle: string;
    reportBannerHint: string;
    responseTimeTitle: string;
    responseTimeBody: string;
    contactActions: ContactAction[];
  }
> = {
  tr: {
    eyebrow: 'Yasal & Şeffaflık Merkezi',
    lastUpdatedLabel: 'Son güncelleme',
    lastUpdatedValue: '29 Kasım 2026',
    legalNavAria: 'Yasal sayfalar',
    reportBannerTitle: 'İçerik bildirimi için hazırlandı',
    reportBannerHint: 'Aşağıdaki düzeltme veya telif/kaldırma bağlantısına tıkladığınızda ilgili yazı bağlantısı e-posta konusuna otomatik eklenir.',
    responseTimeTitle: 'Yanıt Süreleri',
    responseTimeBody:
      'Düzeltme, telif/kaldırma ve genel iletişim taleplerine genellikle 2–3 iş günü içinde; 6698 sayılı KVKK veya AB GDPR kapsamındaki resmi veri sahibi başvurularına en geç 30 gün içinde yanıt verilir.',
    contactActions: [
      {
        id: 'report',
        title: 'İçerik Hatası veya Düzeltme Bildir',
        description:
          'Yanlış bir istatistik, güncel olmayan bilgi veya bağlam hatası fark ettiyseniz ilgili yazı linki ve kaynakla birlikte iletin.',
        subjectPrefix: '[AtmacaLog Düzeltme]',
        ctaLabel: 'Düzeltme e-postası gönder',
      },
      {
        id: 'takedown',
        title: 'Telif Hakkı / Uyar-Kaldır (FSEK & DMCA)',
        description:
          '5846 sayılı FSEK, AB DSM Direktifi veya DMCA kapsamında telif/kişilik hakkı bildirimleri için ilgili URL ve gerekçeyi paylaşın.',
        subjectPrefix: '[AtmacaLog Telif / Kaldırma]',
        ctaLabel: 'Kaldırma talebi gönder',
      },
      {
        id: 'privacy',
        title: 'KVKK / GDPR Veri Sahibi Başvurusu',
        description:
          '6698 sayılı KVKK Madde 11 veya AB GDPR Madde 15–22 kapsamındaki bilgi, düzeltme ve silme talepleriniz için doğrudan ulaşın.',
        subjectPrefix: '[AtmacaLog KVKK / GDPR]',
        ctaLabel: 'Veri başvurusu gönder',
      },
      {
        id: 'general',
        title: 'Genel İletişim & Kaynak Önerisi',
        description:
          'Editöryal öneriler, birincil kaynak bildirimleri veya platform hakkında genel sorularınız için yazabilirsiniz.',
        subjectPrefix: '[AtmacaLog İletişim]',
        ctaLabel: 'E-posta gönder',
      },
    ],
  },
  en: {
    eyebrow: 'Legal & Transparency Center',
    lastUpdatedLabel: 'Last updated',
    lastUpdatedValue: 'November 29, 2026',
    legalNavAria: 'Legal pages',
    reportBannerTitle: 'Prepared for content report',
    reportBannerHint:
      'Clicking a correction or takedown link below automatically includes the referenced article in your email subject.',
    responseTimeTitle: 'Response Times',
    responseTimeBody:
      'Corrections, copyright/takedown notices, and general inquiries are typically answered within 2–3 business days. Formal data-subject requests under GDPR or Turkish KVKK are answered within 30 days.',
    contactActions: [
      {
        id: 'report',
        title: 'Report an Error or Request a Correction',
        description:
          'Spotted an inaccurate figure, outdated claim, or broken source link? Send the article URL along with supporting primary evidence.',
        subjectPrefix: '[AtmacaLog Correction]',
        ctaLabel: 'Send correction email',
      },
      {
        id: 'takedown',
        title: 'Copyright / Notice & Takedown (DMCA & FSEK)',
        description:
          'For copyright, attribution, or personal-rights takedown notices, include the exact URL, rights basis, and contact details.',
        subjectPrefix: '[AtmacaLog Copyright / Takedown]',
        ctaLabel: 'Send takedown notice',
      },
      {
        id: 'privacy',
        title: 'GDPR / KVKK Data Rights Request',
        description:
          'Exercise your access, rectification, erasure, or objection rights under EU GDPR (Arts. 15–22) or Turkish Law No. 6698 (KVKK Art. 11).',
        subjectPrefix: '[AtmacaLog Privacy / GDPR]',
        ctaLabel: 'Send privacy request',
      },
      {
        id: 'general',
        title: 'General Inquiries & Source Tips',
        description:
          'Questions about AtmacaLog, editorial methodology, or primary research sources worth tracking.',
        subjectPrefix: '[AtmacaLog Contact]',
        ctaLabel: 'Send email',
      },
    ],
  },
  fr: {
    eyebrow: 'Centre Légal & Transparence',
    lastUpdatedLabel: 'Dernière mise à jour',
    lastUpdatedValue: '29 novembre 2026',
    legalNavAria: 'Pages légales',
    reportBannerTitle: 'Signalement préparé pour cet article',
    reportBannerHint:
      'Les liens de correction ou de retrait ci-dessous pré-remplissent automatiquement l’objet de votre e-mail avec l’article concerné.',
    responseTimeTitle: 'Délais de réponse',
    responseTimeBody:
      'Les demandes de correction, de retrait (LCEN / droit d’auteur) et messages généraux reçoivent généralement une réponse sous 2 à 3 jours ouvrés. Les demandes RGPD ou KVKK sont traitées dans un délai maximal de 30 jours.',
    contactActions: [
      {
        id: 'report',
        title: 'Signaler une erreur ou demander une correction',
        description:
          'Une donnée inexacte, un lien brisé ou une analyse à actualiser ? Transmettez l’URL de l’article et la source primaire associée.',
        subjectPrefix: '[AtmacaLog Correction]',
        ctaLabel: 'Envoyer un signalement',
      },
      {
        id: 'takedown',
        title: 'Droit d’auteur / Demande de retrait (LCEN & DMCA)',
        description:
          'Pour toute notification relative au droit d’auteur ou aux droits de la personnalité, indiquez l’URL précise et le fondement de la demande.',
        subjectPrefix: '[AtmacaLog Retrait / Droits]',
        ctaLabel: 'Envoyer une notification',
      },
      {
        id: 'privacy',
        title: 'Demande RGPD / KVKK (Données personnelles)',
        description:
          'Exercez vos droits d’accès, de rectification, d’effacement ou d’opposition conformément au RGPD (art. 15 à 22) et à la loi KVKK.',
        subjectPrefix: '[AtmacaLog RGPD / Données]',
        ctaLabel: 'Envoyer une demande RGPD',
      },
      {
        id: 'general',
        title: 'Contact général & Suggestions éditoriales',
        description:
          'Toute autre question concernant AtmacaLog, sa méthodologie ou une source primaire à suivre.',
        subjectPrefix: '[AtmacaLog Contact]',
        ctaLabel: 'Envoyer un e-mail',
      },
    ],
  },
  ...LEGAL_COMMON_EXTRA,
};

export const LEGAL_CONTENT: Record<Lang, Record<LegalPageKey, LegalPageContent>> = {
  tr: {
    notice: {
      navLabel: 'Künye',
      title: 'Künye ve Yasal Bildirim',
      subtitle:
        'AtmacaLog (atmacalog.com) yayın sorumlusu, barındırma altyapısı ve yasal bildirim bilgileri.',
      metaDescription:
        'AtmacaLog künye bilgileri, yayın sorumlusu, barındırma sağlayıcı ve fikri mülkiyet bildirimi.',
      sections: [
        {
          heading: '1. Yayın Sahibi ve Sorumlusu',
          paragraphs: [
            'AtmacaLog (https://atmacalog.com), Mert Atmaca tarafından bireysel ve bağımsız olarak yürütülen 6 dilli (Türkçe, İngilizce, İspanyolca, Almanca, Fransızca ve Portekizce) bir teknoloji ve meslek analiz platformudur.',
          ],
          bullets: [
            'Yayın Sahibi ve Yayın Sorumlusu: Mert Atmaca (Bireysel yayıncı — Türkiye)',
            'İletişim ve Yasal Bildirim E-postası: mert@atmacalog.com',
            'Yayın Adresi: https://atmacalog.com',
          ],
        },
        {
          heading: '2. Barındırma Sağlayıcı (Hosting)',
          paragraphs: [
            'Platform statik web mimarisiyle aşağıdaki küresel barındırma ve içerik dağıtım ağı (CDN) altyapısı üzerinde yayınlanmaktadır:',
          ],
          bullets: [
            'Sağlayıcı: Cloudflare, Inc.',
            'Adres: 101 Townsend St., San Francisco, CA 94107, ABD',
            'Telefon: +1 (888) 993-5273',
            'Web: https://www.cloudflare.com',
          ],
        },
        {
          heading: '3. Yayının Niteliği',
          paragraphs: [
            'AtmacaLog, yapay zeka ve teknoloji gelişmelerinin meslekler üzerindeki yapısal etkilerini inceleyen bağımsız bir analiz ve araştırma yayınıdır. Resmi ilan yayınlayan bir süreli haber ajansı, basın kuruluşu, sağlık kuruluşu veya hukuk bürosu değildir.',
            '5651 sayılı İnternet Ortamında Yapılan Yayınların Düzenlenmesi Hakkında Kanun kapsamında sitede yayınlanan özgün analiz içerikleriyle ilgili tüm düzeltme, cevap ve kaldırma bildirimleri mert@atmacalog.com adresi üzerinden kabul edilir.',
          ],
        },
        {
          heading: '4. Marka Bağımsızlığı ve Fikri Mülkiyet',
          paragraphs: [
            'AtmacaLog’da yer alan özgün derlemeler, çeviriler, analiz çerçeveleri ve tasarım unsurları 5846 sayılı Fikir ve Sanat Eserleri Kanunu (FSEK) ve uluslararası telif hukuku kapsamında korunmaktadır.',
            'Sitede birincil kaynak göstermek amacıyla adı geçen veya simgesi kullanılan üçüncü taraf platform ve yayınlar (Reddit, LinkedIn, Medium, GitHub, X, Hacker News, Substack, arXiv, NEJM AI, JAMA, PubMed, Thomson Reuters, EUR-Lex vb.) kendi hak sahiplerinin tescilli markalarıdır. AtmacaLog tamamen bağımsızdır; bu kurum ve platformlarla herhangi bir resmi ortaklık, sponsorluk veya onay ilişkisi bulunmamaktadır.',
          ],
        },
      ],
    },
    privacy: {
      navLabel: 'Gizlilik & KVKK',
      title: 'Gizlilik Politikası ve KVKK Aydınlatma Metni',
      subtitle:
        '6698 sayılı KVKK ve AB Genel Veri Koruma Tüzüğü (GDPR) kapsamında kişisel verilerin işlenmesi ve yerel tarayıcı depolaması hakkında şeffaf bilgilendirme.',
      metaDescription:
        'AtmacaLog gizlilik politikası, KVKK aydınlatma metni, GDPR hakları, Cloudflare teknik kayıtları ve localStorage kullanımı.',
      sections: [
        {
          heading: '1. Veri Sorumlusu',
          paragraphs: [
            '6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) ve Avrupa Birliği Genel Veri Koruma Tüzüğü (“GDPR”) uyarınca kişisel verileriniz bakımından veri sorumlusu Mert Atmaca’dır (İletişim: mert@atmacalog.com).',
          ],
        },
        {
          heading: '2. Veri Minimizasyonu İlkesi: Neleri Toplamıyoruz?',
          paragraphs: [
            'AtmacaLog gizlilik odaklı bir yayındır. Okumak için üyelik zorunlu değildir:',
          ],
          bullets: [
            'Şifre veya ödeme/kart verisi toplanmaz; giriş yalnızca isteğe bağlı olarak Google OAuth veya şifresiz tek kullanımlık e-posta bağlantısı üzerinden yapılır.',
            'Üçüncü taraf reklam ağı (Google AdSense vb.), sosyal medya piksel takipçisi (Meta Pixel vb.) veya davranışsal analitik çerezi kullanılmaz.',
            'Yazı tipleri (Inter ve JetBrains Mono) doğrudan kendi sunucumuzdan (self-hosted) sunulur; Google Fonts veya benzeri dış CDN’lere kullanıcı IP adresi aktarılmaz.',
            'Kişisel veriler hiçbir şekilde satılmaz, kiralanmaz veya pazarlama amacıyla paylaşılmaz.',
          ],
        },
        {
          heading: '3. İşlenen Veriler ve Hukuki Sebepler',
          paragraphs: [
            'Siteyi ziyaret ettiğinizde, isteğe bağlı Google hesabıyla giriş yaptığınızda veya doğrudan bizimle iletişime geçtiğinizde yalnızca aşağıdaki sınırlı veriler işlenir:',
          ],
          bullets: [
            'Altyapı, Güvenlik Kayıtları ve Çerezsiz Analitik (Cloudflare & Cloudflare Web Analytics): Hizmetin sunulması, DDoS saldırılarının önlenmesi ve toplu sayfa görüntülenme ölçümü amacıyla Cloudflare tarafından teknik bağlantı verileri (IP adresi, erişim zamanı, tarayıcı üstbilgisi) ile çerezsiz ve izleme profili oluşturmayan toplu analitik ölçümleri işlenir. Hukuki sebep: KVKK Md. 5/2(f) ve GDPR Md. 6(1)(f) (meşru menfaat — bilgi güvenliği ve erişilebilirlik).',
            'İsteğe Bağlı Okuyucu Hesabı ve Senkronizasyon (Supabase & Google OAuth / E-posta Bağlantısı): Kendi tercihinizle “Google ile Devam Et” veya şifresiz tek kullanımlık e-posta bağlantısı kullandığınızda; temel profil bilgileriniz (ad, e-posta, profil fotoğrafı bağlantısı) ile kaydettiğiniz yazı anahtarları, okuma geçmişiniz, ilgi alanlarınız, sıralama/okunmamış filtresi, dil ve tema seçiminiz Supabase (Postgres RLS ile yalnızca size açık) üzerinde saklanır. Hukuki sebep: KVKK Md. 5/2(c) ve GDPR Md. 6(1)(b) (talep ettiğiniz senkronizasyon hizmetinin ifası).',
            'Doğrudan E-posta İletişimi: mert@atmacalog.com adresine gönderdiğiniz e-postalardaki ad, e-posta adresi ve mesaj içeriği yalnızca talebinizi incelemek, yanıtlamak ve yasal yükümlülükleri yerine getirmek amacıyla işlenir. Hukuki sebep: KVKK Md. 5/2(ç), (e), (f) ve GDPR Md. 6(1)(b), (c), (f).',
          ],
        },
        {
          heading: '4. Tarayıcı Depolaması (localStorage) ve Çerezler',
          paragraphs: [
            'AtmacaLog, misafir modunda tercihlerinizi cihazınızda hatırlamak ve oturum açıldığında anlık yanıt vermek için yalnızca kesinlikle gerekli yerel tarayıcı depolaması (localStorage) kullanır. Giriş yapmadığınız sürece bu kayıtlar yalnızca sizin tarayıcınızda kalır ve sunuculara gönderilmez:',
          ],
          bullets: [
            'atmacalog-theme: Açık/koyu tema tercihiniz',
            'atmacalog-lang: Seçtiğiniz yayın dili (EN / ES / DE / FR / PT / TR)',
            'atmacalog-sidebar: Sol gündem menüsünün açık/kapalı durumu',
            'atmacalog-profession & atmacalog-interests-v1: Seçtiğiniz alan ve alt başlık ilgi alanı filtreleri',
            'atmacalog-saves-v2: Okuma listenizdeki kayıtlı analizler',
            'atmacalog-read-v1: Okundu olarak işaretlenen analiz geçmişi',
            'atmacalog-feed-sort & atmacalog-unread-only: Akış sıralama ve okunmamış filtresi tercihiniz',
            'atmacalog-supabase-auth (yalnızca giriş yapıldığında): Oturum belirteci',
          ],
        },
        {
          heading: '5. Yurt Dışına Veri Aktarımı (KVKK Md. 9 & GDPR Bölüm V)',
          paragraphs: [
            'Sitenin dağıtımı ve güvenliği için Cloudflare, Inc.; isteğe bağlı Google girişi ve tercih senkronizasyonu için Google LLC ve Supabase altyapıları kullanılmaktadır. Bu sağlayıcılar uluslararası veri aktarım standartlarına ve Standart Sözleşme Maddelerine (SCC) tabidir.',
            'İleride üçüncü taraf analitik veya pazarlama çerezleri eklenmesi durumunda bu metin önceden güncellenecek ve açık rızanız (opt-in) alınacaktır.',
          ],
        },
        {
          heading: '6. Saklama Süreleri ve İlgili Kişi Haklarınız',
          paragraphs: [
            'Teknik güvenlik kayıtları Cloudflare’ın standart güvenlik saklama süreleriyle sınırlıdır; e-posta başvuruları talebin sonuçlanması ve olası hukuki zamanaşımı süresi boyunca saklanır. İsteğe bağlı okuyucu hesabı verileriniz hesabınızı silene kadar saklanır; Profilim sayfasından tek tıkla verilerinizi JSON olarak indirebilir veya hesabınızı kalıcı olarak silebilirsiniz.',
            'KVKK Madde 11 kapsamında kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltme, silme/yok etme, aktarılan üçüncü kişileri bilme ve itiraz etme haklarına sahipsiniz. AB/Fransa kullanıcıları GDPR Madde 15–22 kapsamındaki haklarını kullanabilir ve yetkili veri koruma otoritesine (Türkiye’de KVKK, Fransa’da CNIL) başvurabilir. Tüm talepler için: mert@atmacalog.com.',
          ],
        },
      ],
    },
    terms: {
      navLabel: 'Kullanım Koşulları',
      title: 'Kullanım Koşulları ve Sorumluluk Reddi',
      subtitle:
        'AtmacaLog içeriklerinin kullanım şartları, mesleki sorumluluk reddi ve telif/uyar-kaldır politikası.',
      metaDescription:
        'AtmacaLog kullanım koşulları, tıp-hukuk-psikoloji sorumluluk reddi, yapay zeka içerik sınırları ve telif bildirimi.',
      sections: [
        {
          heading: '1. Profesyonel Tavsiye Değildir (Sorumluluk Reddi)',
          paragraphs: [
            'AtmacaLog’da yayınlanan tüm analizler, özetler ve “Somut Aksiyon Planı” bölümleri yalnızca genel bilgilendirme ve sektörel farkındalık amacıyla sunulmaktadır:',
          ],
          bullets: [
            'Tıp ve Sağlık: Hiçbir içerik tıbbi tanı, tedavi, reçete veya hekim tavsiyesi değildir. Klinik veya kişisel sağlık kararları için yetkili bir sağlık profesyoneline başvurulmalıdır.',
            'Hukuk: Hiçbir içerik hukuki mütalaa, avukatlık hizmeti veya avukat-müvekkil ilişkisi oluşturmaz. Somut hukuki durumlar için baroya kayıtlı bir avukata danışılmalıdır.',
            'Psikoloji ve Eğitim: İçerikler psikolojik tanı, terapi veya kriz müdahalesi yerine geçmez.',
            'Yazılım, Tasarım ve Kariyer: Stratejik önerilerin, kod yaklaşımlarının veya araç geçiş değerlendirmelerinin uygulanmasından doğabilecek ticari, teknik veya mesleki sonuçlardan kullanıcı bizzat sorumludur.',
          ],
        },
        {
          heading: '2. Yapay Zeka Destekli İçerik Sınırları',
          paragraphs: [
            'AtmacaLog içerikleri uzmanlaşmış yapay zeka editör akışları kullanılarak hazırlanır ve birincil kaynaklarla desteklenir. Buna rağmen yapay zeka destekli analizler hata, eksiklik, yanlış yorum veya zamanla güncelliğini yitirmiş veriler içerebilir. Kritik kararlar almadan önce her yazının altında bağlantısı verilen birincil kaynakları doğrudan doğrulamanız önerilir.',
          ],
        },
        {
          heading: '3. Fikri Mülkiyet ve Kaynak Kullanımı',
          paragraphs: [
            'Sitedeki özgün 6 dilli metinler (TR / EN / ES / DE / FR / PT), yapılandırılmış analiz modelleri ve arayüz tasarımı AtmacaLog’a aittir. Kısa alıntılar kaynak ve aktif bağlantı (atmacalog.com) belirtilerek paylaşılabilir; içeriklerin izinsiz toplu kopyalanması veya ticari amaçla yeniden yayınlanması yasaktır.',
            'AtmacaLog kamuya açık birincil kaynaklardaki gelişmeleri kendi özgün diliyle sentezler ve kaynağa doğrudan bağlantı verir; ödeme duvarlarını (paywall) aşmaz ve üçüncü taraf makaleleri birebir çoğaltmaz.',
          ],
        },
        {
          heading: '4. Telif Hakkı ve Uyar-Kaldır (5846 FSEK / DMCA)',
          paragraphs: [
            'Sitede yer alan herhangi bir içeriğin telif hakkınızı, marka hakkınızı veya kişilik haklarınızı ihlal ettiğini düşünüyorsanız ilgili sayfa adresini (URL) ve dayanağınızı mert@atmacalog.com adresine iletebilirsiniz. Haklı ve belgeli talepler en kısa sürede (genellikle 48–72 saat içinde) incelenerek ilgili içerik düzeltilir veya yayından kaldırılır.',
          ],
        },
        {
          heading: '5. Dış Bağlantılar ve Uygulanacak Hukuk',
          paragraphs: [
            'AtmacaLog üçüncü taraf web sitelerine yalnızca kaynak doğrulama amacıyla bağlantı verir; bu sitelerin içeriğinden, doğruluğundan veya gizlilik uygulamalarından sorumlu değildir. Platform “olduğu gibi” (as-is) sunulur.',
            'Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir; ancak Avrupa Birliği veya kullanıcının ikamet ettiği ülkedeki emredici tüketici ve veri koruma hükümleri saklıdır.',
          ],
        },
      ],
    },
    'ai-transparency': {
      navLabel: 'AI Şeffaflığı',
      title: 'Yapay Zeka Şeffaflığı ve Editöryal Metodoloji',
      subtitle:
        'AB Yapay Zeka Yasası (EU AI Act) Madde 50 ve şeffaf yayıncılık ilkeleri doğrultusunda AtmacaLog içeriklerinin nasıl üretildiği.',
      metaDescription:
        'AtmacaLog EU AI Act Madde 50 uyumu, AI Editör metodolojisi, 5 aşamalı içerik hattı ve insan editöryal sorumluluğu.',
      sections: [
        {
          heading: '1. Yapay Zeka Kullanımının Açık Beyanı (EU AI Act Md. 50)',
          paragraphs: [
            'AtmacaLog’da yayınlanan analizler yapay zeka destekli üretim ve yerelleştirme süreçleriyle hazırlanır. 2 Ağustos 2026 itibarıyla yürürlüğe giren Avrupa Birliği Yapay Zeka Yasası (Regulation (EU) 2024/1689) Madde 50 şeffaflık yükümlülükleri ve okur güveni gereği, her içerikte “AI Editör” etiketi açıkça gösterilir.',
          ],
        },
        {
          heading: '2. AI Editör Sistemi Gerçek Kişi Değildir',
          paragraphs: [
            'AtmacaLog’da “AI Editör” etiketiyle yayınlanan içerikler gerçek birer doktor, avukat, mühendis veya gazeteci tarafından değil; ilgili meslek alanlarındaki kamuya açık birincil kaynakları izlemek üzere yapılandırılmış tematik yapay zeka araştırma hatları tarafından hazırlanır.',
          ],
        },
        {
          heading: '3. 5 Aşamalı İçerik ve Doğrulama Hattı',
          paragraphs: [
            'Yayınlanan her analiz, tek seferlik ham model çıktısı yerine yapılandırılmış beş aşamadan geçer:',
          ],
          bullets: [
            '1. Keşif (Scout): Resmi dokümanlar, akademik ön baskılar, sektör raporları ve geliştirici/uzman topluluklarındaki birincil sinyaller taranır.',
            '2. Şüpheci Doğrulama (Skeptic): Pazarlama abartıları ve doğrulanmamış iddialar elenir; birincil kanıtlar kontrol edilir.',
            '3. Sentez (Synthesizer): Gelişme “Tetikleyici → Sıradanlaşan → Yeni Değer” nedensellik çerçevesine oturtulur.',
            '4. Editöryal Dil (Humanizer): Boş klişeler temizlenir; somut metrikler, sınırlar ve kör noktalar öne çıkarılır.',
            '5. Yerelleştirme (Localizer): İçerik yalnızca birebir çevrilmez; 6 dildeki (TR / EN / ES / DE / FR / PT) okur bağlamına uygun biçimde yapılandırılır.',
          ],
        },
        {
          heading: '4. İnsan Editöryal Sorumluluğu ve Düzeltme Politikası',
          paragraphs: [
            'Yayın politikası, kaynak seçim ilkeleri, teknik mimari ve yayına alma/düzeltme süreçlerinin genel editöryal sorumluluğu yayın sahibi Mert Atmaca’ya aittir.',
            'Herhangi bir yazıda olgusal hata, eksik kaynak veya yanıltıcı bir ifade tespit ederseniz mert@atmacalog.com adresine bildirebilirsiniz. Doğrulanan düzeltmeler şeffaflık ilkesiyle ilgili yazıda güncellenir.',
          ],
        },
      ],
    },
    contact: {
      navLabel: 'İletişim',
      title: 'İletişim, Düzeltme ve Kaldırma Talepleri',
      subtitle:
        'Hata bildirimi, telif/kaldırma (FSEK & DMCA), KVKK/GDPR veri başvuruları ve genel iletişim için tek yetkili kanal.',
      metaDescription:
        'AtmacaLog iletişim kanalı, içerik düzeltme bildirimi, telif kaldırma ve KVKK/GDPR başvuru rehberi.',
      sections: [
        {
          heading: 'Doğrudan İletişim Kanalı',
          paragraphs: [
            'AtmacaLog gereksiz kişisel veri toplamamak için harici form takipçileri kullanmaz. Tüm bildirimlerinizi doğrudan mert@atmacalog.com adresine iletebilirsiniz.',
          ],
        },
      ],
    },
  },
  en: {
    notice: {
      navLabel: 'Legal Notice',
      title: 'Legal Notice & Imprint',
      subtitle:
        'Publisher identity, hosting provider details, and intellectual property disclosures for AtmacaLog (atmacalog.com).',
      metaDescription:
        'AtmacaLog legal notice, publisher imprint, Cloudflare hosting details, and trademark independence statement.',
      sections: [
        {
          heading: '1. Publisher & Editorial Responsibility',
          paragraphs: [
            'AtmacaLog (https://atmacalog.com) is an independent, individually operated 6-language (EN / ES / DE / FR / PT / TR) technology and professional-shift analysis publication.',
          ],
          bullets: [
            'Publisher & Editor Responsible: Mert Atmaca (Individual independent publisher — Türkiye)',
            'Legal & General Contact Email: mert@atmacalog.com',
            'Website: https://atmacalog.com',
          ],
        },
        {
          heading: '2. Hosting Provider',
          paragraphs: [
            'AtmacaLog is delivered as a static web application via the following global hosting and content delivery infrastructure:',
          ],
          bullets: [
            'Provider: Cloudflare, Inc.',
            'Address: 101 Townsend St., San Francisco, CA 94107, USA',
            'Phone: +1 (888) 993-5273',
            'Website: https://www.cloudflare.com',
          ],
        },
        {
          heading: '3. Nature of the Publication',
          paragraphs: [
            'AtmacaLog publishes independent research syntheses examining how AI reshapes professions. It is not a licensed news wire, medical provider, law firm, or regulated advisory institution.',
            'Any correction, right-of-reply, copyright, or takedown notice regarding published content may be sent directly to mert@atmacalog.com.',
          ],
        },
        {
          heading: '4. Trademark Independence & Intellectual Property',
          paragraphs: [
            'Original syntheses, translations, structured frameworks, and interface design published on AtmacaLog are protected under Turkish Law No. 5846 (FSEK) and international copyright law.',
            'Third-party platform names and icons referenced as primary research sources (including Reddit, LinkedIn, Medium, GitHub, X, Hacker News, Substack, arXiv, NEJM AI, JAMA, PubMed, Thomson Reuters, and EUR-Lex) remain the trademarks of their respective owners. AtmacaLog is strictly independent and is neither affiliated with nor endorsed by any listed platform.',
          ],
        },
      ],
    },
    privacy: {
      navLabel: 'Privacy Policy',
      title: 'Privacy Policy & Data Protection (GDPR / KVKK)',
      subtitle:
        'How AtmacaLog handles technical logs, local browser storage, and your rights under EU GDPR and Turkish KVKK (Law No. 6698).',
      metaDescription:
        'AtmacaLog privacy policy covering GDPR, Turkish KVKK, zero third-party tracking, self-hosted fonts, Cloudflare logs, and localStorage.',
      sections: [
        {
          heading: '1. Data Controller',
          paragraphs: [
            'The data controller responsible for personal data processed through atmacalog.com under the EU General Data Protection Regulation (GDPR) and Turkish Law No. 6698 on the Protection of Personal Data (KVKK) is Mert Atmaca (contact: mert@atmacalog.com).',
          ],
        },
        {
          heading: '2. Privacy by Design: What We Do Not Collect',
          paragraphs: [
            'AtmacaLog is engineered as a privacy-minimal publication. No account is required to read:',
          ],
          bullets: [
            'We never collect passwords or payment details; sign-in is strictly optional via Google OAuth or a passwordless one-time email link.',
            'We do not load third-party ad networks, social tracking pixels, or cross-site behavioral analytics cookies.',
            'Web fonts (Inter and JetBrains Mono) are self-hosted directly from our own bundle — no visitor IP addresses are transmitted to Google Fonts.',
            'We do not sell or share personal data with third parties for advertising or brokerage purposes (including under CCPA/CPRA definitions).',
          ],
        },
        {
          heading: '3. Data Processed & Legal Bases',
          paragraphs: [
            'Only minimal technical, optional account-sync, or voluntary communication data is processed:',
          ],
          bullets: [
            'Infrastructure, Security Logs & Cookie-Free Analytics (Cloudflare & Cloudflare Web Analytics): To deliver pages reliably, prevent DDoS or abuse, and measure aggregate traffic without cookies or cross-site tracking, our provider Cloudflare processes standard technical connection data (IP address, timestamp, requested URL, user agent) and privacy-first aggregate pageview metrics. Legal basis: legitimate interest in network security and service availability (GDPR Art. 6(1)(f); KVKK Art. 5/2(f)).',
            'Optional Reader Account & Sync (Supabase & Google OAuth / Email Link): Only if you voluntarily sign in with Google or a passwordless one-time email link, we store your basic profile (name, email, avatar URL) along with your saved article keys, read history, content interests, feed sort/unread filter, language, and theme in Supabase (protected by Postgres Row Level Security so only you can access your row). Legal basis: performance of the sync service you requested (GDPR Art. 6(1)(b); KVKK Art. 5/2(c)).',
            'Direct Email Inquiries: If you email mert@atmacalog.com, we process your email address and message strictly to respond to your inquiry or comply with legal obligations (GDPR Art. 6(1)(b), (c), (f); KVKK Art. 5/2(ç), (e), (f)).',
          ],
        },
        {
          heading: '4. Strictly Functional Local Storage (localStorage)',
          paragraphs: [
            'To remember your reading preferences in guest mode and provide instant UI updates when signed in, AtmacaLog stores strictly functional settings in browser localStorage. Unless you opt in to sign-in sync, these keys stay exclusively on your device:',
          ],
          bullets: [
            'atmacalog-theme: Light/dark appearance preference',
            'atmacalog-lang: Preferred edition language (EN / ES / DE / FR / PT / TR)',
            'atmacalog-sidebar: Left sidebar collapsed/open state',
            'atmacalog-profession & atmacalog-interests-v1: Selected topic and subtopic interest filters',
            'atmacalog-saves-v2: Your saved reading bookmarks',
            'atmacalog-read-v1: Articles marked as read',
            'atmacalog-feed-sort & atmacalog-unread-only: Feed sorting and unread-only toggle preference',
            'atmacalog-supabase-auth (only when signed in): Session token',
          ],
        },
        {
          heading: '5. International Transfers & Future Changes',
          paragraphs: [
            'Page delivery uses Cloudflare, Inc., and optional Google sign-in and cross-device preference sync use Google LLC and Supabase infrastructure. Each provider relies on Standard Contractual Clauses (SCCs) and recognized international transfer safeguards.',
            'If third-party analytics or marketing cookies are ever introduced in a future release, this policy will be updated in advance and prior opt-in consent will be collected wherever legally required.',
          ],
        },
        {
          heading: '6. Retention & Your Rights',
          paragraphs: [
            'Technical security logs follow Cloudflare’s standard operational security retention window. Emails are kept as long as needed to resolve your request and meet statutory limitation periods. Optional account preferences are retained until you delete your account; from your Profile page you can export your data as JSON or permanently delete your account in one click.',
            'Under GDPR (Articles 15–22) and KVKK (Article 11), you have the right to request access, rectification, erasure, portability, restriction, or objection regarding your personal data, and to lodge a complaint with your supervisory authority (such as the Turkish KVKK Board or an EU authority like France’s CNIL). Contact mert@atmacalog.com to exercise any right.',
          ],
        },
      ],
    },
    terms: {
      navLabel: 'Terms & Disclaimer',
      title: 'Terms of Use & Professional Disclaimer',
      subtitle:
        'Conditions governing access to AtmacaLog, non-advice disclaimers for regulated professions, and copyright takedown procedures.',
      metaDescription:
        'AtmacaLog terms of use, medical/legal/psychological disclaimer, AI content limitations, and DMCA copyright notice.',
      sections: [
        {
          heading: '1. Not Professional Advice (Disclaimer)',
          paragraphs: [
            'All briefs, analyses, and “Action Plan” sections on AtmacaLog are provided strictly for general informational and educational purposes:',
          ],
          bullets: [
            'Medicine & Healthcare: Content is not medical advice, diagnosis, or clinical treatment guidance. Always consult a qualified physician or healthcare professional.',
            'Law & Regulation: Content is not legal advice and does not create an attorney-client relationship. Consult a licensed attorney in your jurisdiction for specific legal matters.',
            'Psychology & Education: Content does not substitute for licensed psychological care, diagnosis, or therapy.',
            'Software, Design & Career: Decisions taken based on technical benchmarks, workflow frameworks, or career strategies remain solely your responsibility.',
          ],
        },
        {
          heading: '2. Limitations of AI-Assisted Analysis',
          paragraphs: [
            'AtmacaLog uses AI-assisted research and synthesis pipelines grounded in cited primary sources. Despite verification steps, AI-generated or AI-assisted analyses may contain errors, omissions, or outdated figures. Always verify critical facts against the original primary sources linked on each post.',
          ],
        },
        {
          heading: '3. Intellectual Property & Fair Attribution',
          paragraphs: [
            'Original editorial syntheses, trilingual adaptations, and site design belong to AtmacaLog. Short quotations are permitted with clear attribution and a link to atmacalog.com; automated scraping or commercial republication without permission is prohibited.',
            'AtmacaLog summarizes publicly accessible developments in original prose with direct links to primary sources, does not bypass paywalls, and does not reproduce third-party articles verbatim.',
          ],
        },
        {
          heading: '4. Copyright & Notice-and-Takedown (DMCA / FSEK / EU DSM)',
          paragraphs: [
            'If you believe any content on AtmacaLog infringes your copyright, trademark, or personal rights, please email mert@atmacalog.com with the exact URL and supporting details. Valid notices are promptly reviewed and corrected or removed (typically within 48–72 hours).',
          ],
        },
        {
          heading: '5. External Links, Availability & Governing Law',
          paragraphs: [
            'External links are provided solely for source verification; AtmacaLog is not responsible for third-party sites or their policies. The platform is provided on an “as-is” basis without warranties of any kind.',
            'These Terms are governed by the laws of the Republic of Türkiye, without prejudice to mandatory consumer or data-protection rules applicable in the European Union or your country of residence.',
          ],
        },
      ],
    },
    'ai-transparency': {
      navLabel: 'AI Transparency',
      title: 'AI Transparency & Editorial Methodology',
      subtitle:
        'How AtmacaLog produces AI-assisted analyses in alignment with Article 50 of the EU AI Act (in force since August 2, 2026).',
      metaDescription:
        'AtmacaLog EU AI Act Article 50 disclosure, 5-stage AI editorial pipeline, specialist AI editor desks, and human accountability.',
      sections: [
        {
          heading: '1. Clear Disclosure of AI-Generated Content (EU AI Act Art. 50)',
          paragraphs: [
            'Analyses published on AtmacaLog are produced using AI-assisted research, synthesis, and localization workflows. In accordance with Article 50 of the European Union Artificial Intelligence Act (Regulation (EU) 2024/1689), applicable since August 2, 2026, every article is clearly labeled with an “AI Editor” badge.',
          ],
        },
        {
          heading: '2. AI Editors Are Automated Editorial Desks, Not Human Personas',
          paragraphs: [
            'Content labeled “AI Editor” on AtmacaLog is produced by domain-specialized AI research pipelines — not real physicians, attorneys, engineers, or human journalists. Each pipeline tracks publicly accessible primary sources within its profession category.',
          ],
        },
        {
          heading: '3. Five-Stage Editorial Verification Pipeline',
          paragraphs: [
            'Rather than publishing raw single-prompt output, AtmacaLog structures content through five distinct stages:',
          ],
          bullets: [
            '1. Scout: Collects primary signals from official releases, preprints, industry reports, and technical communities.',
            '2. Skeptic: Filters marketing hype and recycled claims while checking for primary evidence.',
            '3. Synthesizer: Structures verified developments into a Trigger → Commoditized → New Value causal model.',
            '4. Humanizer: Strips generic AI clichés and foregrounds concrete metrics and blind spots.',
            '5. Localizer: Adapts the analysis culturally (not literally) across 6 languages (EN / ES / DE / FR / PT / TR).',
          ],
        },
        {
          heading: '4. Human Editorial Oversight & Corrections',
          paragraphs: [
            'Overall editorial direction, source standards, technical publishing controls, and correction responsibility are held by publisher Mert Atmaca.',
            'If you identify a factual error, misinterpretation, or outdated link, contact mert@atmacalog.com. Confirmed corrections are updated directly on the affected publication.',
          ],
        },
      ],
    },
    contact: {
      navLabel: 'Contact',
      title: 'Contact, Corrections & Takedown Requests',
      subtitle:
        'Single verified contact channel for factual corrections, copyright notices (DMCA/FSEK), GDPR/KVKK requests, and general inquiries.',
      metaDescription:
        'Contact AtmacaLog for article corrections, copyright takedown requests, GDPR/KVKK privacy requests, or general inquiries.',
      sections: [
        {
          heading: 'Direct Contact Channel',
          paragraphs: [
            'To avoid collecting unnecessary personal form data, AtmacaLog handles all inquiries directly via email at mert@atmacalog.com.',
          ],
        },
      ],
    },
  },
  fr: {
    notice: {
      navLabel: 'Mentions légales',
      title: 'Mentions légales',
      subtitle:
        'Informations légales obligatoires conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN).',
      metaDescription:
        'Mentions légales d’AtmacaLog (atmacalog.com) : éditeur, directeur de la publication, hébergeur Cloudflare et propriété intellectuelle.',
      sections: [
        {
          heading: '1. Éditeur du site et Directeur de la publication',
          paragraphs: [
            'Le site AtmacaLog (https://atmacalog.com) est une publication indépendante en 6 langues (EN / ES / DE / FR / PT / TR) éditée à titre individuel et non professionnel.',
          ],
          bullets: [
            'Éditeur et Directeur de la publication : Mert Atmaca (Particulier — éditeur indépendant, Türkiye)',
            'Adresse e-mail de contact : mert@atmacalog.com',
            'Site web : https://atmacalog.com',
          ],
        },
        {
          heading: '2. Hébergeur',
          paragraphs: [
            'Conformément à l’article 6-III de la LCEN, les informations relatives à l’hébergeur du site sont les suivantes (les coordonnées complètes de l’éditeur particulier étant conservées par l’hébergeur en application de l’article 6-III-2 de la LCEN) :',
          ],
          bullets: [
            'Hébergeur : Cloudflare, Inc.',
            'Adresse : 101 Townsend St., San Francisco, CA 94107, États-Unis',
            'Téléphone : +1 (888) 993-5273',
            'Site web : https://www.cloudflare.com',
          ],
        },
        {
          heading: '3. Nature de la publication',
          paragraphs: [
            'AtmacaLog est une plateforme indépendante de veille et d’analyse consacrée aux mutations des métiers liées à l’intelligence artificielle. Elle ne constitue ni un service de presse en ligne agréé, ni un établissement médical, ni un cabinet d’avocats.',
            'Toute demande de droit de réponse, de rectification ou de retrait de contenu peut être adressée à mert@atmacalog.com.',
          ],
        },
        {
          heading: '4. Propriété intellectuelle et indépendance des marques',
          paragraphs: [
            'Les synthèses originales, adaptations linguistiques et éléments graphiques d’AtmacaLog sont protégés par le droit d’auteur international et la loi turque n° 5846 (FSEK).',
            'Les noms et icônes de plateformes tierces mentionnés en tant que sources primaires (Reddit, LinkedIn, Medium, GitHub, X, Hacker News, Substack, arXiv, NEJM AI, JAMA, PubMed, Thomson Reuters, EUR-Lex, etc.) appartiennent à leurs titulaires respectifs. AtmacaLog est totalement indépendant et n’entretient aucun partenariat officiel ni lien d’affiliation avec ces entités.',
          ],
        },
      ],
    },
    privacy: {
      navLabel: 'Confidentialité',
      title: 'Politique de confidentialité & Cookies (RGPD / KVKK)',
      subtitle:
        'Information transparente sur les journaux techniques, le stockage local (localStorage) et vos droits au titre du RGPD et de la loi turque KVKK.',
      metaDescription:
        'Politique de confidentialité d’AtmacaLog : conformité RGPD et CNIL, polices auto-hébergées, Cloudflare, localStorage sans suivi publicitaire.',
      sections: [
        {
          heading: '1. Responsable du traitement',
          paragraphs: [
            'Le responsable du traitement des données personnelles collectées via atmacalog.com, au sens du Règlement Général sur la Protection des Données (RGPD — Règlement (UE) 2016/679) et de la loi turque n° 6698 (KVKK), est Mert Atmaca (contact : mert@atmacalog.com).',
          ],
        },
        {
          heading: '2. Minimisation des données : ce que nous ne collectons pas',
          paragraphs: [
            'AtmacaLog est conçu pour limiter au strict minimum le traitement des données. Aucun compte n’est requis pour lire le site :',
          ],
          bullets: [
            'Aucun mot de passe ni donnée de paiement n’est collecté ; la connexion est strictement facultative via Google OAuth ou un lien e-mail à usage unique.',
            'Aucun cookie publicitaire, aucun pixel social et aucun outil d’analyse comportementale tiers.',
            'Les polices de caractères (Inter et JetBrains Mono) sont auto-hébergées directement sur le site : aucune adresse IP n’est transmise à Google Fonts.',
            'Aucune donnée personnelle n’est vendue ni cédée à des tiers.',
          ],
        },
        {
          heading: '3. Données traitées et bases légales',
          paragraphs: [
            'Seules les données nécessaires à la sécurité du site, à la synchronisation facultative de votre compte ou à vos échanges directs sont traitées :',
          ],
          bullets: [
            'Journaux de sécurité et d’infrastructure (Cloudflare) : afin d’assurer la disponibilité du site et la protection contre les attaques (DDoS), notre hébergeur Cloudflare peut traiter temporairement des données de connexion (adresse IP, horodatage, URL demandée, navigateur). Base légale : intérêt légitime lié à la sécurité informatique (RGPD art. 6.1.f ; KVKK art. 5/2-f).',
            'Compte lecteur facultatif et synchronisation (Supabase & Google OAuth) : uniquement si vous choisissez de vous connecter avec Google, nous enregistrons votre profil Google de base (nom, e-mail, URL de photo) ainsi que vos articles enregistrés, filtre métier, langue et thème sur Supabase (protégé par Postgres Row Level Security). Base légale : exécution du service de synchronisation demandé (RGPD art. 6.1.b ; KVKK art. 5/2-c).',
            'Échanges directs par e-mail : lorsque vous écrivez à mert@atmacalog.com, votre adresse e-mail et votre message sont traités uniquement pour répondre à votre demande ou respecter nos obligations légales (RGPD art. 6.1.b, c, f).',
          ],
        },
        {
          heading: '4. Stockage local strictement fonctionnel (localStorage) & CNIL',
          paragraphs: [
            'Conformément aux lignes directrices de la CNIL, AtmacaLog n’utilise que des clés de stockage local (localStorage) strictement nécessaires au fonctionnement de vos préférences et de votre session éventuelle. Sans connexion Google, ces données restent uniquement dans votre navigateur :',
          ],
          bullets: [
            'atmacalog-theme : choix du thème clair/sombre',
            'atmacalog-lang : langue d’édition choisie (EN / ES / DE / FR / PT / TR)',
            'atmacalog-sidebar : état ouvert/replié de la barre latérale',
            'atmacalog-profession : filtre métier sélectionné',
            'atmacalog-saves-v2 : vos articles enregistrés',
            'atmacalog-supabase-auth (uniquement si connecté) : jeton de session Google OAuth',
          ],
        },
        {
          heading: '5. Transferts hors UE et évolutions futures',
          paragraphs: [
            'La diffusion s’appuie sur Cloudflare, Inc. et la connexion facultative Google / synchronisation sur Google LLC et Supabase. Ces prestataires s’appuient sur des Clauses Contractuelles Types (CCT) et des garanties conformes au RGPD.',
            'Si des outils de mesure d’audience ou des cookies non essentiels sont ajoutés ultérieurement, cette politique sera mise à jour au préalable et un bandeau de consentement conforme (CNIL / RGPD) sera déployé.',
          ],
        },
        {
          heading: '6. Conservation et exercice de vos droits',
          paragraphs: [
            'Les journaux techniques suivent la durée standard de sécurité de Cloudflare ; les e-mails sont conservés le temps du traitement et des délais légaux. Les données d’un compte lecteur facultatif sont conservées jusqu’à suppression : depuis la page Mon profil, vous pouvez exporter vos données au format JSON ou supprimer définitivement votre compte en un clic.',
            'Conformément au RGPD (articles 15 à 22), vous disposez des droits d’accès, de rectification, d’effacement, de portabilité, de limitation et d’opposition en écrivant à mert@atmacalog.com. Vous pouvez également saisir la CNIL (www.cnil.fr) ou toute autorité européenne compétente.',
          ],
        },
      ],
    },
    terms: {
      navLabel: 'CGU',
      title: 'Conditions générales d’utilisation (CGU) & Clause de non-responsabilité',
      subtitle:
        'Règles d’utilisation d’AtmacaLog, avertissements pour les professions réglementées (médecine, droit, psychologie) et procédure de retrait.',
      metaDescription:
        'CGU d’AtmacaLog, clause de non-responsabilité médicale et juridique, limites des contenus IA et procédure de signalement LCEN.',
      sections: [
        {
          heading: '1. Absence de conseil professionnel (Clause de non-responsabilité)',
          paragraphs: [
            'Les analyses, synthèses et « Plans d’Action » publiés sur AtmacaLog ont une vocation exclusivement informative et documentaire :',
          ],
          bullets: [
            'Médecine et santé : aucun contenu ne constitue un avis médical, un diagnostic ou une recommandation thérapeutique. Consultez toujours un médecin qualifié.',
            'Droit : aucun contenu ne constitue une consultation juridique ni n’établit de relation avocat-client. Consultez un avocat inscrit au barreau pour toute situation particulière.',
            'Psychologie et éducation : les contenus ne remplacent en aucun cas un suivi psychologique ou clinique professionnel.',
            'Logiciel, design et carrière : l’utilisateur demeure seul responsable des décisions techniques, commerciales ou professionnelles prises sur la base des analyses publiées.',
          ],
        },
        {
          heading: '2. Limites des analyses assistées par IA',
          paragraphs: [
            'Bien que les contenus d’AtmacaLog soient structurés à partir de sources primaires vérifiables, les synthèses assistées par intelligence artificielle peuvent comporter des imprécisions, des omissions ou des données devenues obsolètes. Vérifiez systématiquement les sources primaires citées avant toute décision critique.',
          ],
        },
        {
          heading: '3. Propriété intellectuelle et citations',
          paragraphs: [
            'Les textes originaux, adaptations multilingues et éléments d’interface appartiennent à AtmacaLog. De courtes citations sont autorisées sous réserve d’indiquer clairement la source et un lien vers atmacalog.com. Toute reproduction massive ou exploitation commerciale sans autorisation préalable est interdite.',
            'AtmacaLog synthétise l’actualité issue de sources publiquement accessibles en prose originale avec lien direct vers la source primaire, sans contournement de paywall ni copie intégrale d’articles tiers.',
          ],
        },
        {
          heading: '4. Signalement et retrait (LCEN art. 6-I-5 / Directive DSM / DMCA)',
          paragraphs: [
            'Si vous estimez qu’un contenu porte atteinte à vos droits d’auteur, à une marque ou à vos droits de la personnalité, veuillez notifier mert@atmacalog.com en précisant l’URL exacte et les motifs juridiques. Les demandes fondées sont traitées rapidement (généralement sous 48 à 72 heures) par rectification ou retrait.',
          ],
        },
        {
          heading: '5. Liens externes et droit applicable',
          paragraphs: [
            'Les liens externes sont fournis uniquement à des fins de vérification documentaire ; AtmacaLog décline toute responsabilité quant aux contenus ou politiques des sites tiers. Le site est fourni « en l’état ».',
            'Les présentes CGU sont régies par le droit turc, sans préjudice des dispositions impératives protectrices des utilisateurs et des données personnelles applicables en France et dans l’Union européenne.',
          ],
        },
      ],
    },
    'ai-transparency': {
      navLabel: 'Transparence IA',
      title: 'Transparence IA & Méthodologie éditoriale',
      subtitle:
        'Comment AtmacaLog élabore ses analyses assistées par IA, en conformité avec l’article 50 du Règlement européen sur l’IA (AI Act, applicable depuis le 2 août 2026).',
      metaDescription:
        'Transparence IA d’AtmacaLog selon l’article 50 de l’EU AI Act, processus éditorial en 5 étapes et responsabilité humaine.',
      sections: [
        {
          heading: '1. Mention explicite des contenus générés avec l’IA (AI Act art. 50)',
          paragraphs: [
            'Les analyses publiées sur AtmacaLog sont produites via des workflows de recherche, de synthèse et d’adaptation linguistique assistés par intelligence artificielle. Conformément à l’article 50 du Règlement (UE) 2024/1689 (AI Act), applicable depuis le 2 août 2026, chaque publication affiche clairement la mention « Éditeur IA ».',
          ],
        },
        {
          heading: '2. Les Éditeurs IA sont des systèmes thématiques, pas des personnes réelles',
          paragraphs: [
            'Les publications portant la mention « Éditeur IA » sur AtmacaLog sont produites par des pipelines éditoriaux spécialisés par domaine, et non par de véritables médecins, avocats, ingénieurs ou journalistes humains.',
          ],
        },
        {
          heading: '3. Chaîne éditoriale en 5 étapes',
          paragraphs: [
            'Chaque publication suit une chaîne structurée en cinq étapes plutôt qu’une génération brute en une seule passe :',
          ],
          bullets: [
            '1. Veille (Scout) : repérage de signaux primaires dans les publications officielles, prépublications scientifiques, rapports sectoriels et communautés techniques.',
            '2. Vérification critique (Skeptic) : filtrage des effets d’annonce marketing et vérification des éléments factuels primaires.',
            '3. Synthèse (Synthesizer) : structuration causale (Déclencheur → Banalisé → Nouvelle valeur).',
            '4. Relecture éditoriale (Humanizer) : suppression des clichés IA génériques et mise en avant des chiffres concrets et angles morts.',
            '5. Adaptation linguistique (Localizer) : adaptation culturelle (non littérale) pour les 6 éditions (EN / ES / DE / FR / PT / TR).',
          ],
        },
        {
          heading: '4. Responsabilité éditoriale humaine et rectifications',
          paragraphs: [
            'La ligne éditoriale, les critères de sources, le contrôle technique de publication et le traitement des rectifications relèvent de la responsabilité de l’éditeur Mert Atmaca.',
            'En cas d’erreur factuelle ou de donnée obsolète, signalez-le à mert@atmacalog.com : toute correction vérifiée est appliquée directement sur l’article concerné.',
          ],
        },
      ],
    },
    contact: {
      navLabel: 'Contact',
      title: 'Contact, Corrections & Signalements',
      subtitle:
        'Canal unique et vérifié pour les demandes de correction, de retrait (LCEN / droit d’auteur), d’exercice des droits RGPD/KVKK ou toute question générale.',
      metaDescription:
        'Contacter AtmacaLog : signalement d’erreur, demande de retrait LCEN/DMCA, droits RGPD/KVKK et contact éditorial.',
      sections: [
        {
          heading: 'Canal de contact direct',
          paragraphs: [
            'Afin de ne pas collecter de données de formulaire superflues, toutes les demandes sont traitées directement par e-mail à l’adresse mert@atmacalog.com.',
          ],
        },
      ],
    },
  },
  ...LEGAL_CONTENT_EXTRA,
};

export function isLegalPageKey(value: string | undefined): value is LegalPageKey {
  return (LEGAL_PAGE_KEYS as readonly string[]).includes(value ?? '');
}
