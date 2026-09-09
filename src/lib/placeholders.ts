/**
 * Sanity'de henüz `service` veya `blogPost` kaydı girilmemişse ana sayfa ve
 * hub sayfaları boş görünmesin diye kullanılan statik yedek içerik.
 * Gerçek Sanity kaydı girildiği an bu placeholder'lar otomatik olarak devre dışı kalır
 * (bkz. `src/app/(site)/page.tsx`, `/hizmetler`, `/blog` ve ilgili `[slug]` sayfaları).
 */

export interface PlaceholderService {
  slug: string;
  title: string;
  excerpt: string;
  intro: string;
  listItems: string[];
  outro: string;
}

export interface PlaceholderBlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  category: string;
  paragraphs: string[];
}

export const placeholderServices: PlaceholderService[] = [
  {
    slug: "dugun-organizasyonu",
    title: "Düğün Organizasyonu",
    excerpt: "Mekan seçiminden konseptine uçtan uca planlama.",
    intro:
      "Düğününüzün her aşamasını, hayalinizdeki günü gerçeğe dönüştürmek için titizlikle planlıyoruz. Mekan seçiminden dekor konseptine, davetli akışından son detaylara kadar süreci sizin adınıza yönetiyoruz.",
    listItems: [
      "Mekan seçimi ve koordinasyonu",
      "Dekor ve çiçek konsepti",
      "Catering ve masa düzeni yönlendirmesi",
      "Davetli akışı ve gün planı yönetimi",
    ],
    outro: "Düğününüzü birlikte planlamak için bizimle iletişime geçin.",
  },
  {
    slug: "nisan-soz-merasimi",
    title: "Nişan & Söz Merasimi",
    excerpt: "Samimi ve zarif bir söz ve nişan deneyimi.",
    intro:
      "Söz ve nişan törenleri, iki ailenin bir araya geldiği özel anlardır. Mekanına ve davet sayısına uygun, samimi ve zarif bir kurgu hazırlıyoruz.",
    listItems: [
      "Mekan ve dekor önerileri",
      "Davetiye ve organizasyon takvimi",
      "Catering ve ikram yönlendirmesi",
      "Gün akışı ve koordinasyon",
    ],
    outro: "Nişan törenizi planlamak için bizimle iletişime geçin.",
  },
  {
    slug: "nikah-organizasyonu",
    title: "Nikah Organizasyonu",
    excerpt: "Kokteylden dekora, nikah töreninin tüm detayları.",
    intro:
      "Nikah töreni, günün en özel anlarından biridir. Kokteyl alanından dekor düzenine, tören akışından misafir ağırlamaya kadar tüm detayları planlıyoruz.",
    listItems: [
      "Nikah masası ve dekor düzeni",
      "Kokteyl alanı kurulumu",
      "Tören akışı ve koordinasyon",
      "Misafir ağırlama yönlendirmesi",
    ],
    outro: "Nikah töreninizi planlamak için bizimle iletişime geçin.",
  },
  {
    slug: "mecidiye-kasri-dugun-organizasyonu",
    title: "Mecidiye Kasrı Düğün Organizasyonu",
    excerpt: "Boğaz manzaralı tarihi kasırda düğün kurgusu.",
    intro:
      "Mecidiye Kasrı, Boğaz manzarasına açılan tarihi bahçesiyle düğün töreni için özel bir atmosfer sunar. Mekanın dokusuna uygun bir kurgu hazırlıyor, davetin her aşamasını sizin adınıza yönetiyoruz.",
    listItems: [
      "Mekan koordinasyonu ve izin süreçleri",
      "Dekor ve çiçek düzenlemesi",
      "Catering ve masa düzeni yönlendirmesi",
      "Davetli akışı ve gün planı yönetimi",
    ],
    outro: "Mecidiye Kasrı'nda düğününüzü planlamak için bizimle iletişime geçin.",
  },
  {
    slug: "kucuksu-kasri-dugun-organizasyonu",
    title: "Küçüksu Kasrı Düğün Organizasyonu",
    excerpt: "Bahçe ve saray dokusunda zarif bir davet.",
    intro:
      "Küçüksu Kasrı'nın bahçe ve saray dokusu, zarif ve samimi bir düğün deneyimi arayan çiftler için idealdir. Mekanın tarihi karakterini koruyan bir konseptle, davetinizi baştan sona planlıyoruz.",
    listItems: [
      "Mekan koordinasyonu ve izin süreçleri",
      "Dekor ve çiçek düzenlemesi",
      "Catering ve masa düzeni yönlendirmesi",
      "Davetli akışı ve gün planı yönetimi",
    ],
    outro: "Küçüksu Kasrı'nda düğününüzü planlamak için bizimle iletişime geçin.",
  },
  {
    slug: "maslak-kasri-dugun-organizasyonu",
    title: "Maslak Kasrı Düğün Organizasyonu",
    excerpt: "Ormanla çevrili tarihi kasırda özel kurgu.",
    intro:
      "Ormanla çevrili Maslak Kasrı, şehrin gürültüsünden uzak, doğayla iç içe bir düğün arayanlar için özel bir seçenektir. Mekanın sakin dokusuna uygun bir kurguyla organizasyonunuzu hazırlıyoruz.",
    listItems: [
      "Mekan koordinasyonu ve izin süreçleri",
      "Dekor ve çiçek düzenlemesi",
      "Catering ve masa düzeni yönlendirmesi",
      "Davetli akışı ve gün planı yönetimi",
    ],
    outro: "Maslak Kasrı'nda düğününüzü planlamak için bizimle iletişime geçin.",
  },
  {
    slug: "ihlamur-kasri-dugun-organizasyonu",
    title: "Ihlamur Kasrı Düğün Organizasyonu",
    excerpt: "Tarihi bahçede ışıltılı bir düğün deneyimi.",
    intro:
      "Ihlamur Kasrı'nın tarihi bahçesi, şehrin merkezinde doğayla iç içe bir düğün deneyimi sunar. Mekanın atmosferine uygun bir kurguyla organizasyonunuzu hazırlıyoruz.",
    listItems: [
      "Mekan koordinasyonu ve izin süreçleri",
      "Dekor ve çiçek düzenlemesi",
      "Catering ve masa düzeni yönlendirmesi",
      "Davetli akışı ve gün planı yönetimi",
    ],
    outro: "Ihlamur Kasrı'nda düğününüzü planlamak için bizimle iletişime geçin.",
  },
  {
    slug: "mezuniyet-organizasyonu",
    title: "Mezuniyet Organizasyonu",
    excerpt: "Okul ve kurum mezuniyet davetleri.",
    intro:
      "Mezuniyet, yıllarca süren bir emeğin karşılığını kutlama anıdır. Okul ve kurumlar için, öğrenci sayısına ve mekana uygun bir mezuniyet töreni kurguluyoruz.",
    listItems: [
      "Mekan ve sahne düzeni",
      "Davetiye ve organizasyon takvimi",
      "Catering ve ikram yönlendirmesi",
      "Tören akışı ve koordinasyon",
    ],
    outro: "Mezuniyet törenizi planlamak için bizimle iletişime geçin.",
  },
];

