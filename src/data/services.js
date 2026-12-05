// Service pages content. Plain data (no JSX) so postbuild.mjs can prerender it too.
// Mirrors the English services (src/data/englishServices.js); `enPath` pairs them for hreflang.
// No public prices (owner decision): monthly plans are proposed after the free first month.

export const ICP_LINE = "diş, estetik ve saç ekimi klinikleri"

const FIRST_MONTH_SECTION = [
  { type: "heading2", content: "İlk ay ücretsiz: 30 günde ne görürsünüz?" },
  {
    type: "bulletList",
    items: [
      "<strong>1. hafta:</strong> 20–30 gerçek hasta sorusu ChatGPT, Perplexity, Gemini ve Google AI Overviews'ta test edilir; talep ölçümü kurulur. Çıktı: ekran görüntülü AI görünürlük baz raporu.",
      "<strong>2. hafta:</strong> Varlık ve schema düzeltmeleri, Google İşletme Profili, dizinlerde tutarlı isim-adres-telefon, llms.txt, Bing indeksleme.",
      "<strong>3. hafta:</strong> Hızlı dönüşüm düzeltmeleri: mobil randevu butonu, WhatsApp, kısa formlar, tedavi sayfalarında net bir sonraki adım.",
      "<strong>4. hafta:</strong> Aynı sorular yeniden sorulur, ilk talep rakamları çıkar. Çıktı: ay sonu raporu ve 6 aylık plan.",
    ],
  },
  {
    type: "paragraph",
    content: "Devam etmek isterseniz kliniğinize özel aylık ücretle 6 aylık bir plan üzerinde anlaşırız. Etmezseniz hiçbir ücret ödemezsiniz; rapor ve yapılan düzeltmeler sizde kalır. Aynı anda en fazla 6 klinikle çalışıyoruz.",
  },
]

const FINAL_CTA = {
  type: "finalCta",
  question: "Kliniğiniz için ücretsiz ilk aya başvurmak ister misiniz?",
  ctaText: "Sitenizi ve hedef pazarınızı WhatsApp'tan yazın; uygunsa ilk haftanın baz raporuyla başlayalım.",
}

