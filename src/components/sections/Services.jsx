import { Link } from 'react-router-dom'
import useInView from '@/hooks/useInView'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import { GUIDE_PATH, whatsappHref } from '@/utils/leads'

// Mirrors the English services; the custom website is a separate one-off project.
const pillars = [
  {
    number: '01', accent: 'AI', rest: 'görünürlük',
    subtitle: 'ChatGPT, Perplexity, Gemini ve Google AI',
    description: 'Hasta yapay zekâya klinik sorduğunda adınızın geçip geçmediğini ölçer; asistanların dayandığı sayfaları, kayıtları ve schema işaretlemelerini düzeltiriz.',
    features: ['Aylık gerçek hasta soruları paneli', 'Rakip karşılaştırması', 'MedicalClinic, Physician, FAQPage schema', 'Google İşletme Profili ve dizin tutarlılığı'],
    href: '/hizmet/ai-gorunurluk', linkLabel: 'AI görünürlük nasıl çalışır',
  },
  {
    number: '02', accent: 'Dönüşüm', rest: 'optimizasyonu',
    subtitle: 'Ziyaretçiden randevu talebine',
    description: 'Her aramayı, WhatsApp mesajını ve formu ölçer; hastanın vazgeçtiği yerdeki butonu, formu ve metni iyileştiririz.',
    features: ['Sayfa bazında talep ölçümü', 'Aylık randevu yolculuğu incelemesi', 'Buton, form ve metin iyileştirmeleri', 'Önce/sonra karşılaştırması'],
    href: '/hizmet/donusum-optimizasyonu', linkLabel: 'Dönüşüm çalışmasını incele',
  },
  {
    number: '03', accent: 'Satış odaklı', rest: 'içerik',
    subtitle: 'Gerçek hasta sorularına net cevaplar',
    description: 'Hastaların sorduğu sorulardan yola çıkan, doktorunuzun onayladığı ve okuyanı bir sonraki adıma taşıyan tedavi sayfaları ve makaleler.',
    features: ['Tedavi sayfaları ve makaleler', 'Doktor onaylı tıbbi doğruluk', 'Her sayfada net bir sonraki adım', 'Yapay zekânın alıntılayabileceği cevaplar'],
    href: '/hizmet/satis-odakli-icerik', linkLabel: 'İçerik hizmetini incele',
  },
  {
    number: '04', accent: 'Uluslararası', rest: 'SEO ve backlink',
    subtitle: 'Hedef ülkede itibar',
    description: 'Hedef ülke ve dil için sayfa planı, doğru hreflang ve hastalarınızın ülkesindeki saygın sitelerden bahsedilme ve bağlantı.',
    features: ['Ülke ve dil bazında sayfa planı', 'Hreflang ve URL yapısı', 'Hedef ülkeden bağlantılar', 'Aylık bağlantı raporu'],
    href: '/hizmet/uluslararasi-seo-backlink', linkLabel: 'Uluslararası SEO\'yu incele',
  },
  {
    number: '05', accent: 'Size özel', rest: 'web sitesi',
    subtitle: 'Ayrı, tek seferlik proje',
    description: 'Mevcut siteniz sizi geride tutuyorsa hazır şablon kullanmadan, çok dilli ve randevu odaklı yeni bir site. Aylık planlara dahil değildir.',
    features: ['Hazır şablon yok', 'Mobil için kurgulanmış sayfalar', 'İlk günden schema ve ölçüm', 'Gerekirse çok dilli yapı'],
    href: '/hizmet/web-tasarim', linkLabel: 'Web sitesi projesini incele',
  },
]

const FIRST_MONTH = [
  '1. hafta: AI görünürlük baz raporu',
  '2. hafta: varlık ve schema düzeltmeleri',
  '3. hafta: hızlı dönüşüm düzeltmeleri',
  '4. hafta: ay sonu raporu ve 6 aylık plan',
]

