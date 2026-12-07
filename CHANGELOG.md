# Changelog

GSC/AEO değişimlerini site değişiklikleriyle eşleştirmek için. En yeni üstte. Canlıya çıkış tarihi (deploy) ayrıca belirtilir.

## 2026-12-07 — Dış profiller (siteye etkisi yok)
- **GBP:** açıklama kimlik cümlesiyle değiştirildi (yayında). Kategoriler: birincil "İnternet Pazarlamacılığı Hizmeti", ek "Web Sitesi Tasarımcısı" + "Pazarlama Danışmanı" ("Yazılım Şirketi" çıktı); sosyal profil olarak LinkedIn eklendi. Kategori ve LinkedIn Google incelemesinde.
- **Bing Webmaster Tools:** business@senninweb.com ile açıldı, `https://www.senninweb.com/` GSC'den içe aktarıldı (sitemap dahil, Bing'e GSC salt okuma izni verildi).
- **LinkedIn kişisel profil:** EN ve TR başlık + EN "Hakkında" kimlik cümlesiyle yenilendi. Şirket sayfası açılmayacak (karar: kişisel marka).
- **Whop:** işletme açıklaması kimlik cümlesiyle değiştirildi. Eski ürünler ("Web Design Service", "Monthly SEO Service" $329/ay) gizlendi (silinmedi; doğrudan linkle hâlâ açılır). Yeni ücretsiz ürün yayında: "Free First Month: AI Visibility & Conversion for Clinics", açıklamada başvuru linki /en#contact. Bağlantı önizleme görseli hâlâ eski.
- HizmetX: henüz yapılmadı (2026-12-08).

## 2026-12-07 — Kimlik, indeks temizliği, EN rehberler, IndexNow (deploy: henüz yok)
Plan ve sayfa tablosu: `reports/plan-2026-12-07.md`. Baz çizgisi: `reports/aeo-prompts.md` (2026-12-07). GSC karşılaştırmasında deploy tarihini esas alın.

**Kimlik**
- Tek kimlik cümlesi (TR/EN) `src/content/identity.js`; ana sayfa meta, `/en` meta, Hakkımızda, footer, SSS ilk cevap, `llms.txt`, `/en/llms.txt`, `pricing.md` bununla başlıyor.
- `index.html` JSON-LD `@graph`: Organization + ProfessionalService (knowsAbout 5 terim, founder @id, sameAs LinkedIn profili + GitHub + Maps, areaServed), Person düğümü.
- Yeni kurucu sayfası `/en/author/cagatay-samet-macar` (ProfilePage + Person). Tüm blog yazarları "Çağatay Samet Macar · SenninWeb kurucusu", schema'da aynı @id.
- `robots.txt`: GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Bingbot açıkça Allow.
- Hakkımızda yeniden yazıldı; Navbar "Bölgeler" menüsü ve şehir linkleri kaldırıldı; veteriner ifadeleri rehber/PDF'ten çıkarıldı (PDF yeniden üretildi).

**İndeks temizliği**
- 301: `/kocaeli`, `/bilecik`, `/gebze`, izmit yazısı → `/`; 3 fiyat yazısı → `/blog/profesyonel-web-sitesi-tasarim-maliyeti`; 2 küçük işletme yazısı → `/hizmet/donusum-optimizasyonu`; 2 Google görünürlük yazısı → `/hizmet/uluslararasi-seo-backlink`. `Bilecik.jsx`, `Kocaeli.jsx` silindi.
- noindex (sayfa duruyor): mira-balikcilik, dijital-pazarlama-kanallari-nedir, 2026-en-iyi-ai-web-tasarim-araclari, renk-trendleri, domain-secimi, tasarimin-5-temel-ilkesi, teknik-terimler.
- Fiyat yazısı (en çok tıklanan) indekste; klinik kutusu, rehber çağrısı ve "Klinik web sitesi ne kadar tutar?" bölümü eklendi.
- Klinik odağına çekilen TR yazılar: bir-web-sitesi-ne-kadar-kazandirir (doğrulanamayan oran kaldırıldı, örnek hesap), ai-gorunurluk-geo-llmo-seo-rehberi, ai-gorunurluk-yol-haritasi-2027. `/blog` başlık/açıklama klinik odaklı.
- Sitemap: 29 URL, sayfa bazında lastmod; noindex ve yönlendirilen sayfalar çıktı.

