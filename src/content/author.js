// Founder / author page (/en/author/cagatay-samet-macar). Rendered by
// src/pages/EnglishAuthor.jsx and prerendered by postbuild.mjs.
import { IDENTITY_EN, FOUNDER, KNOWS_ABOUT } from './identity.js'

const site = 'https://www.senninweb.com'
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

export const PERSON_ID = site + FOUNDER.path + '#person'

export const personJsonLd = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: FOUNDER.name,
  url: site + FOUNDER.path,
  image: site + FOUNDER.image,
  jobTitle: 'Founder',
  worksFor: { '@id': site },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Manisa Celal Bayar University' },
  knowsAbout: KNOWS_ABOUT,
  sameAs: [FOUNDER.linkedin, FOUNDER.github],
}

const bio = [
  'I founded SenninWeb in 2025. ' + IDENTITY_EN.replace(/^SenninWeb helps/, 'We help'),
  'In 2026 I went through 1,000 clinic websites. The same problems came up again and again: WhatsApp buttons that did not work for patients abroad, booking buttons that disappeared on mobile, treatment pages that answered none of the questions patients ask, and no way to tell which enquiries turned into booked consultations.',
  'I work with up to six clinics at a time. I start by measuring: the questions patients ask in ChatGPT, Perplexity and Google, and the enquiries the website already receives. Then I fix what stops a clinic from being named and from being contacted, and I measure again with the same questions.',
  'I studied at Manisa Celal Bayar University and build websites myself, so the fixes go straight into the site rather than into a slide deck. I work in English and Turkish.',
]

const writing = [
  ['How do I get my clinic recommended by ChatGPT?', '/en/blog/get-clinic-recommended-by-chatgpt'],
  ['Why is my clinic getting fewer WhatsApp enquiries?', '/en/blog/clinic-fewer-whatsapp-enquiries'],
  ['Why are my clinic’s ad leads not turning into bookings?', '/en/blog/clinic-ad-leads-not-turning-into-bookings'],
]

export const authorPage = {
  path: FOUNDER.path,
  title: 'Çağatay Samet Macar, Founder of SenninWeb | SenninWeb',
  description: 'Çağatay Samet Macar founded SenninWeb in 2025 to help private dental, aesthetic and hair transplant clinics get recommended by ChatGPT and Google, and turn website visitors into booked consultations.',
  bodyHtml: '<div class="clinic-blog" lang="en"><header><a href="/en">SenninWeb</a><a href="/en/blog">Guides</a></header><div class="clinic-blog-copy author-page">' +
    '<img src="' + FOUNDER.image + '" alt="Photo of Çağatay Samet Macar" width="176" height="176" class="author-photo">' +
    '<p class="byline">Founder, SenninWeb</p><h1>Çağatay Samet Macar</h1>' +
    bio.map(p => '<p>' + escape(p) + '</p>').join('') +
    '<h2>What I write about</h2><ul>' + writing.map(([t, h]) => '<li><a href="' + h + '">' + escape(t) + '</a></li>').join('') + '</ul>' +
    '<h2>Elsewhere</h2><p><a href="' + FOUNDER.linkedin + '" rel="me">LinkedIn</a> · <a href="' + FOUNDER.github + '" rel="me">GitHub</a></p>' +
    '<h2>Work with me</h2><p>If you run a private dental, aesthetic or hair transplant clinic, the first month is free. <a href="/en#contact">Go to the application form</a>.</p>' +
    '</div></div>',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: site + FOUNDER.path,
    name: 'Çağatay Samet Macar',
    inLanguage: 'en',
    mainEntity: personJsonLd,
  },
}

// Author box shown at the end of every English guide
export const authorBoxHtml = '<aside class="author-box" aria-label="About the author"><img src="' + FOUNDER.image + '" alt="" width="64" height="64" loading="lazy"><div><p><strong><a href="' + FOUNDER.path + '">Çağatay Samet Macar</a></strong>, founder of SenninWeb</p><p>' + escape(IDENTITY_EN) + '</p></div></aside>'