function PillarCard({ pillar, index }) {
  return (
    <div
      className="reveal-3d group relative flex flex-col p-8 md:p-10 rounded-2xl border border-white/6 bg-white/[0.02] hover:bg-white/[0.04] hover:border-gold-500/25 transition-[border-color,background-color] duration-500"
      style={{ animationRange: `entry ${index * 6}% cover ${30 + index * 6}%` }}
    >
      <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500 font-medium mb-8">
        {pillar.number}
      </span>

      <h3 className="font-display font-bold text-3xl md:text-[2rem] tracking-tight leading-tight mb-2">
        <span className="text-gold-gradient">{pillar.accent}</span>
        <span className="text-white"> {pillar.rest}</span>
      </h3>
      <p className="text-xs tracking-[0.15em] uppercase text-white/55 mb-5">
        {pillar.subtitle}
      </p>

      <p className="text-white/60 text-sm leading-relaxed mb-6">
        {pillar.description}
      </p>

      <div className="w-full h-px bg-white/6 mb-6" />

      <ul className="space-y-3 mb-8">
        {pillar.features.map((feat) => (
          <li key={feat} className="flex items-start gap-3 text-sm text-white/65">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-1 flex-shrink-0" aria-hidden="true">
              <path d="M2.5 7l3 3 6-6" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {feat}
          </li>
        ))}
      </ul>

      {pillar.href && (
        <Link
          to={pillar.href}
          className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-gold-300 hover:text-gold-400 transition-colors duration-200"
        >
          {pillar.linkLabel}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  )
}

export default function Services() {
  const { ref, inView } = useInView()

  return (
    <section id="services" className="relative bg-black section-pad" data-lead-zone="services">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gold-500/3 blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-gold-600/3 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div
          ref={ref}
          className={`mb-16 transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'
          }`}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-gold-500" />
            <span className="text-xs tracking-[0.25em] uppercase text-gold-400 font-medium">
              Hizmetler
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display font-bold text-5xl md:text-6xl tracking-tight leading-tight">
              <span className="text-white">Önerilin,</span>
              <br />
              <span className="text-gold-gradient">randevuya dönüştürün.</span>
            </h2>

            <p className="text-white/60 text-sm leading-relaxed max-w-sm md:text-right">
              Diş, estetik ve saç ekimi klinikleri için: yapay zekâ asistanlarında önerilmeniz ve
              sitenize gelen hastanın randevu talebine dönüşmesi için çalışırız.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.number} pillar={pillar} index={i} />
          ))}
        </div>

        {/* First-month band: no public prices on purpose; monthly plans are proposed after the free month */}
        <div className="reveal-3d mt-6 relative overflow-hidden rounded-3xl border border-gold-500/25 bg-gradient-to-br from-surface-100 via-black to-surface-50 p-8 md:p-12">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gold-500/10 blur-[90px] pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 items-center">
            <div>
              <p className="text-xs tracking-[0.25em] uppercase text-gold-400 font-medium mb-4">Nasıl başlıyoruz</p>
              <p className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-tight mb-4">
                <span className="text-white">İlk ay</span>{' '}
                <span className="text-gold-gradient">ücretsiz</span>
              </p>
              <p className="text-white/65 text-sm leading-relaxed max-w-md">
                Hiçbir ödeme yapmadan önce ne bulduğumuzu, neyi değiştirdiğimizi ve neyin değiştiğini görürsünüz.
                Devam ederseniz kliniğinize özel aylık ücretle 6 aylık bir plan üzerinde anlaşırız; etmezseniz rapor ve
                düzeltmeler sizde kalır. Aynı anda en fazla 6 klinikle çalışıyoruz.
              </p>
            </div>

            <div>
              <ul className="space-y-3 mb-8">
                {FIRST_MONTH.map((d) => (
                  <li key={d} className="px-4 py-3 rounded-xl text-sm border border-white/10 bg-white/[0.03] text-white/75">{d}</li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappHref('Merhaba, kliniğim için ücretsiz ilk aya başvurmak istiyorum.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-lead-placement="first-month"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 h-14 px-6 rounded-full bg-gold-500 hover:bg-gold-400 text-black font-semibold transition-colors duration-200 active:scale-[0.98]"
                >
                  <WhatsAppIcon size={18} />
                  Ücretsiz ilk ayımı WhatsApp'tan iste
                </a>
                <Link
                  to={GUIDE_PATH}
                  data-lead-placement="first-month"
                  className="flex-1 inline-flex items-center justify-center h-14 px-6 rounded-full border border-white/20 hover:bg-white/5 text-white font-medium transition-colors duration-200 active:scale-[0.98]"
                >
                  Ücretsiz rehberi sayfasında incele
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
