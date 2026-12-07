import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import emailjs from "@emailjs/browser"
import useReleaseStaticBody from "@/hooks/useReleaseStaticBody"
import { EMAIL, whatsappHref, trackLead } from "@/utils/leads"
import { englishHero } from "@/content/englishHero"
import { EN_TITLE as TITLE, EN_DESCRIPTION as DESCRIPTION, firstMonth, faqItems } from "@/content/englishLanding"
import CoastPrint from "@/components/CoastPrint"
import ServicesMenu from "@/components/ServicesMenu"
import BrandWordmark from "@/components/layout/BrandWordmark"
import { services, servicePath } from "@/data/englishServices"
import LinkedinProfile from "@/components/LinkedinProfile"

const CANONICAL = "https://www.senninweb.com/en"
const WEEK_IMAGES = ["/images/en/irish-fog.webp", "/images/en/irish-water.webp", "/images/en/irish-hills.webp", "/images/en/irish-coast.webp"]

const clinicTypes = {
  dental: {
    label: "Dental",
    title: "Give patients a clear answer before they call",
    text: "Patients compare implants, veneers and aligners before they get in touch. We make sure AI assistants and your treatment pages give them a clear, accurate answer, and an easy way to book.",
  },
  aesthetics: {
    label: "Aesthetics",
    title: "Make your credentials easy to find",
    text: "Patients research practitioners and safety before they enquire. We make your credentials, procedures and aftercare easy for both patients and AI assistants to find.",
  },
  hair: {
    label: "Hair restoration",
    title: "Show up while patients compare",
    text: "Patients compare clinics across countries for months. We help you show up in those comparisons and turn research into a request for a private assessment.",
  },
  private: {
    label: "Private practice",
    title: "Be found for the care you provide",
    text: "Give each specialty a clear page that AI assistants can cite and patients can act on, without flattening your practice into a template.",
  },
}

const WA_APPLY = "Hello, I'd like to apply for a free first month for my clinic."

