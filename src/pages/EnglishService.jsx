import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { services, servicePath, serviceJsonLd, SITE_URL } from '../data/englishServices'
import ServicesMenu from '../components/ServicesMenu'
import useReleaseStaticBody from '../hooks/useReleaseStaticBody'

function setHead(selector, attr, value) {
  let node = document.head.querySelector(selector)
  if (!node) {
    node = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    const pairs = [...selector.matchAll(/\[([^=\]]+)="([^"]+)"\]/g)]
    pairs.forEach(([, key, val]) => node.setAttribute(key, val))
    document.head.appendChild(node)
  }
  node.setAttribute(attr, value)
  return node
}

export default function EnglishService() {
  const { slug } = useParams()
  const item = services.find(service => service.slug === slug)
  useReleaseStaticBody()
  useEffect(() => {
    document.documentElement.lang = 'en'
    document.title = (item?.name || 'Service not found') + ' | SenninWeb'
    if (!item) return
    const url = SITE_URL + servicePath(item)
    setHead('meta[name="description"]', 'content', item.description)
    setHead('link[rel="canonical"]', 'href', url)
    const links = [
      setHead('link[rel="alternate"][hreflang="en"]', 'href', url),
      setHead('link[rel="alternate"][hreflang="tr"]', 'href', SITE_URL + item.trPath),
      setHead('link[rel="alternate"][hreflang="x-default"]', 'href', url),
    ]
    return () => links.forEach(link => link.remove())
  }, [item])
  if (!item) return <section className="clinic-blog"><h1>Service not found</h1><a href="/en">English home</a></section>
  return <div className="clinic-blog en-service">
    <header><a href="/en">SenninWeb</a><ServicesMenu /><a href="/en/blog">Blog</a></header>
    <article className="clinic-blog-copy"><h1>{item.name}</h1><p className="service-lead">{item.lead}</p>
      {item.paragraphs.map(p => <p key={p}>{p}</p>)}
      {item.source && <p><a href={item.source[1]}>{item.source[0]}</a></p>}
      <section aria-labelledby="included-heading"><h2 id="included-heading">What’s included</h2>
        <ul>{item.included.map(text => <li key={text}>{text}</li>)}</ul>
      </section>
      <section aria-labelledby="measure-heading"><h2 id="measure-heading">How we measure it</h2><p>{item.measure}</p></section>
      <section aria-labelledby="faq-heading"><h2 id="faq-heading">Questions</h2>
        {item.faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
      </section>
      <section aria-labelledby="start-heading"><h2 id="start-heading">Start with a free first month</h2>
        <p>In 30 days you get an AI visibility baseline, enquiry tracking, structured data fixes and quick conversion fixes. No card, no contract for the first month. We work with up to six clinics at a time.</p>
        <a href="/en#contact" className="en-cta" data-lead-placement={'en-service-' + item.slug}>Apply for my free first month ↗</a>
      </section>
      <footer><nav aria-label="Other services">{services.filter(s => s !== item).map(s => <a href={servicePath(s)} key={s.slug}>{s.name}</a>)}</nav></footer>
    </article>
    {serviceJsonLd(item).map((ld, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />)}
  </div>
}
