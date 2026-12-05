// English service pages. Plain data so postbuild.mjs can prerender them.
// `trPath` pairs each page with its Turkish equivalent for hreflang.
export const services = [
  {
    slug: 'ai-visibility', name: 'AI Visibility', trPath: '/hizmet/ai-gorunurluk',
    lead: 'When someone asks ChatGPT to recommend a clinic near them, does yours come up?',
    description: 'Find out what ChatGPT, Perplexity, Gemini and Google AI Overviews say about your clinic, then fix the pages, listings and structured data they rely on.',
    paragraphs: [
      'People ask ChatGPT, Claude, Gemini and Perplexity for recommendations every day. A mention at just the right moment can introduce your practice to someone who is already looking for care. By July 2025, more than 700 million people were using ChatGPT each week.',
      'Try it yourself. Ask ChatGPT, “Which clinic in my area would you recommend for a dental cleaning?” Give it your town and read the answer. Does it mention your practice? What does it say about the clinics it recommends?',
      'We look at what assistants can find about your clinic, check it against the care you actually offer and update the pages and listings where the picture is incomplete. Then we ask the same questions again and track what changes.'
    ],
    included: [
      'A monthly panel of real patient questions, asked in ChatGPT, Perplexity, Gemini and Google AI Overviews',
      'A comparison with the clinics that are recommended instead of you',
      'Structured data for your clinic, practitioners and FAQs (MedicalClinic, Physician, FAQPage)',
      'Google Business Profile and directory listings with a consistent name, address and phone number',
      'Clear answers to common patient questions on the pages you already have',
      'An llms.txt file that tells AI crawlers what your clinic offers',
    ],
    measure: 'The share of tested questions in which your clinic is mentioned or recommended, compared month by month, with screenshots.',
    faqs: [
      ['How long does it take to appear in AI answers?', 'Assistants that search the web, such as Perplexity and ChatGPT search, can pick up changes within weeks. Answers based on wider reputation usually take two to three months or more. We report what changed and what has not changed yet.'],
      ['Can you guarantee that ChatGPT will recommend us?', 'No. Nobody controls what an AI assistant recommends. We improve the information assistants rely on and measure the result with the same questions every month.'],
      ['Which questions do you test?', 'Questions your patients would actually ask, such as treatment, location and comparison questions, agreed with you in the first week.'],
    ],
    source: ['OpenAI research on ChatGPT usage', 'https://cdn.openai.com/pdf/a253471f-8260-40c6-a2cc-aa93fe9f142e/economic-research-chatgpt-usage-paper.pdf'],
    cta: 'Discuss my clinic’s AI visibility'
  },
  {
    slug: 'cro-updates', name: 'Website Conversion (CRO)', trPath: '/hizmet/donusum-optimizasyonu',
    lead: 'Plenty of visitors and clicks, but fewer appointment requests than you expected?',
    description: 'Measure every call, WhatsApp message and form, then improve the buttons, forms and wording where patients drop off.',
    paragraphs: [
      'Do visitors click “Book an appointment” and leave before they finish the form? Or are you still wondering how many people click that button in the first place?',
      'That’s where conversion rate optimisation (CRO) comes in. We set up measurement for the steps that matter, from the first click to a completed enquiry. If people can’t spot the booking button on a phone, we change its position, contrast and wording. If they leave halfway through the form, we look at what you’re asking them to do.',
      'Sometimes the button is easy to find and the patient still hesitates. We work on the words around it, too. Can someone tell how you can help with their particular concern and what will happen once they get in touch?'
    ],
    included: [
      'Tracking for calls, WhatsApp messages and form submissions, by page',
      'A monthly review of the booking journey on mobile and desktop',
      'Changes to buttons, forms, page order and wording where patients drop off',
      'Before-and-after comparisons for every change',
    ],
    measure: 'Tracked enquiries and the enquiry rate of each page, before and after each change.',
    faqs: [
      ['Do we need a new website for this?', 'Usually not. We work on your existing site. If the site itself is the obstacle, we can quote a new one as a separate project.'],
      ['What if we cannot edit our website ourselves?', 'We make the changes for you, or work with your web developer if your platform requires it.'],
      ['Do you answer patient enquiries?', 'No. Your team stays in charge of patient conversations. We make sure enquiries reach you and that you can see where they came from.'],
    ],
    cta: 'Review my booking journey'
  },
  {
    slug: 'copywriting-that-sells', name: 'Copywriting That Sells', trPath: '/hizmet/satis-odakli-icerik',
    lead: 'Patients read your articles. What makes them want to get in touch?',
    description: 'Treatment pages and articles that answer real patient questions and give the reader a natural next step.',
    paragraphs: [
      'You put time into publishing blog posts. People read them, get to the end and leave without booking an appointment or asking a question. What did they need to hear before they felt ready to contact you?',
      'We write those pages for you. We start with a question your patients actually ask, explain the answer in everyday language and give the reader a natural way to carry on the conversation with your team.',
      'Clear answers also help AI assistants. When a page answers a patient question directly, it is easier to quote and cite.'
    ],
    included: [
      'Treatment pages and articles built on questions your patients ask',
      'Plain language, reviewed with your clinicians for accuracy',
      'One clear next step on every page',
      'Updates to existing pages that attract visitors but few enquiries',
    ],
    measure: 'Enquiries started from each page, and how often the page is cited in AI answers.',
    faqs: [
      ['Who checks the medical accuracy?', 'Your clinicians. We write, they review, and nothing is published without their approval.'],
      ['Do you write in languages other than English?', 'We write in English and Turkish. For other languages we work with native-speaking writers and you approve every page.'],
      ['How many pages a month?', 'It depends on the plan we agree after the first month. We prefer fewer pages that answer real questions well.'],
    ],
    cta: 'Talk about my clinic’s copy'
  },
  {
    slug: 'international-seo-link-building', name: 'International SEO & Link Building', trPath: '/hizmet/uluslararasi-seo-backlink',
    lead: 'Search engines and AI assistants trust clinics that respected sites in their patients’ countries talk about.',
    description: 'Target-country search plans, hreflang and links from respected sites in the countries you want patients from.',
    paragraphs: [
      'A patient in London searches “dental implants cost”. A patient in Düsseldorf searches in German. If your clinic wants those patients, it needs pages in their language and a reputation in their country.',
      'We plan pages for each target country and language, set up hreflang correctly and earn mentions and links from relevant health, travel and local sites there. We do not buy bulk link packages. In healthcare, poor links do more harm than good.',
      'Links take time. The first effects usually appear after two to three months and keep building from there.'
    ],
    included: [
      'Keyword and page plan for each target country and language',
      'Hreflang and URL structure for multilingual sites',
      'Mentions and links from relevant sites in target countries',
      'A monthly link report: where each link came from and why',
    ],
    measure: 'New referring sites by country, and rankings for your target treatment searches.',
    faqs: [
      ['How many countries should we start with?', 'One main country and, at most, one secondary country. We add more once the first market is moving.'],
      ['Do you buy links?', 'We do not buy bulk link packages. Any paid placement, such as a sponsored article, is agreed with you in advance and reported.'],
      ['How is this priced?', 'Link building is part of our most comprehensive plan. The scope depends on your markets and the competition in them, and is set out in your proposal.'],
    ],
    cta: 'Plan my target markets'
  },
  {
    slug: 'unique-website-design', name: 'Unique Website Design', trPath: '/hizmet/web-tasarim',
    lead: 'If you covered up the logo, could a patient tell your website from the clinic down the road?',
    description: 'A custom website that shows patients what makes your practice distinctive and makes it easy to book. A separate one-off project.',
    paragraphs: [
      'Does your website look almost exactly like the other clinics in your area? Does the design feel like it belongs in 2010? You might deliver excellent care and still feel that the first thing patients see online barely does it justice.',
      '“We’re the best.” “We offer the highest quality.” “We really care about our patients.” I can almost hear you saying it. Guess what the clinic around the corner is saying? Exactly.',
      'Good design gives patients something they can see for themselves. We build around your people, your practice and the way you explain care. From the first screen to the booking button, the site should feel like a visit to your clinic.'
    ],
    included: [
      'A design made for your clinic, with no templates',
      'Treatment, practitioner and contact pages built for mobile',
      'Structured data, speed and enquiry tracking from day one',
      'Multilingual structure if you serve patients from other countries',
    ],
    measure: 'Page speed, tracked enquiries and enquiry rate compared with your previous site.',
    faqs: [
      ['Is the website part of the monthly plans?', 'No. A new website is a separate, one-off project. We quote it on its own after we understand your clinic.'],
      ['Do we need a new website to work with you?', 'No. Most clinics start with AI visibility and conversion work on their existing site.'],
      ['Can we keep our brand?', 'Yes. We can keep your identity and rebuild the site around clearer treatment information and a more direct enquiry path.'],
    ],
    cta: 'Discuss my website design'
  }
]
export const servicePath = item => '/en/services/' + item.slug

export const SITE_URL = 'https://www.senninweb.com'

export function serviceJsonLd(item) {
  const url = SITE_URL + servicePath(item)
  return [
    {
      '@context': 'https://schema.org', '@type': 'Service', name: item.name, description: item.description, url,
      provider: { '@id': SITE_URL }, areaServed: 'Worldwide',
      audience: { '@type': 'BusinessAudience', name: 'Private dental, aesthetic and hair restoration clinics' },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: item.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ]
}