export const SERVICES = {
  "ai-gorunurluk": {
    path: "/hizmet/ai-gorunurluk",
    enPath: "/en/services/ai-visibility",
    breadcrumb: "AI Görünürlük",
    title: "Klinikler İçin AI Görünürlük: ChatGPT ve Google'da Önerilin | SenninWeb",
    shortTitle: "Klinikler için AI görünürlük",
    metaDescription: "Hastalar ChatGPT, Perplexity, Gemini ve Google AI Overviews'a klinik sorduğunda sizin adınız geçiyor mu? Ölçüyor, düzeltiyor ve her ay aynı sorularla takip ediyoruz.",
    description: "Yapay zekâ asistanlarının kliniğiniz hakkında ne söylediğini ölçer; dayandıkları sayfaları, kayıtları ve yapılandırılmış verileri düzeltiriz.",
    serviceType: ["AI görünürlük", "Yapay zekâ arama optimizasyonu", "GEO"],
    sections: [
      {
        type: "paragraph",
        content: `Hastalar artık "İstanbul'da implant için hangi kliniği önerirsin?" gibi soruları ChatGPT'ye, Perplexity'ye ya da Google'a soruyor. Cevapta adı geçen klinik, araştırmanın başında öne geçer. <strong>AI görünürlük</strong> çalışmamızla ${ICP_LINE} için bu cevaplarda doğru ve eksiksiz bilgiyle yer almayı hedefliyoruz.`,
      },
      { type: "heading2", content: "Neler dahil?" },
      {
        type: "bulletList",
        items: [
          "Her ay ChatGPT, Perplexity, Gemini ve Google AI Overviews'ta sorulan sabit bir gerçek hasta soruları paneli",
          "Sizin yerinize önerilen kliniklerle karşılaştırma",
          "Klinik, doktor ve SSS için yapılandırılmış veri (MedicalClinic, Physician, FAQPage)",
          "Google İşletme Profili ve dizinlerde tutarlı isim, adres ve telefon",
          "Mevcut sayfalarınızda hastaların en çok sorduğu sorulara net cevaplar",
          "Yapay zekâ tarayıcılarına kliniğinizi anlatan llms.txt dosyası",
        ],
      },
      { type: "heading2", content: "Nasıl ölçüyoruz?" },
      {
        type: "paragraph",
        content: "Test edilen soruların kaçında kliniğinizin adının geçtiğini ya da önerildiğini, ekran görüntüleriyle ve aydan aya karşılaştırarak raporlarız.",
      },
      ...FIRST_MONTH_SECTION,
      {
        type: "faq",
        title: "Sık sorulan sorular",
        items: [
          { q: "Yapay zekâ cevaplarında görünmek ne kadar sürer?", a: "Web'de arama yapan asistanlar (Perplexity, ChatGPT arama) değişiklikleri birkaç hafta içinde yakalayabilir. Genel itibara dayanan cevaplar genellikle 2–3 ay veya daha uzun sürer. Neyin değiştiğini ve neyin henüz değişmediğini açıkça raporlarız." },
          { q: "ChatGPT'nin bizi önereceğini garanti ediyor musunuz?", a: "Hayır. Bir yapay zekâ asistanının neyi önereceğini kimse kontrol edemez. Asistanların dayandığı bilgiyi iyileştirir, sonucu her ay aynı sorularla ölçeriz." },
          { q: "Hangi soruları test ediyorsunuz?", a: "Hastalarınızın gerçekten soracağı tedavi, konum ve karşılaştırma soruları. Listeyi ilk hafta sizinle birlikte belirleriz." },
        ],
      },
      FINAL_CTA,
    ],
    related: [
      ["/blog/ai-gorunurluk-geo-llmo-seo-rehberi", "AI görünürlük, GEO ve LLMO rehberi"],
      ["/hizmet/donusum-optimizasyonu", "Dönüşüm optimizasyonu (CRO)"],
      ["/hizmet/uluslararasi-seo-backlink", "Uluslararası SEO ve backlink"],
    ],
  },

  "donusum-optimizasyonu": {
    path: "/hizmet/donusum-optimizasyonu",
    enPath: "/en/services/cro-updates",
    breadcrumb: "Dönüşüm Optimizasyonu",
    title: "Klinik Web Sitesi Dönüşüm Optimizasyonu (CRO) | SenninWeb",
    shortTitle: "Klinik web sitesi dönüşüm optimizasyonu (CRO)",
    metaDescription: "Ziyaretçi var ama randevu talebi az mı? Her aramayı, WhatsApp mesajını ve formu ölçer; hastanın vazgeçtiği yerdeki butonu, formu ve metni iyileştiririz.",
    description: "Sitenize gelen hastanın randevu talebine kadar hangi adımda vazgeçtiğini ölçer, o adımı iyileştiririz.",
    serviceType: ["Dönüşüm optimizasyonu", "CRO", "Klinik web sitesi optimizasyonu"],
    sections: [
      {
        type: "paragraph",
        content: "Ziyaretçiler \"Randevu al\" butonuna tıklayıp formu yarıda mı bırakıyor? Yoksa o butona kaç kişinin tıkladığını hiç bilmiyor musunuz? <strong>Dönüşüm optimizasyonu (CRO)</strong> tam olarak burada başlar: önce ölçeriz, sonra hastanın takıldığı yeri düzeltiriz.",
      },
      {
        type: "paragraph",
        content: "Hasta telefonda randevu butonunu göremiyorsa yerini, rengini ve metnini değiştiririz. Formu yarıda bırakıyorsa ondan ne istediğinize bakarız. Bazen buton kolayca bulunur ama hasta yine tereddüt eder; o zaman çevresindeki metni, yani \"bu klinik benim sorunuma yardımcı olur mu, yazınca ne olacak?\" sorusunun cevabını iyileştiririz.",
      },
      { type: "heading2", content: "Neler dahil?" },
      {
        type: "bulletList",
        items: [
          "Arama, WhatsApp ve form taleplerinin sayfa bazında ölçümü",
          "Mobil ve masaüstünde randevu yolculuğunun aylık incelemesi",
          "Hastanın vazgeçtiği yerde buton, form, sayfa sırası ve metin değişiklikleri",
          "Her değişiklik için önce/sonra karşılaştırması",
          "WhatsApp karşılama ve takip mesajları için şablonlar (cevapları ekibiniz verir)",
        ],
      },
      { type: "heading2", content: "Nasıl ölçüyoruz?" },
      {
        type: "paragraph",
        content: "Her değişiklikten önce ve sonra ölçülen talep sayısı ve sayfa bazında talep oranı.",
      },
      ...FIRST_MONTH_SECTION,
      {
        type: "faq",
        title: "Sık sorulan sorular",
        items: [
          { q: "Bunun için yeni bir web sitesi gerekiyor mu?", a: "Genellikle hayır. Mevcut sitenizde çalışırız. Sorun sitenin kendisiyse, yeni siteyi ayrı bir proje olarak teklif ederiz." },
          { q: "Sitemizi kendimiz düzenleyemiyorsak?", a: "Değişiklikleri biz yaparız ya da platformunuz gerektiriyorsa web geliştiricinizle birlikte çalışırız." },
          { q: "WhatsApp'a gelen hastalara siz mi cevap veriyorsunuz?", a: "Hayır. Hasta iletişimini ekibiniz yürütür. Biz taleplerin size ulaşmasını ve nereden geldiğini görebilmenizi sağlarız." },
        ],
      },
      FINAL_CTA,
    ],
    related: [
      ["/hizmet/ai-gorunurluk", "AI görünürlük"],
      ["/hizmet/satis-odakli-icerik", "Satış odaklı içerik"],
      ["/blog/yurt-disindan-hasta-nasil-cekilir", "Yurt dışından hasta nasıl çekilir?"],
    ],
  },

  "satis-odakli-icerik": {
    path: "/hizmet/satis-odakli-icerik",
    enPath: "/en/services/copywriting-that-sells",
    breadcrumb: "Satış Odaklı İçerik",
    title: "Klinikler İçin Satış Odaklı İçerik ve Tedavi Sayfaları | SenninWeb",
    shortTitle: "Klinikler için satış odaklı içerik",
    metaDescription: "Hastaların gerçekten sorduğu sorulara cevap veren, doktorunuzun onayladığı ve okuyana net bir sonraki adım sunan tedavi sayfaları ve makaleler.",
    description: "Hastaların gerçek sorularından yola çıkan, sade dille yazılmış ve okuyanı randevu talebine taşıyan tedavi sayfaları ve makaleler yazarız.",
    serviceType: ["Satış odaklı içerik", "Klinik içerik yazarlığı", "Tedavi sayfası yazımı"],
    sections: [
      {
        type: "paragraph",
        content: "Blog yazıları yayınlıyorsunuz. İnsanlar okuyor, sonuna kadar geliyor ve ne randevu alıyor ne de soru soruyor. İletişime geçmeye hazır hissetmeden önce neyi duymaları gerekiyordu?",
      },
      {
        type: "paragraph",
        content: "O sayfaları sizin için yazıyoruz. Hastalarınızın gerçekten sorduğu bir soruyla başlar, cevabı gündelik dille anlatır ve okuyana ekibinizle konuşmayı sürdürmesi için doğal bir yol bırakırız. Soruyu doğrudan cevaplayan sayfalar, yapay zekâ asistanlarının alıntılaması için de daha uygundur.",
      },
      { type: "heading2", content: "Neler dahil?" },
      {
        type: "bulletList",
        items: [
          "Hastalarınızın sorduğu sorulara dayanan tedavi sayfaları ve makaleler",
          "Sade dil; tıbbi doğruluk doktorlarınızın onayıyla",
          "Her sayfada tek ve net bir sonraki adım",
          "Ziyaret alan ama talep getirmeyen mevcut sayfaların güncellenmesi",
        ],
      },
      { type: "heading2", content: "Nasıl ölçüyoruz?" },
      {
        type: "paragraph",
        content: "Her sayfadan başlayan talep sayısı ve sayfanın yapay zekâ cevaplarında kaynak gösterilme sıklığı.",
      },
      ...FIRST_MONTH_SECTION,
      {
        type: "faq",
        title: "Sık sorulan sorular",
        items: [
          { q: "Tıbbi doğruluğu kim kontrol ediyor?", a: "Doktorlarınız. Biz yazarız, onlar inceler; onaylarından geçmeyen hiçbir şey yayınlanmaz." },
          { q: "İngilizce dışındaki dillerde yazıyor musunuz?", a: "Türkçe ve İngilizce yazıyoruz. Diğer diller için anadili konuşan yazarlarla çalışır, her sayfayı onayınıza sunarız." },
          { q: "Ayda kaç sayfa?", a: "İlk ayın sonunda anlaştığımız plana göre değişir. Gerçek soruları iyi cevaplayan az sayıda sayfayı, çok sayıda zayıf sayfaya tercih ederiz." },
        ],
      },
      FINAL_CTA,
    ],
    related: [
      ["/hizmet/donusum-optimizasyonu", "Dönüşüm optimizasyonu (CRO)"],
      ["/hizmet/ai-gorunurluk", "AI görünürlük"],
      ["/blog", "Blog"],
    ],
  },

  "uluslararasi-seo-backlink": {
    path: "/hizmet/uluslararasi-seo-backlink",
    enPath: "/en/services/international-seo-link-building",
    breadcrumb: "Uluslararası SEO ve Backlink",
    title: "Klinikler İçin Uluslararası SEO ve Backlink | SenninWeb",
    shortTitle: "Klinikler için uluslararası SEO ve backlink",
    metaDescription: "Hedef ülkede anahtar kelime ve sayfa planı, doğru hreflang ve hastalarınızın ülkesindeki saygın sitelerden bağlantı. Toplu backlink paketi yok.",
    description: "Hedef ülke ve dil için sayfa planı kurar, hreflang'i doğru ayarlar ve o ülkedeki saygın sitelerden bahsedilme ve bağlantı kazanırız.",
    serviceType: ["Uluslararası SEO", "Backlink", "Sağlık turizmi SEO"],
    sections: [
      {
        type: "paragraph",
        content: `Londra'daki bir hasta "dental implants turkey cost", Düsseldorf'taki bir hasta "Haartransplantation Türkei Erfahrungen" diye arar. Bu hastalara ulaşmak isteyen ${ICP_LINE} için hastanın dilinde sayfalar ve o ülkede bir itibar gerekir. Arama motorları ve yapay zekâ asistanları, hastanın ülkesindeki saygın sitelerin bahsettiği kliniklere daha çok güvenir.`,
      },
      { type: "heading2", content: "Hastanın arama diliyle sayfa planı" },
      {
        type: "paragraph",
        content: "Her hedef ülke ve dil için üç niyeti ayrı ele alırız: fiyat aramaları (\"Zahnimplantat Türkei Kosten\"), güven aramaları (\"best hair transplant clinic istanbul reviews\") ve bilgi aramaları (\"veneers vs crowns\"). Aynı metni şehir adı değiştirerek çoğaltan ve Google'ın cezalandırdığı \"kapı sayfalarından\" kaçınırız.",
      },
      { type: "heading2", content: "Hedef ülkeden otorite" },
      {
        type: "paragraph",
        content: "Hedef ülkenin sağlık ve seyahat yayınlarından, yerel dizinlerinden ve ilgili platformlarından bahsedilme ve bağlantı kazanırız. Toplu ve ucuz backlink paketleri kullanmayız; sağlık sektöründe kötü bağlantılar fayda değil zarar getirir.",
      },
      { type: "heading2", content: "Neler dahil?" },
      {
        type: "bulletList",
        items: [
          "Her hedef ülke ve dil için anahtar kelime ve sayfa planı",
          "Çok dilli siteler için <em>hreflang</em> ve URL yapısı",
          "Hedef ülkedeki ilgili sitelerden bahsedilme ve bağlantılar",
          "Aylık bağlantı raporu: her bağlantı nereden ve neden geldi",
        ],
      },
      { type: "heading2", content: "Nasıl ölçüyoruz?" },
      {
        type: "paragraph",
        content: "Ülke bazında yeni bağlantı veren siteler ve hedef tedavi aramalarındaki sıralamalar. İlk etkiler genellikle 2–3 ay sonra görülür ve birikerek artar.",
      },
      ...FIRST_MONTH_SECTION,
      {
        type: "faq",
        title: "Sık sorulan sorular",
        items: [
          { q: "Kaç ülkeyle başlamalıyız?", a: "Bir ana ülke ve en fazla bir ikincil ülke. İlk pazar hareketlendikten sonra yenilerini ekleriz." },
          { q: "Backlink satın alıyor musunuz?", a: "Toplu backlink paketi satın almayız. Sponsorlu makale gibi ücretli bir yerleşim olacaksa önceden sizinle konuşulur ve raporlanır." },
          { q: "Fiyat nasıl belirleniyor?", a: "Backlink çalışması en kapsamlı planımızın parçasıdır. Kapsam hedef pazarlarınıza ve oradaki rekabete göre belirlenir ve teklifte yer alır." },
        ],
      },
      FINAL_CTA,
    ],
    related: [
      ["/blog/yurt-disindan-hasta-nasil-cekilir", "Yurt dışından hasta nasıl çekilir?"],
      ["/hizmet/ai-gorunurluk", "AI görünürlük"],
      ["/rehber/yurt-disindan-hasta-cekme", "Ücretsiz rehber (PDF)"],
    ],
  },

  "web-tasarim": {
    path: "/hizmet/web-tasarim",
    enPath: "/en/services/unique-website-design",
    breadcrumb: "Özel Web Sitesi",
    title: "Klinikler İçin Size Özel Web Sitesi Tasarımı | SenninWeb",
    shortTitle: "Klinikler için size özel web sitesi",
    metaDescription: "Diş, estetik ve saç ekimi klinikleri için hazır şablon kullanmadan, çok dilli ve randevu odaklı web sitesi. Aylık planlardan ayrı, tek seferlik proje.",
    description: "Kliniğinizi yan sokaktaki klinikten ayıran, hastanın telefondan kolayca randevu talebi bırakabildiği, size özel web sitesi. Aylık planlardan ayrı, tek seferlik bir projedir.",
    serviceType: ["Klinik web sitesi tasarımı", "Sağlık turizmi web sitesi", "Çok dilli web sitesi"],
    sections: [
      {
        type: "paragraph",
        content: `Logoyu kapatsanız, hasta sitenizi yan sokaktaki klinikten ayırt edebilir mi? ${ICP_LINE} için hazır şablon kullanmadan, kliniğinizin insanlarını, yaklaşımını ve tedavilerini gösteren siteler tasarlıyoruz. <strong>Web sitesi aylık planlarımıza dahil değildir; ayrı ve tek seferlik bir proje olarak teklif edilir.</strong> Çoğu klinik, yeni siteye ihtiyaç duymadan mevcut sitesinde AI görünürlük ve dönüşüm çalışmasıyla başlar.`,
      },
      { type: "heading2", content: "Yurt dışına yönelik ayrı site" },
      {
        type: "paragraph",
        content: "12 Kasım 2025 tarihli Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik'e göre yurt dışına yönelik tanıtım, ayrı bir internet sitesi veya sosyal medya hesabı üzerinden yapılmalı. Bu platformda sağlık turizmi kapsamında hizmet sunulduğu açıkça belirtilmeli ve yetki belgesi yayımlanmalı.",
      },
      {
        type: "callout",
        content: "Bu bilgi genel bilgilendirme amaçlıdır, hukuki danışmanlık değildir. Kaynak: Resmî Gazete, 12.11.2025, Sayı 33075 ve TÜRSAB duyurusu.",
      },
      {
        type: "comparisonTable",
        title: "Hazır şablon mu, size özel klinik sitesi mi?",
        headers: ["Kriter", "Hazır şablon", "Size özel klinik sitesi"],
        rows: [
          ["Güven algısı", "Onlarca klinikle aynı görünüm", "Kliniğe, doktora ve hedef ülkeye özel"],
          ["Çok dilli yapı", "Eklenti ile, çoğu zaman eksik", "Her dil kendi URL'sinde, doğru hreflang"],
          ["Hız (Core Web Vitals)", "Kullanılmayan kodla yavaş", "Yalnızca gereken kod, mobilde hızlı"],
          ["Dönüşüm", "Genel iletişim formu", "WhatsApp ve kısa ön değerlendirme akışı"],
          ["Ölçüm", "Sonradan eklenir", "Talep ölçümü ve schema ilk günden"],
        ],
      },
      { type: "heading2", content: "Neler dahil?" },
      {
        type: "bulletList",
        items: [
          "Kliniğinize özel tasarım; hazır şablon yok",
          "Mobil için kurgulanmış tedavi, doktor ve iletişim sayfaları",
          "İlk günden yapılandırılmış veri, hız ve talep ölçümü",
          "Yurt dışından hasta alıyorsanız çok dilli yapı",
        ],
      },
      {
        type: "faq",
        title: "Sık sorulan sorular",
        items: [
          { q: "Web sitesi aylık planlara dahil mi?", a: "Hayır. Yeni web sitesi ayrı, tek seferlik bir projedir. Kliniğinizi tanıdıktan sonra ayrıca teklif ederiz." },
          { q: "Sizinle çalışmak için yeni site gerekiyor mu?", a: "Hayır. Çoğu klinik mevcut sitesinde AI görünürlük ve dönüşüm çalışmasıyla başlar." },
          { q: "Hangi dillerde site yapıyorsunuz?", a: "Hedef ülkenize göre İngilizce, Almanca, Arapça, Rusça ve diğer diller. Önce 1 ana ve 1 ikincil dil ile başlamanızı öneriyoruz." },
        ],
      },
      {
        type: "finalCta",
        question: "Kliniğiniz için yeni bir site mi planlıyorsunuz?",
        ctaText: "Mevcut sitenizi ve hedeflerinizi WhatsApp'tan yazın; kapsamı konuşup ayrı bir teklif hazırlayalım.",
        waText: "Merhaba, kliniğim için size özel bir web sitesi projesi hakkında teklif almak istiyorum.",
        waLabel: "Site teklifimi WhatsApp'tan iste",
      },
    ],
    related: [
      ["/hizmet/donusum-optimizasyonu", "Dönüşüm optimizasyonu (CRO)"],
      ["/blog/yurt-disindan-hasta-nasil-cekilir", "Yurt dışından hasta nasıl çekilir?"],
      ["/rehber/yurt-disindan-hasta-cekme", "Ücretsiz rehber (PDF)"],
    ],
  },
}

export function serviceJsonLd(service, url) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.shortTitle,
    "url": url,
    "description": service.metaDescription,
    "serviceType": service.serviceType,
    "provider": { "@id": "https://www.senninweb.com" },
    "areaServed": "Worldwide",
    "audience": { "@type": "BusinessAudience", "name": "Diş, estetik ve saç ekimi klinikleri" },
  }
}

export function serviceFaqJsonLd(service) {
  const faq = service.sections.find((s) => s.type === "faq")
  if (!faq) return null
  const strip = (h = "") => h.replace(/<[^>]+>/g, "").trim()
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faq.items.map((i) => ({ "@type": "Question", "name": strip(i.q), "acceptedAnswer": { "@type": "Answer", "text": strip(i.a) } })),
  }
}