export const placeholderBlogPosts: PlaceholderBlogPost[] = [
  {
    slug: "bahar-kasri-dugun-ve-nikah-organizasyonu",
    title: "Bahar Kasrı Düğün ve Nikah Organizasyonu",
    excerpt: "Bahar aylarında kasır bahçelerinde davet kurgusu için öneriler.",
    publishedAt: "2026-08-12",
    category: "Düğün Rehberi",
    paragraphs: [
      "Bahar ayları, Boğaziçi'nin tarihi kasır bahçelerinde düğün yapmak isteyen çiftler için en çok tercih edilen dönemdir. Çiçek açan bahçeler ve ılıman hava, dış mekan törenleri için uygun bir zemin oluşturur.",
      "Bahar döneminde kasır bahçesinde bir düğün planlarken, mevsimin doğal renk paletine uygun bir dekor konsepti tercih etmek mekanın atmosferini güçlendirir. Açık renkli çiçek düzenlemeleri ve doğal malzemeler bu dönemde öne çıkar.",
      "Dış mekan törenlerinde hava koşullarına karşı bir B planı bulundurmak, davetin sorunsuz ilerlemesi için önemlidir. Azra Organizasyon olarak her kasır için mekana özel bir gün planı hazırlıyoruz.",
    ],
  },
  {
    slug: "nisan-davetinde-dogru-dekor-secimi",
    title: "Nişan Davetinde Doğru Dekor Seçimi",
    excerpt: "Mekana ve konseptine uygun dekor tercihleri.",
    publishedAt: "2026-08-03",
    category: "Dekor",
    paragraphs: [
      "Nişan davetinde dekor, mekanın karakteriyle uyumlu olduğunda en iyi sonucu verir. Tarihi bir kasırda yapılacak bir nişanda, mekanın mimarisini ön plana çıkaran sade bir dekor tercih edilebilir.",
      "Renk paleti seçilirken davetin saatine ve mevsimine dikkat etmek gerekir. Gündüz davetlerinde açık ve doğal tonlar, akşam davetlerinde ise daha sıcak ve derin tonlar tercih edilir.",
      "Masa düzeni, çiçek kompozisyonu ve aydınlatma bir bütün olarak planlandığında, dekor mekanın bir parçası gibi görünür. Azra Organizasyon olarak her nişan için mekana özel bir dekor konsepti hazırlıyoruz.",
    ],
  },
  {
    slug: "sandalye-seciminde-dikkat-edilmesi-gerekenler",
    title: "Sandalye Seçiminde Dikkat Edilmesi Gerekenler",
    excerpt: "Mekanın dokusuna uygun sandalye ve masa kurgusu.",
    publishedAt: "2026-07-28",
    category: "Organizasyon",
    paragraphs: [
      "Sandalye seçimi, davetin genel görünümünü doğrudan etkileyen ama sıkça göz ardı edilen bir detaydır. Tarihi bir mekanda modern bir sandalye modeli, mekanın dokusuyla çelişebilir.",
      "Chiavari sandalyeler, klasik ve zarif duruşlarıyla kasır bahçelerinde en sık tercih edilen modeldir. Mekanın rengine uygun bir sandalye tonu seçmek, genel kompozisyonu bütünler.",
      "Misafir sayısına göre masa ve sandalye yerleşimini önceden planlamak, davet günü yaşanabilecek aksaklıkları önler. Azra Organizasyon olarak her mekan için oturma düzenini baştan planlıyoruz.",
    ],
  },
];