function updateMeta(selector, attr, value) {
  let node = document.head.querySelector(selector)
  if (!node) {
    node = document.createElement(selector.startsWith("link") ? "link" : "meta")
    const match = selector.match(/\[([^=]+)=\"([^\"]+)\"\]/)
    if (match) node.setAttribute(match[1], match[2])
    document.head.appendChild(node)
  }
  node.setAttribute(attr, value)
}

function ApplyForm() {
  const [form, setForm] = useState({ name: "", clinic: "", website: "", country: "", email: "", goal: "" })
  const [status, setStatus] = useState("idle")
  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const submit = async e => {
    e.preventDefault()
    setStatus("sending")
    try {
      await emailjs.send("service_fku436a", "template_h8x9ylc", {
        from_name: `${form.name} (EN free month)`,
        from_email: form.email,
        phone: "Not given",
        q1: `Clinic: ${form.clinic}`,
        q2: `Website: ${form.website || "Not given"}`,
        q3: `Country: ${form.country}`,
        q4: form.goal || "Not given",
      }, "xx85OmC9vAmhoFav0")
      setStatus("sent")
      trackLead("form", "en-apply")
    } catch (err) {
      console.error("EmailJS error:", err)
      setStatus("error")
    }
  }
  if (status === "sent") return <div role="status" className="en-apply-done">
    <h3 className="font-display text-3xl">Thank you. Your application has reached us.</h3>
    <p className="mt-3 text-white/75">We reply within one business day by email.</p>
  </div>
  const field = (name, label, props = {}) => <label className="en-field"><span>{label}</span><input name={name} value={form[name]} onChange={change} {...props} /></label>
  return <form onSubmit={submit} className="en-apply-form" aria-label="Apply for a free first month">
    {field("name", "Your name", { required: true, autoComplete: "name" })}
    {field("clinic", "Clinic name", { required: true, autoComplete: "organization" })}
    {field("website", "Clinic website", { type: "url", placeholder: "https://", autoComplete: "url" })}
    {field("country", "Country", { required: true, autoComplete: "country-name" })}
    {field("email", "Email", { type: "email", required: true, autoComplete: "email" })}
    <label className="en-field en-field--wide"><span>What would you like more of? (optional)</span>
      <textarea name="goal" rows="3" value={form.goal} onChange={change} placeholder="For example: implant enquiries from the UK" />
    </label>
    <button type="submit" className="en-cta" disabled={status === "sending"}>{status === "sending" ? "Sending your application…" : "Send my application"}</button>
    {status === "error" && <p role="alert" className="text-sm">Something went wrong. Please email <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a> instead.</p>}
    <p className="text-sm text-white/65">We reply within one business day. We only use these details to answer your application.</p>
  </form>
}

export default function EnglishLanding() {
  const [clinicType, setClinicType] = useState("dental")
  const [bookDownloaded, setBookDownloaded] = useState(false)
  useReleaseStaticBody(true)

  useEffect(() => {
    const previousLang = document.documentElement.lang
    const previousTitle = document.title
    document.body.classList.add("en-page")
    document.documentElement.lang = "en"
    document.title = TITLE
    updateMeta('meta[name="description"]', "content", DESCRIPTION)
    updateMeta('meta[name="robots"]', "content", "index, follow")
    updateMeta('meta[property="og:title"]', "content", TITLE)
    updateMeta('meta[property="og:description"]', "content", DESCRIPTION)
    updateMeta('meta[property="og:type"]', "content", "website")
    updateMeta('meta[property="og:url"]', "content", CANONICAL)
    updateMeta('meta[name="twitter:card"]', "content", "summary_large_image")
    updateMeta('link[rel="canonical"]', "href", CANONICAL)

    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(link => link.remove())
    const alternates = [
      ["en", CANONICAL],
      ["tr", "https://www.senninweb.com/"],
      ["x-default", "https://www.senninweb.com/"],
    ].map(([language, href]) => {
      const link = document.createElement("link")
      link.rel = "alternate"
      link.hreflang = language
      link.href = href
      document.head.appendChild(link)
      return link
    })

    return () => {
      document.body.classList.remove("en-page")
      document.documentElement.lang = previousLang || "tr"
      document.title = previousTitle
      alternates.forEach(link => link.remove())
    }
  }, [])

  const selected = clinicTypes[clinicType]
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "SenninWeb",
      url: CANONICAL,
      description: DESCRIPTION,
      parentOrganization: { "@id": "https://www.senninweb.com" },
      founder: { "@type": "Person", "@id": "https://www.senninweb.com/en/author/cagatay-samet-macar#person", name: "Çağatay Samet Macar", url: "https://www.senninweb.com/en/author/cagatay-samet-macar" },
      areaServed: ["United Kingdom", "Ireland", "European Union", "United Arab Emirates", "United States", "Turkey"].map(name => ({ "@type": "Place", name })),
      availableLanguage: ["English", "Turkish"],
      serviceType: services.map(s => s.name),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ]

  return (
    <div className="en-landing bg-[#080808] text-white overflow-hidden">
      {jsonLd.map((ld, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />)}

      <header className="fixed inset-x-0 top-0 z-40 px-5 md:px-12 py-4 bg-black/90 backdrop-blur-xl border-b border-white/10 flex items-center justify-between">
        <Link to="/en" className="flex items-center gap-3 group" aria-label="SenninWeb English home">
          <BrandWordmark />
        </Link>
        <nav className="hidden lg:flex items-center gap-8 text-sm text-white/85" aria-label="English navigation">
          <ServicesMenu />
          <a href="#first-month" className="hover:text-white">First month</a>
          <a href="/en/blog" className="hover:text-white">Blog</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
          <a href="#contact" className="en-cta" data-lead-placement="en-nav">Apply for a free month</a>
          <Link to="/" lang="tr" className="hover:text-white">TR</Link>
        </nav>
        <div className="lg:hidden flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-sm">
          <ServicesMenu />
          <a href="#contact" className="en-cta" data-lead-placement="en-nav">Apply</a>
          <Link to="/" lang="tr" className="text-white/75">TR</Link>
        </div>
      </header>

      <div dangerouslySetInnerHTML={{ __html: englishHero }} />

      <section id="services" className="bg-surface-100 text-white px-5 md:px-12 py-28 md:py-44 en-reveal" aria-labelledby="services-heading">
        <h2 id="services-heading" className="font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.92] tracking-[-0.05em] max-w-[14ch]">What we do</h2>
        <div className="mt-16 grid md:grid-cols-2 gap-x-12 gap-y-10 max-w-6xl">
          {services.map(item => (
            <article key={item.slug} className="border-t border-white/15 pt-6">
              <h3 className="font-display text-2xl md:text-3xl tracking-[-0.03em]">
                {item.name}{item.slug === "unique-website-design" && <span className="ml-3 align-middle text-xs uppercase tracking-widest text-white/60">Separate project</span>}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-white/75">{item.description}</p>
              <a href={servicePath(item)} className="mt-5 inline-block underline underline-offset-4">Read how {item.name} works ↗</a>
            </article>
          ))}
        </div>
      </section>

      <section id="first-month" className="py-28 md:py-44 bg-[#080808] en-reveal" aria-labelledby="first-month-heading">
        <div className="px-5 md:px-12 mb-16 md:mb-24 grid md:grid-cols-12 gap-8 items-end">
          <h2 id="first-month-heading" className="md:col-span-7 font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.94] tracking-[-0.05em] text-balance">Your first 30 days, free</h2>
          <p className="md:col-start-9 md:col-span-4 text-lg leading-relaxed text-white/70">Before you pay anything, you see what we found, what we changed and what moved.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5 px-5 md:px-12 max-w-screen-2xl mx-auto">
          {firstMonth.map(([week, work, result], i) => (
            <article key={week} className="relative rounded-3xl border border-white/10 min-h-[340px] flex items-end overflow-hidden group">
              <img src={WEEK_IMAGES[i]} alt="" className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.025] transition duration-700" width="1200" height="900" loading="lazy" />
              <div className="absolute inset-0 bg-black/65" />
              <div className="relative z-10 p-6 md:p-10 w-full">
                <h3 className="font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-none tracking-[-0.05em]">{week}</h3>
                <p className="mt-5 text-lg leading-relaxed max-w-lg">{work}</p>
                <p className="mt-4 text-base font-semibold text-[#dec7ff]">You get: {result}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="px-5 md:px-12 mt-14 max-w-3xl">
          <p className="text-lg leading-relaxed text-white/75">AI visibility and links usually take two to three months to show their full effect. We tell you what changed and what hasn’t yet.</p>
          <h3 className="mt-12 font-display text-3xl md:text-4xl tracking-[-0.03em]">After the first month</h3>
          <p className="mt-4 text-lg leading-relaxed text-white/75">If you want to continue, we agree a six-month plan with a monthly fee tailored to your clinic: the markets you target, the number of treatments and the work involved. If you don’t, you pay nothing, and the report and fixes stay with you.</p>
          <a href="#contact" className="en-cta mt-8" data-lead-placement="en-first-month">Apply for my free first month</a>
        </div>
      </section>

      <section className="bg-surface-100 text-white px-5 md:px-12 py-28 md:py-44 en-reveal" aria-labelledby="clinics-heading">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 id="clinics-heading" className="font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.92] tracking-[-0.05em] text-balance">Built for private clinics</h2>
          </div>
          <div className="lg:col-start-7 lg:col-span-6">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose a clinic type">
              {Object.entries(clinicTypes).map(([key, item]) => (
                <button key={key} type="button" role="tab" aria-selected={clinicType === key} onClick={() => setClinicType(key)} className={`rounded-full px-4 py-3 text-sm font-semibold transition-colors ${clinicType === key ? "bg-gold-500 text-black" : "bg-white/5 text-white/75 hover:bg-white/10"}`}>
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-12 min-h-[210px]" role="tabpanel">
              <h3 className="font-display text-3xl md:text-5xl leading-tight tracking-[-0.035em] max-w-[18ch]">{selected.title}</h3>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{selected.text}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 md:px-12 py-24 md:py-36 bg-[#080808] text-white" aria-labelledby="clinic-demo-heading">
        <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest mb-6">See how we build for clinics</p>
            <h2 id="clinic-demo-heading" className="font-display text-[clamp(2.8rem,5vw,5.5rem)] leading-[0.96] tracking-[-0.045em]">A calmer path to the first enquiry.</h2>
            <p className="mt-7 text-lg leading-relaxed max-w-lg">Meet Luma Dental Studio: an original dental website concept with treatment galleries, illustrative smile stories, sample fees and a simple consultation journey.</p>
            <a href="/demo/dental/" className="en-cta mt-8">Open the dental demo <span aria-hidden="true">↗</span></a>
            <p className="mt-4 text-xs text-white/65">Fictional clinic · Sample content · No real bookings</p>
          </div>
          <a href="/demo/dental/" aria-label="Open the Luma Dental Studio demo website" className="block relative rounded-3xl overflow-hidden">
            <img src="/demo/dental/assets/clinic.webp" alt="Bright dental studio illustrating the Luma website concept" loading="lazy" width="1200" height="900" className="w-full aspect-[4/3] object-cover" />
            <span className="absolute bottom-5 left-5 bg-white text-[#132b39] px-5 py-3 text-xl font-semibold">✳ luma / Dental Studio</span>
          </a>
        </div>
      </section>

      <section id="about" className="studio-about" aria-labelledby="studio-about-heading">
        <figure className="studio-print"><img src="/images/en/cagatay-ink.webp" width="720" height="815" loading="lazy" alt="Ink illustration of Çağatay Samet Macar" /></figure>
        <div><img src="/images/cagatay-macar-biometrik.webp" alt="Photo of Çağatay Samet Macar, founder of SenninWeb" width="176" height="176" loading="lazy" className="studio-photo" /><p className="studio-byline">About the founder</p>
          <h2 id="studio-about-heading">Çağatay<br />Samet Macar</h2>
          <p>I founded SenninWeb in 2025. When I look at a clinic website, I start with a patient’s first question. Would an AI assistant mention this clinic? Can the patient find the treatment they need, see who will care for them and book from their phone?</p>
          <p>I work with up to six clinics at a time, from the first search to the conversation with reception.</p>
          <p><a href="/en/author/cagatay-samet-macar" className="en-text-link">Read the founder page</a></p>
          <LinkedinProfile />
        </div>
      </section>

      <section id="free-book" aria-labelledby="free-book-title" className="px-5 md:px-12 py-20 md:py-28 bg-surface-100 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img src="/images/en/patient-enquiry-playbook.webp" alt="Attracting Patients from Abroad - Guide 2026 by SenninWeb" width="595" height="842" loading="lazy" className="w-full max-w-[280px] mx-auto shadow-xl" />
          <div>
            <p className="text-sm font-semibold mb-4">FREE E-BOOK · 15 PAGES · NO EMAIL REQUIRED</p>
            <h2 id="free-book-title" className="font-display text-4xl md:text-5xl leading-tight tracking-tight">Attracting Patients from Abroad</h2>
            <p className="mt-5 text-lg leading-relaxed">Not ready to apply yet? Start with our guide: a 90-day roadmap and a 25-point checklist. It is the English translation of our original guide, so examples and legal references keep their Turkish context.</p>
            <a href="/rehber/patient-enquiry-playbook.pdf" download onClick={() => { setBookDownloaded(true); trackLead('guide_download', 'en-free-book') }} className="en-cta mt-8">Download the free e-book (PDF)</a>
            {bookDownloaded && <div role="status" className="mt-8 border-t border-white/15 pt-6">
              <h3 className="font-display text-2xl">Your download has started.</h3>
              <p className="mt-3 leading-relaxed">When you are ready, apply for a free first month and we will start with your clinic’s AI visibility baseline.</p>
              <a href="#contact" className="en-cta mt-5" data-lead-placement="en-book-success">Apply for my free first month</a>
            </div>}
          </div>
        </div>
      </section>

      <section id="faq" className="px-5 md:px-12 py-28 md:py-48 bg-[#121212] en-reveal" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="font-display text-[clamp(3rem,6vw,6rem)] leading-[0.92] tracking-[-0.05em] max-w-[12ch]">Before we begin</h2>
        <div className="mt-20 md:ml-[34%] max-w-3xl space-y-8">
          {faqItems.map(([question, answer]) => (
            <details key={question} className="group open:bg-[#1c1c1c] open:px-6 open:py-5 transition-[background-color,padding]">
              <summary className="cursor-pointer list-none text-xl md:text-2xl font-medium flex justify-between gap-6 min-h-[44px] items-center">
                {question}<span className="text-[#D97706] group-open:rotate-45 transition-transform text-3xl font-light" aria-hidden="true">+</span>
              </summary>
              <p className="mt-5 text-base md:text-lg leading-relaxed text-white/70 max-w-[52ch]">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer id="contact" className="bg-black border-t border-white/10 text-white px-5 md:px-12 py-16 md:py-24 en-reveal" aria-labelledby="contact-heading">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 id="contact-heading" className="font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.92] tracking-[-0.05em]">Apply for a free first month</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/75">Tell us about your clinic and the market you want to reach. We work with up to six clinics at a time.</p>
            <div className="mt-10 flex flex-col items-start gap-4">
              <a href={whatsappHref(WA_APPLY)} target="_blank" rel="noopener noreferrer" data-lead-placement="en-contact-whatsapp" className="en-cta">Apply on WhatsApp</a>
              <a href={`mailto:${EMAIL}?subject=Free%20first%20month%20application`} data-lead-placement="en-contact-email" className="underline underline-offset-4">Email your application to {EMAIL}</a>
            </div>
          </div>
          <div className="lg:col-start-7 lg:col-span-6"><ApplyForm /></div>
        </div>
        <CoastPrint />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 text-base">
          <div>
            <p>Working with clinics in the UK, Ireland, Europe, the Gulf and the US</p>
            <LinkedinProfile />
            <Link to="/" lang="tr" className="mt-2 inline-block underline underline-offset-4">Türkçe sayfaya geç</Link>
          </div>
          <div className="md:text-right text-sm max-w-2xl">
            <p>Photography: Ivan Slade, Aleksi Tappura, Jonathan Bean and Francesco Gallarotti via Lorem Picsum.</p>
            <p className="mt-2">© 2026 SenninWeb</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
