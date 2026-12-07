import { blogContact } from './blogContact.js'
import { englishPosts } from '../data/englishPosts.js'
import { authorBoxHtml, PERSON_ID } from './author.js'

export const blogPath = '/en/blog'
export const articlePath = post => blogPath + '/' + post.slug
const site = 'https://www.senninweb.com'
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const dateLabel = iso => new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso))

const BLOG_TITLE = 'Guides for clinic owners: AI visibility and website conversion'
const BLOG_DESCRIPTION = 'Plain-English guides for private dental, aesthetic and hair transplant clinics: getting recommended by ChatGPT and Google, and turning website visitors into booked consultations.'
const CONTACT_LINE = 'If this is the priority for your clinic right now, <a href="/en#contact">tell me about it on the contact form</a> or email <a href="mailto:business@senninweb.com">business@senninweb.com</a>.'

const p = text => '<p>' + escape(text).replaceAll('\n', '<br>') + '</p>'

function sectionHtml(section) {
  return '<section><h2>' + escape(section.heading) + '</h2>' +
    section.paragraphs.map(p).join('') +
    (section.list ? '<ul>' + section.list.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul>' : '') +
    (section.after || []).map(p).join('') +
    (section.html || []).map(html => '<p>' + html + '</p>').join('') +
    (section.source ? '<p><a href="' + escape(section.source.url) + '">' + escape(section.source.label) + '</a></p>' : '') +
    '</section>'
}

function guideExtras(post) {
  if (!post.faqs) return '<footer><p>' + blogContact.en + '</p><a href="/en/blog">Back to the guides</a></footer>'
  const related = (post.related || []).map(slug => englishPosts.find(item => item.slug === slug)).filter(Boolean)
  return '<section class="guide-faq"><h2>Frequently asked questions</h2>' +
      post.faqs.map(([q, a]) => '<h3>' + escape(q) + '</h3>' + p(a)).join('') + '</section>' +
    (related.length ? '<section><h2>Read next</h2><ul>' + related.map(item => '<li><a href="' + articlePath(item) + '">' + escape(item.title) + '</a></li>').join('') + '</ul></section>' : '') +
    '<div class="guide-cta"><p><strong>' + escape(post.closing) + '</strong></p><p>' + CONTACT_LINE + '</p></div>' +
    authorBoxHtml +
    '<footer><a href="/en/blog">Back to the guides</a></footer>'
}

export function englishBlogPage(post) {
  const title = post?.title || BLOG_TITLE
  const description = post?.description || BLOG_DESCRIPTION
  const url = site + (post ? articlePath(post) : blogPath)
  const header = '<header><a href="/en">SenninWeb</a><a href="/en/blog">Guides</a></header>'
  const byline = post && '<p class="byline"><a href="/en/author/cagatay-samet-macar">' + escape(post.author) + '</a> · <time datetime="' + post.date + '">' + dateLabel(post.date) + '</time></p>'
  const article = post && '<article>' + byline + '<h1>' + escape(title) + '</h1>' +
    (post.answer ? post.answer.map((text, i) => '<p' + (i === 0 ? ' class="guide-answer"' : '') + '>' + escape(text) + '</p>').join('') : '') +
    post.sections.map(sectionHtml).join('') + guideExtras(post) + '</article>'
  const listing = () => '<h1>' + escape(title) + '</h1><p>' + escape(description) + '</p>' + englishPosts.map(item => '<article><time datetime="' + item.date + '">' + dateLabel(item.date) + '</time><h2><a href="' + articlePath(item) + '">' + escape(item.title) + '</a></h2><p>' + escape(item.description) + '</p></article>').join('')

  const author = { '@type': 'Person', '@id': PERSON_ID, name: 'Çağatay Samet Macar', url: site + '/en/author/cagatay-samet-macar' }
  const pageLd = {
    '@context': 'https://schema.org', '@type': post ? 'BlogPosting' : 'CollectionPage', url, name: title, description, inLanguage: 'en',
    ...(post
      ? { headline: title, datePublished: post.date, dateModified: post.dateModified || post.date, author, publisher: { '@id': site }, mainEntityOfPage: url, image: site + '/og-image.jpg' }
      : { hasPart: englishPosts.map(item => ({ '@type': 'BlogPosting', headline: item.title, url: site + articlePath(item) })) })
  }
  const faqLd = post?.faqs && {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: post.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
  return {
    title: title + ' | SenninWeb', description, url,
    bodyHtml: '<div class="clinic-blog" lang="en">' + header + '<div class="clinic-blog-copy">' + (article || listing()) + '</div></div>',
    jsonLd: faqLd ? [pageLd, faqLd] : pageLd,
  }
}
