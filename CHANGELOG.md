# Changelog

GSC/AEO değişimlerini site değişiklikleriyle eşleştirmek için. En yeni üstte. Canlıya çıkış tarihi (deploy) ayrıca belirtilir.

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
