import { englishGuides } from "./englishGuides.js"

// Guides first (newest), then the earlier articles.
export const englishPosts = [
  ...englishGuides,
  {
    slug: "english-clinic-website-international-patients",
    title: "Your Clinic Website Is in English. How Will International Patients Find You?",
    date: "2026-11-30",
    author: "Çağatay Samet Macar",
    description: "Once your English website goes live, follow a patient from their first search to a booked appointment. Where does the journey stop?",
    sections: [
      {
        heading: "What happens after translation?",
        paragraphs: ["“I need an English version of my website.” A doctor told me this recently. It got me thinking about what happens the morning after that English site goes live. A patient abroad can now read about your clinic. How will they come across it in the first place?"]
      },
      {
        heading: "Can patients find your clinic?",
        paragraphs: ["Imagine someone looking for a dentist in Dublin. They have a treatment in mind, but they’ve never heard your practice name. What would they type into Google? Open Search Console and look at the queries that bring people to your English treatment pages. Can you see the treatment and location patients would actually search for?"]
      },
      {
        heading: "What would make a visitor get in touch?",
        paragraphs: ["Now open one of those pages on your phone. If you were planning a trip for treatment, you might want to know who you’d see, what the first visit would involve and whether you could ask a question before booking a flight. Can you find those answers? When you’re ready to ask, can you reach the right person from that same page?"]
      },
      {
        heading: "What happens to an enquiry?",
        paragraphs: ["Try sending your reception team a test enquiry in English. Read the reply as a patient would. Do you know who will contact you, how to arrange a consultation and what you need to do next?", "Before increasing your marketing budget, look at one month of English-page visits, enquiries and booked consultations together. If people are already getting in touch, following a few enquiries through reception may tell you more than another month of traffic figures.", "Which is the bigger challenge for your clinic right now? Getting found, getting the first enquiry or turning that conversation into an appointment?"],
        source: { label: "Get the free guide, Attracting Patients from Abroad", url: "/en#free-book" }
      }
    ]
  },
  {
    "slug": "5-clinic-website-mistakes",
    "title": "5 Things Clinics Should Stop Doing to Get More Booked Appointments From Their Website",
    "date": "2026-11-19",
    "author": "Çağatay Samet Macar",
    "description": "Five changes to help patients understand your treatments, trust your practice and book an appointment on your clinic website.",
    "sections": [
      {
        "heading": "1. Stop Publishing Generic AI-Generated Content",
        "paragraphs": [
          "AI-generated content is not automatically bad. The problem begins when a clinic publishes generic, unedited content that could appear on almost any other website.",
          "If every practice in your area publishes the same article, you stop sounding distinctive and start blending in with everyone else. That gives potential patients little reason to trust or remember you.",
          "Google does not automatically penalise content simply because AI helped create it. Its systems are designed to prioritise helpful, reliable, people-first content. Use AI as a tool, but add your own clinical experience, original examples and expert perspective. Always fact-check the final copy before publishing."
        ],
        "source": {
          "label": "Google Search Central guidance on generative AI content",
          "url": "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content"
        }
      },
      {
        "heading": "2. Stop Using Generic H1 Headlines on Your Landing Page",
        "paragraphs": [
          "This is one of the most effective changes I have tested when helping clients generate more booked appointments.",
          "The H1 in your hero section should not be another vague headline such as:",
          "“Let’s create your smile.”\n“Welcome to a better relationship with your smile.”\n“Your new choice for quality dental care in [location].”",
          "You may be asking, “What is wrong with these headlines, Çağatay?”",
          "They all sound the same. They could belong to almost any dental practice.",
          "Instead, try asking a question that reflects a real patient concern. For example:",
          "“Are you struggling to smile with confidence?”\n“Are you tired of hiding your smile?”",
          "A specific question helps visitors recognise that you understand the problem they want to solve."
        ]
      },
      {
        "heading": "3. Stop Leaving Your Website Untouched",
        "paragraphs": [
          "A website is not a set-it-and-forget-it project. It needs regular attention if you want it to remain useful, trustworthy and visible.",
          "Publish content based on your clinical expertise: answer common patient questions, explain treatments clearly, share case studies where appropriate and keep important information up to date.",
          "An active website gives both potential patients and search engines more reasons to return."
        ]
      },
      {
        "heading": "4. Stop Making Your Calls to Action Hard to Find",
        "paragraphs": [
          "Do not let your call-to-action buttons disappear into the rest of the design. If the button uses the same colour and visual weight as everything around it, visitors may not realise that it is the next step.",
          "Use a high-contrast colour that fits your brand and makes the desired action immediately recognisable. Pair it with a clear label such as “Book a Consultation” or “Request an Appointment.”",
          "One of the most common conversion mistakes I see is a CTA that is difficult to notice—or not visible at all on mobile."
        ]
      },
      {
        "heading": "5. Stop Using a Website That Looks Like It Was Built in 2010",
        "paragraphs": [
          "An outdated template can make even an excellent clinic feel less credible. Patients often judge the quality and professionalism of a practice before they ever make contact, and the website plays a major role in that first impression.",
          "Work with a capable designer or agency to create a modern website that reflects your brand, explains your treatments clearly and makes booking easy. If your budget is limited, modern website tools can help—but the final result still needs thoughtful design, strong copy and a clear patient journey."
        ]
      }
    ]
  }
]