export interface PlaceholderAbout {
  title: string;
  subtitle: string;
  paragraphs: string[];
  mainImage: string;
}

export const placeholderAbout: PlaceholderAbout = {
  title: "Hakkımızda",
  subtitle: "Boğaziçi'nin tarihi kasırlarında, 14 yıllık tecrübemizle hayalinizdeki daveti zarafetle hayata geçiriyoruz.",
  paragraphs: [
    "Azra Organizasyon, Boğaziçi'nin tarihi kasırlarında, asırlık yalılarında ve İstanbul'un seçkin davet mekanlarında unutulmaz anlara imza atmak amacıyla kuruldu. 14 yılı aşkın süredir; güven, estetik ve kusursuz zamanlama ilkelerimizle yüzlerce çiftin ve kurumun en özel anlarına eşlik ettik.",
    "Düğün, nişan, söz merasimi ve kurumsal etkinliklerde; mekan seçiminden konsept geliştirmeye, çiçek aranjmanlarından masa düzenine, ses-ışık sistemlerinden gün akışının eksiksiz yönetilmesine kadar her aşamayı büyük bir titizlikle planlıyoruz. Her daveti, mekana ve sahibinin hikayesine özel butik bir yaklaşımla ele alıyoruz.",
    "Tarihi atmosferlerin asaletini çağdaş ve zarif dokunuşlarla harmanlayarak, hem sizin hem de konuklarınızın hafızalarında iz bırakacak kusursuz bir deneyim sunuyoruz.",
  ],
  mainImage: "/placeholders/galeri/WhatsApp Image 2026-08-19 at 11.58.43 (1).jpeg",
};

