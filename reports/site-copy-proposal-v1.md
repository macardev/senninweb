# Site metin ve sayfa önerisi — v1 (2026-12-05)

Kaynak: `reports/offer-v1.md`. **Sitede kademe ve fiyat yok**; ücretsiz ilk ay, 30 günlük plan, 6 aylık devam ve "en fazla 6 klinik" yazılır.
Ton: sade, abartısız, doğrulanamayan rakam yok. Hiçbir yerde sıralama/hasta sayısı/"ChatGPT sizi önerecek" garantisi yok.

## 0. Tek cümle (her yerde aynı)
- **EN:** SenninWeb helps private clinics (dental, aesthetic and hair restoration) get recommended by AI assistants and turn more website visitors into booked enquiries.
- **TR:** SenninWeb, özel kliniklerin (diş, estetik, saç ekimi) yapay zekâ asistanlarında önerilmesine ve web sitesi ziyaretçilerinin randevu talebine dönüşmesine yardımcı olur.

Bu cümle: `/en` ve `/` meta açıklaması, Organization schema `description`, `llms.txt` ve `/en/llms.txt` özeti, footer.

## 1. Sayfa haritası

| Sayfa | Durum | Ne değişiyor |
|---|---|---|
| `/en` | Yeniden yazım | İrlanda odağı kalkar → UK, İrlanda, Avrupa, Körfez, ABD. Ana CTA: ücretsiz ilk ay başvurusu. 30 günlük plan bölümü, yeni SSS + FAQPage schema, iletişim formu |
| `/en/services/ai-visibility` | Genişletme | Ne kontrol ediyoruz, ne düzeltiyoruz, nasıl ölçüyoruz, SSS |
| `/en/services/cro-updates` | Genişletme | Ad: **Website Conversion (CRO)**; URL aynı |
| `/en/services/copywriting-that-sells` | Genişletme | Aynı ad |
| `/en/services/unique-website-design` | Güncelleme | "Separate one-off project, not part of the monthly plans" notu |
| `/en/services/international-seo-link-building` | **Yeni** | Premium'daki hedef ülke backlink + dijital PR işi |
| `/` (TR ana sayfa) | Hero + Hizmetler + Nasıl çalışıyoruz yeniden yazım | "Hasta Kazanım Paketi" kalkar; AI görünürlük + dönüşüm + ücretsiz ilk ay |
| `/hizmet/ai-gorunurluk` | **Yeni** (EN ai-visibility karşılığı) | |
| `/hizmet/donusum-optimizasyonu` | **Yeni** (EN cro-updates karşılığı) | |
| `/hizmet/satis-odakli-icerik` | **Yeni** (EN copywriting karşılığı) | |
| `/hizmet/uluslararasi-seo-backlink` | **Yeni** (EN link-building karşılığı) | |
| `/hizmet/web-tasarim` | Güncelleme | "Pakete dahil" → ayrı proje |
| `/hizmet/seo-ve-buyume` | **301 →** `/hizmet/uluslararasi-seo-backlink` | İçerik büyük ölçüde oraya taşınır |
| `/hizmet/dijital-pazarlama` | **301 →** `/hizmet/donusum-optimizasyonu` | WhatsApp akışı/ölçüm içeriği oraya taşınır |
| `/sss` | Yeniden yazım | Paket soruları yerine ücretsiz ay, 6 ay, ilk 30 gün, fiyat (özel teklif), web sitesi ayrı proje |
| `/hakkimizda` | Meta + giriş | "KOBİ'ler için web tasarım" → klinik odaklı tanım |
| `/rehber/...` | Dokunulmaz | Lead magnet olarak kalır, ikincil CTA |
| `/kocaeli`, `/bilecik` | Dokunulmaz | ICP dışı yerel sayfalar, mevcut TR trafiği için kalır |
| `index.html` | Güncelleme | Organization schema: tanım, kurucu Person (sameAs LinkedIn), `areaServed` ülke listesi; TR meta |
| `public/pricing.md`, `llms.txt`, `/en/llms.txt` | Yeniden yazım | Fiyatsız: hizmetler, ücretsiz ilk ay, 30 gün, 6 ay, "kliniğe özel teklif" |
| Navbar / Footer / ServicePage | Metin | "Hasta Kazanım Paketi" geçen yerler |