**EN rehberler** (`/en/blog`, LinkedIn karusellerinden, 900–1.300 kelime, SSS + FAQPage, yazar kutusu)
- `/en/blog/get-clinic-recommended-by-chatgpt`
- `/en/blog/clinic-fewer-whatsapp-enquiries`
- `/en/blog/clinic-ad-leads-not-turning-into-bookings`
- `/en/blog` kategori sayfası yeni başlık/açıklama (CollectionPage).

**Bing / IndexNow**
- `public/23dcf3f14343e8b52adee8516d673295.txt` anahtar dosyası, `scripts/indexnow.mjs` + `npm run indexnow`.

**Raporlar** (siteye etkisi yok): `reports/aeo-prompts.md` baz çizgisi, `reports/profil-metinleri.md` (GBP, LinkedIn, Whop, HizmetX), `reports/plan-2026-12-07.md`.

## 2026-12-05 — Konumlandırma: AI görünürlük + dönüşüm, ücretsiz ilk ay (deploy: 2026-12-05, `main` push)
Kaynak: `reports/offer-v1.md`, `reports/site-copy-proposal-v1.md`. GSC'de karşılaştırırken bu tarihi değil, **deploy tarihini** esas alın.

**EN**
- `/en` yeniden yazıldı: başlık/meta "AI Visibility & Website Conversion for Private Clinics", İrlanda odağı kaldırıldı (UK, IE, EU, Körfez, ABD), 30 günlük ücretsiz plan bölümü, "After the first month", yeni 8 soruluk SSS + FAQPage schema, EmailJS başvuru formu, hreflang `en-IE` → `en`.
- EN hizmet sayfaları: "What's included", "How we measure it", 3 SSS + FAQPage, Service schema'ya provider/areaServed, TR karşılığına hreflang. `cro-updates` adı "Website Conversion (CRO)". Yeni sayfa: `/en/services/international-seo-link-building`. Web sitesi "separate one-off project".
- `/en` Hakkında bölümüne kurucu fotoğrafı eklendi (TR'deki `cagatay-macar-biometrik.webp`), kurucu Person schema'sına `image`.
- `/en/llms.txt` yeni tanım, çalışma şekli ve kapasite bilgisiyle.

**TR**
- Ana sayfa: hero, Hizmetler (5 hizmet + "İlk ay ücretsiz" bandı), Nasıl çalışıyoruz (4 hafta), title/meta.
- Yeni hizmet URL'leri: `/hizmet/ai-gorunurluk`, `/hizmet/donusum-optimizasyonu`, `/hizmet/satis-odakli-icerik`, `/hizmet/uluslararasi-seo-backlink`; `/hizmet/web-tasarim` ayrı proje olarak güncellendi.
- 301: `/hizmet/seo-ve-buyume` → `/hizmet/uluslararasi-seo-backlink`, `/hizmet/dijital-pazarlama` → `/hizmet/donusum-optimizasyonu` (vercel.json). İç linkler (blog, Kocaeli, Bilecik) yeni adreslere çevrildi.
- SSS (17 soru) yeniden yazıldı; "Hasta Kazanım Paketi" ve veteriner klinikleri sitenin metinlerinden kaldırıldı (yalnızca PDF rehberin bölüm listesinde ve bir blog yazısında kaldı).
- Organization schema: yeni TR+EN tanım, ProfessionalService, kurucu Person (sameAs LinkedIn), areaServed ülke listesi; `priceRange` kaldırıldı. Hakkımızda meta/schema güncellendi.
- `llms.txt`, `pricing.md`, `llms-full.txt` başlığı yeni tanıma göre güncellendi (fiyat yok).
- Tüm CTA metinleri tıklayınca ne olacağını söyleyecek şekilde değiştirildi (ör. "Ücretsiz ilk ayımı WhatsApp'tan iste", "Başvurumu gönder", "Send my application").
- Sitemap: 42 URL (yeni hizmet sayfaları dahil, eski 2 URL çıktı).

## 2026-12-05 — Takip dosyaları
- Eklendi: `CLAUDE.md` (oturum kuralları, hedefler, takip düzeni), `reports/aeo-prompts.md` (20 AEO test sorusu), bu dosya. Siteye etkisi yok.
- Eklendi: `reports/offer-v1.md` (iç teklif ve fiyat belgesi, yayımlanmaz). Repo herkese açık olduğu için `.gitignore`'da; yalnızca yerelde durur. Siteye etkisi yok.
