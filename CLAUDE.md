@AGENTS.md

# SenninWeb — oturum başlangıcı (SEO/AEO takibi + site geliştirme)

Teknik ayrıntılar (stack, komutlar, prerender, CSS kuralları, outreach) `AGENTS.md` içinde. Bu dosya hedefleri, çalışma kurallarını ve takip düzenini tutar.

## Hedef ve konumlandırma
- SenninWeb özel kliniklere (diş, estetik, saç ekimi) **AI visibility** ve **CRO** hizmeti verir. İlk ay ücretsiz, sonra aylık abonelik.
- Ana pazar yurt dışındaki klinikler (UK, İrlanda, Almanya, Hollanda, BAE, ABD vb.), dolar bazlı fiyat. Türkiye'deki klinikler de müşteri. **/en sayfaları önceliklidir.**
- Site vitrindir: ChatGPT / Perplexity / Google AI Overviews "clinic AI visibility", "clinic website conversion" gibi sorularda bizi önermeli; gelen ziyaretçi iletişime geçmeli.
- Fiyat aralığı sitede yayımlanmaz (sahip kararı, bkz. AGENTS.md).
- **Teklif ve fiyat:** `reports/offer-v1.md` (3 kademe, ücretsiz ilk ay, 6 aylık plan, en fazla 6 klinik). Fiyatlar yalnızca teklifte, sitede değil.
- Site metni 2026-12-05'te bu teklife göre yeniden yazıldı (`reports/site-copy-proposal-v1.md`, `CHANGELOG.md`). Veteriner klinikleri hedef dışı.
- Buton metinleri tıklayınca ne olacağını söyler (ör. "Ücretsiz ilk ayımı WhatsApp'tan iste", "Send my application").

## Site haritası (özet)
- EN: `/en` (landing, `src/pages/EnglishLanding.jsx`, metin `src/content/englishLanding.js`, başvuru formu EmailJS), `/en/services/{ai-visibility,cro-updates,copywriting-that-sells,international-seo-link-building,unique-website-design}` (`src/data/englishServices.js`), `/en/blog` + 3 rehber (`src/data/englishGuides.js`) + 2 yazı (`src/data/englishPosts.js`), `/en/author/cagatay-samet-macar`, `/en/llms.txt` (postbuild üretir), `/demo/dental/`.
- TR: `/`, `/hakkimizda`, `/sss`, `/blog` + yazılar, `/hizmet/{ai-gorunurluk,donusum-optimizasyonu,satis-odakli-icerik,uluslararasi-seo-backlink,web-tasarim}`, `/rehber/yurt-disindan-hasta-cekme`. (`/kocaeli`, `/bilecik` 2026-12-07 itibarıyla 301 → `/`.)
- Statik HTML, schema, sitemap, `public/docs/*.md` ve `en/llms.txt` → `postbuild.mjs`. Global Organization schema → `index.html`.
- Deploy: Vercel, `main` push'u ile. Canonical host `www.senninweb.com` (apex 301). Rewrites/redirects `vercel.json`.
- `public/sitemap.xml` build ile yeniden yazılır; repodaki kopya canlıdan eski olabilir, canlı olanı esas al.

## Çalışma kuralları
- Her değişiklikten önce ne ve neden yapılacağını kısaca söyle, **onay al**. Küçük metin/meta düzeltmelerini toplu öner.
- CRO önceliği: her sayfada net CTA, kolay iletişim (form / WhatsApp / e-posta), sosyal kanıt, hızlı yükleme.
- Satış dili abartısız; doğrulanamayan rakam veya iddia yazma.
- Değişiklikten sonra `npm run build` çalıştır, hatasız olduğunu doğrula.
- **Açık onay olmadan yapma:** push, deploy, GSC'de sitemap gönderme/silme.
- Her değişikliği `CHANGELOG.md`'ye tarihli ekle (GSC değişimlerini değişikliklerle eşleştirmek için).