Hreflang: her TR hizmet sayfası ↔ EN karşılığı; `/` ↔ `/en`. EN `hreflang="en"` (en-IE değil, çünkü pazar artık İrlanda'yla sınırlı değil).

**Veteriner klinikleri:** Yeni tanımda yok. TR sayfalardaki 5 veteriner geçişi kaldırılır (onay gerekiyor).

---

## 2. `/en` metni

**Title:** AI Visibility & Website Conversion for Private Clinics | SenninWeb
**Meta:** SenninWeb helps dental, aesthetic and hair restoration clinics get recommended by AI assistants and turn more website visitors into booked enquiries. Your first month is free.

### Hero
- Eyebrow: AI visibility & conversion for private clinics
- **H1:** When patients ask AI for a clinic, <gold>will yours come up?</gold>
- Sub: We help dental, aesthetic and hair restoration clinics in the UK, Ireland, Europe, the Gulf and the US get recommended by ChatGPT, Perplexity and Google, and turn more website visits into booked enquiries. Your first month is free.
- CTA 1: **Apply for a free first month** → `#contact` (form)
- CTA 2: Explore the clinic demo → `/demo/dental/`
- Alt satır: We work with up to six clinics at a time.

### Bölüm: What we do (4 hizmet + 1 proje)
- **AI Visibility:** Find out what ChatGPT, Perplexity, Gemini and Google AI Overviews say about your clinic, then fix the pages, listings and structured data they rely on.
- **Website Conversion (CRO):** Measure every call, WhatsApp message and form, then improve the buttons, forms and wording where patients drop off.
- **Copywriting That Sells:** Treatment pages and articles that answer real patient questions and give the reader a natural next step.
- **International SEO & Link Building:** Mentions and links from respected sites in the countries you want patients from.
- **Unique Website Design** *(separate project):* A custom website when your current one is holding you back. Quoted on its own, not part of the monthly plans.

### Bölüm: Your first 30 days, free
Intro: Before you pay anything, you see what we found, what we changed and what moved.

| Week | We do | You get |
|---|---|---|
| 1 | A 30-minute call, access to your site and analytics. We ask 20–30 real patient questions in ChatGPT, Perplexity, Gemini and Google AI Overviews. We set up enquiry tracking. | **AI visibility baseline report** with screenshots and competitors |
| 2 | Entity and structured data fixes (MedicalClinic, Physician, FAQPage), Google Business Profile, consistent name/address/phone across directories, llms.txt, Bing indexing. | A list of what changed, with validation |
| 3 | Quick conversion fixes: mobile booking button, WhatsApp, shorter forms, clear calls to action on treatment pages. Answers to the questions patients ask most. | Before/after screenshots |
| 4 | We ask the same questions again and count the first tracked enquiries. | **Month-one report** and a six-month plan |

Under the table: AI visibility and links usually take two to three months to show their full effect. We tell you what changed and what hasn't yet.
CTA: Apply for a free first month

### Bölüm: After the first month
If you want to continue, we agree a six-month plan with a monthly fee tailored to your clinic: the markets you target, the number of treatments and the work involved. If you don't, you pay nothing, and the report and fixes stay with you.

### Bölüm: Who it's for (mevcut sekmeler, yeni metin)
- **Dental:** Patients compare implants, veneers and aligners before they call. We make sure AI assistants and your treatment pages give them a clear, accurate answer, and an easy way to book.
- **Aesthetics:** Patients research practitioners and safety before they enquire. We make your credentials, procedures and aftercare easy for both patients and AI to find.
- **Hair restoration:** Patients compare clinics across countries for months. We help you show up in those comparisons and turn research into a private assessment request.
- **Private practice:** Give each specialty a clear page that AI assistants can cite and patients can act on.

### Bölüm: Proof (abartısız)
- Clinic demo (fictional, clearly labelled).
- "We test our own visibility the same way": SenninWeb'in kendi AEO test sonuçları, ekran görüntüleri gelince eklenir. **Şu an veri yok; bölüm sonuçlar gelene kadar yalnızca demo + kurucu ile yayına girer.**
- Founder block (mevcut metin, İrlanda'sız).

### Bölüm: Free e-book (mevcut, aşağıya iner)

### SSS (FAQPage schema ile)
1. **What is AI visibility for a clinic?** — How AI assistants such as ChatGPT, Perplexity, Gemini and Google AI Overviews describe and recommend your clinic when patients ask about treatments near them or abroad. We measure it by asking the same set of real patient questions every month.
2. **What happens in the free first month?** — A baseline AI visibility report, enquiry tracking, entity and structured data fixes, and quick conversion fixes. At the end you receive a report and a six-month plan.
3. **Is the first month really free? What's the catch?** — Yes. No card, no contract for the first month. We take on up to six clinics at a time, so we start with clinics where we see a clear opportunity.
4. **How much does it cost after the first month?** — It depends on your markets, treatments and the work involved. You receive a tailored proposal with options at the end of the first month.
5. **Do you guarantee AI recommendations, rankings or patient numbers?** — No one can honestly guarantee those. We commit to the work, the measurement and clear reporting on what changed.
6. **Which countries do you work with?** — Clinics in the UK, Ireland, the EU, the Gulf and the US, as well as Turkish clinics that serve international patients. We work in English and Turkish.
7. **Do we need a new website?** — Usually not. We work on your existing site. If it is holding you back, we can quote a custom website as a separate project.
8. **What do you need from our team?** — One 30-minute call, access to your website, analytics and Google Business Profile, and quick approvals on WhatsApp or email.

### İletişim
- Başlık: Apply for a free first month
- Kısa form (EmailJS, mevcut altyapı): Name, Clinic name, Website, Country, Email, "What would you like more of?" (optional). Buton: **Apply for a free month**. Altında: We reply within one business day.
- WhatsApp: "Hello, I'd like to apply for a free first month for my clinic."
- E-posta: business@senninweb.com (konu: Free first month)

---

## 3. EN hizmet sayfaları (yapı, hepsi aynı şablon)
Lead → mevcut paragraflar (korunur, kısaltılır) → **What's included** (madde listesi) → **How we measure it** → 3 SSS (FAQPage) → CTA "Apply for a free first month" (`/en#contact`).
Service schema'ya `provider` (SenninWeb Organization) ve `areaServed` eklenir.

- **AI Visibility / included:** monthly question panel across four assistants; competitor comparison; entity, schema, Google Business Profile and directory fixes; answer content on existing pages; llms.txt. **Measure:** share of tested questions where your clinic is mentioned or recommended, month over month.
- **Website Conversion (CRO) / included:** tracking for calls, WhatsApp and forms; monthly review of the booking journey; changes to buttons, forms and wording; before/after comparison. **Measure:** tracked enquiries and enquiry rate per page.
- **Copywriting That Sells / included:** treatment pages and articles built on real patient questions; one clear next step per page. **Measure:** enquiries started from each page. (Mevcut "she might finally get to lunch" cümlesi çıkar: varsayımsal kişi.)
- **International SEO & Link Building (yeni) / lead:** "AI assistants and search engines trust clinics that respected sites in your patients' countries talk about." **Included:** target-country keyword and page plan, hreflang, links and mentions from relevant sites in target countries, monthly link report (where, why, cost). **Measure:** new referring domains by country, rankings for target treatment queries.
- **Unique Website Design / ek not:** "A separate, one-off project. We quote it on its own after we understand your clinic."

---

## 4. TR metinleri

**Title (/):** Klinikler İçin AI Görünürlük ve Dönüşüm Optimizasyonu | SenninWeb
**Meta:** Diş, estetik ve saç ekimi klinikleri için: ChatGPT ve Google'da önerilin, sitenize gelen hastayı randevu talebine dönüştürün. İlk ay ücretsiz.

### Hero
- Eyebrow: Özel klinikler için AI görünürlük ve dönüşüm
- **H1:** Hasta yapay zekâya klinik sorduğunda <gold>sizin adınız geçiyor mu?</gold>
- Sub: Diş, estetik ve saç ekimi kliniklerinin ChatGPT, Perplexity ve Google'da önerilmesine, yurt içinden ve yurt dışından gelen ziyaretçilerin randevu talebine dönüşmesine yardımcı oluyoruz. İlk ay ücretsiz.
- CTA 1: **Ücretsiz ilk ay için başvurun** (WhatsApp / iletişim formu)
- CTA 2: Ücretsiz rehberi indirin
- İstatistikler (hepsi doğru): `1. ay` ücretsiz · `30 gün` ilk rapor · `6` klinik, aynı anda en fazla

### Hizmetler bölümü
EN ile birebir: AI Görünürlük · Dönüşüm Optimizasyonu (CRO) · Satış Odaklı İçerik · Uluslararası SEO ve Backlink · Özel Web Sitesi (ayrı proje).

### Nasıl çalışıyoruz (HowWeWork)
4 adım = EN'deki 4 hafta (Baz ölçüm → Varlık ve schema → Hızlı dönüşüm düzeltmeleri → Ay sonu raporu ve 6 aylık plan).

### TR hizmet sayfaları
EN'deki yapının Türkçesi. Mevcut `seo-ve-buyume` içeriğindeki hreflang/backlink/AI bölümleri `uluslararasi-seo-backlink` ve `ai-gorunurluk`'e; `dijital-pazarlama`'daki WhatsApp akışı/ölçüm içeriği `donusum-optimizasyonu`'na taşınır. Yönetmelik (12.11.2025) bilgisi `web-tasarim`'da kalır.

### SSS (TR)
EN'deki 8 soru + mevcut korunacaklar: yetki belgesi, yurt dışına ayrı site, hasta yorumları/önce-sonra fotoğrafları, WhatsApp'a kim cevap veriyor, raporlama. Çıkacaklar: "Hasta Kazanım Paketi'ne neler dahil", "Web sitesi ayrıca ücretli mi" (yeni cevapla: evet, ayrı proje), "Veteriner kliniği için de uygun mu".

---

## 5. Onay gereken kararlar
1. TR'de yeni hizmet URL'leri + 2 adet 301 (öneri) mi, yoksa eski URL'leri koruyup içeriği mi değiştirelim?
2. Veteriner kliniklerini sitenin tamamından çıkaralım mı?
3. `/en`'e EmailJS ile kısa başvuru formu eklensin mi?
4. EN hero başlığı ve TR hero başlığı yukarıdaki gibi uygun mu?