## Kimlik cümlesi (tek kaynak: `src/content/identity.js`)
- TR: "SenninWeb, özel diş, estetik ve saç ekimi kliniklerinin ChatGPT ve Google'da önerilmesine ve web sitesi ziyaretçilerini randevu talebine dönüştürmesine yardımcı olur."
- EN: "SenninWeb helps private dental, aesthetic and hair transplant clinics get recommended by ChatGPT and Google, and turn website visitors into booked consultations."
- Meta açıklamalar, footer, Hakkımızda, Organization schema, llms.txt ve dış profiller (`reports/profil-metinleri.md`: GBP, LinkedIn, Whop, HizmetX) bu cümleyle başlar. Değişirse önce `identity.js`, sonra profil metinleri.
- Kurucu sayfası `/en/author/cagatay-samet-macar` (`src/content/author.js`); Person `@id` = `https://www.senninweb.com/en/author/cagatay-samet-macar#person`. Tüm yazar/founder schema'ları bu @id'yi kullanır.

## İndeks politikası (2026-12-07)
- Hedef kitle dışı sayfa **silinmez**: ya 301 (`vercel.json`, host redirect'inden önce, slash'lı ve slash'sız) ya da `noindex` (`blog-posts.json`'da `"noindex": true`). Karar tablosu: `reports/plan-2026-12-07.md`.
- noindex ve 301 olan sayfalar sitemap'e, `/blog` listesine ve md aynalarına girmez (postbuild bunu yapar).
- `/blog/profesyonel-web-sitesi-tasarim-maliyeti` bilerek indekste: en çok tıklanan sayfa; ziyaretçiyi rehbere ve satış yazılarına yönlendirir.
- EN rehberler `src/data/englishGuides.js` (doğrudan cevap → soru biçimli H2 → SSS/FAQPage → yazar kutusu). LinkedIn karuselleri Drive'da "LinkedIn Karusel Otomasyonu" klasörüne `post_YYYY-MM-DD.md` olarak gelir; aynı kalıpla rehbere çevrilir.

## Bing / IndexNow
- Anahtar dosyası `public/<32 hex>.txt`. Deploy canlıya çıktıktan **sonra**: `npm run indexnow -- --since YYYY-MM-DD` (değişen sayfalar; yönlendirme değiştiyse `--redirects` ekle, önce `--dry-run`).
- Değişen sayfalarda sitemap `lastmod`'u güncellenir (`postbuild.mjs`, `IDENTITY_UPDATE` / sayfa tarihleri).

## SEO takibi (GSC)
- Araç: `gsc` MCP sunucusu. Bağlı değilse kurulum:
  `claude mcp add gsc --scope user -e GSC_OAUTH_CLIENT_SECRETS_FILE=<yol> -- uvx mcp-search-console`
- Her takip oturumu: `compare_search_periods` ile önceki dönemle karşılaştır; düşen sayfa/sorgular, 5–20. pozisyondaki hızlı kazanç sorguları, yüksek gösterim / düşük CTR sayfaları; `/en` ve TR ayrı.
- Çıktı: `reports/seo-YYYY-MM-DD.md` (kısa özet + somut 3–5 aksiyon).
- Önceki baz (GSC dışa aktarımı, 12 Tem–13 Eki 2026): 18 tıklama, 1.897 gösterim, CTR %0,95, ort. pozisyon ~36; neredeyse tamamı TR → `SEO-RAPOR-2026-10.md`.

## AEO / AI visibility
- Kontrol listesi: her hizmet için ayrı net sayfa; gerçek müşteri sorularını cevaplayan SSS; Organization, Service, FAQPage, Person (kurucu) schema; tek cümlelik net varlık tanımı; `llms.txt`; robots.txt'de GPTBot, PerplexityBot, ClaudeBot, Google-Extended engellenmemiş; tüm sayfalarda tutarlı isim/adres/iletişim.
- Test soruları: `reports/aeo-prompts.md`. Kullanıcı ChatGPT/Perplexity'de elle test edip sonucu yazar; değişimi orada tarihli takip et.
- Baz çizgisi 2026-12-07 (9 Google araması, 5 ChatGPT promptu, GSC marka dışı sorgular) aynı dosyada; yeniden ölçüm 2026-12-28 – 2027-01-04.
