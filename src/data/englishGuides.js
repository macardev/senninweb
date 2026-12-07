// English guides adapted from Çağatay's LinkedIn carousels (2026-12-07).
// Same shape as englishPosts.js plus: answer (direct answer under the H1),
// faqs (FAQPage schema), related (internal links) and closing (question + contact).
// Paragraphs flagged html: true are trusted in-repo markup (internal links only).

export const englishGuides = [
  {
    slug: "get-clinic-recommended-by-chatgpt",
    title: "How Do I Get My Clinic Recommended by ChatGPT?",
    date: "2026-12-07",
    author: "Çağatay Samet Macar",
    description: "ChatGPT does not pick clinics at random. It recommends the clinics it understands best. Here is what it reads, and what to fix first on your clinic website.",
    carousel: "Why ChatGPT recommends your competitor, not you",
    answer: [
      "ChatGPT recommends the clinics it understands best, not the clinics that are best. It reads pages that answer the questions a patient would ask, and it checks whether your reviews and listings say the same things about you as your website does.",
      "To get recommended, give it something to read: a page for every treatment, clear answers to real patient questions, and a page that shows who does the treatment and why they are qualified. Then make sure every listing tells the same story.",
    ],
    sections: [
      {
        heading: "Why does ChatGPT recommend my competitor and not me?",
        paragraphs: [
          "It is 11pm. You type into ChatGPT: “Best dental implant clinic near me.” Your competitor shows up. You don’t.",
          "The first thought most owners have is that AI just picks at random. It doesn’t. It reads. When a patient asks for a clinic, the assistant looks for sources that describe clinics, treatments and locations clearly enough to answer the question with confidence. If your competitor’s website, reviews and listings give it that and yours don’t, your competitor gets named.",
          "That is why a clinic with excellent results can be invisible, while a clinic with an average reputation and a well-organised website is named again and again. AI doesn’t choose the best clinic. It chooses the clinic it understands best.",
        ],
      },
      {
        heading: "What does ChatGPT actually read about a clinic?",
        paragraphs: [
          "Most clinic websites give it a nice homepage and almost nothing to read. A slider, a slogan, a list of treatments with one line each, and a contact form. A patient can’t learn much from that, and neither can an AI assistant.",
          "When I go through clinic websites, the ones that get named tend to have the same three things in place:",
        ],
        list: [
          "A page for every treatment. Implants, veneers, Invisalign and whitening each get their own page, not a shared “Treatments” page. Each page says what the treatment is, who it suits, what happens at each visit, how long recovery takes and what affects the price.",
          "Clear answers to real patient questions. Patients ask “Does it hurt?”, “How many visits?”, “Can I fly home the next day?”, “What if something goes wrong after I leave?”. If your site answers these in plain words, an assistant has something to quote.",
          "Who does the treatment, and why they are qualified. The dentist’s or surgeon’s name, training, years of experience and memberships, on a page of their own and linked from every treatment they perform.",
        ],
      },
      {
        heading: "Do reviews and listings matter as much as the website?",
        paragraphs: [
          "Yes. The assistant compares what different sources say. If your website says you specialise in hair transplants, your Google Business Profile lists you as a beauty salon and your reviews mostly mention teeth whitening, it has three different stories and no clear answer.",
          "Check the places a patient, or an AI, would look: your Google Business Profile category and description, the clinic directories you are listed in, your social profiles and the words patients use in their reviews. The name, address, phone number and main treatments should match your website exactly.",
          "Reviews help most when they are specific. “Great clinic” says little. A review such as “I had two implants with Dr. [name], the second visit was four months later and the WhatsApp replies were fast” tells the assistant what you do, who does it and how the process works.",
        ],
      },
      {
        heading: "What should I fix first?",
        paragraphs: [
          "Start where the gap is biggest. For most clinics that is the treatment pages, because without them there is nothing for an assistant to recommend you for.",
        ],
        list: [
          "Pick your two or three most profitable treatments and give each one a full page that answers the questions patients ask before booking.",
          "Write a page for each clinician who performs them, and link the treatment pages to it.",
          "Bring your Google Business Profile and directory listings in line with your website: same name, same address, same phone number, same main treatments.",
          "Add structured data (MedicalClinic, Physician and FAQPage schema) so the facts on those pages are also machine-readable.",
        ],
        html: [
          'If you want to see how we approach this for clinics, the <a href="/en/services/ai-visibility">AI visibility</a> page walks through it step by step.',
        ],
      },
      {
        heading: "How can I check whether my clinic shows up?",
        paragraphs: [
          "Ask ChatGPT the question your next patient will ask. Not your clinic name, but the treatment and the place: “Who is the best clinic for dental implants in Manchester?” or “Where can I get a hair transplant in Istanbul if I live in the UK?”. Ask Perplexity and Google too, and look at the AI Overview at the top of the results.",
          "Write down the questions, the date and which clinics are named. Ask the same questions again in a month. That list is your baseline. Without it you can’t tell whether anything you changed made a difference.",
          "One more thing to check while you are there: when a patient does find you, can they get in touch from their phone? Being recommended only helps if the WhatsApp button, the phone number and the booking form work when a patient taps them.",
        ],
        html: [
          'I wrote about that in <a href="/en/blog/clinic-fewer-whatsapp-enquiries">Why is my clinic getting fewer WhatsApp enquiries?</a>',
        ],
      },
    ],
    faqs: [
      ["Can I pay to be recommended by ChatGPT?", "No. ChatGPT’s answers are not sold as ad placements. What you can do is make your clinic easy to understand: treatment pages, answers to patient questions, clinician pages and consistent listings."],
      ["How long does it take for ChatGPT to start recommending my clinic?", "It varies. Assistants that search the web can pick up new pages within weeks, while other sources change more slowly. Measure with the same questions every month rather than expecting a fixed date."],
      ["Does an llms.txt file get my clinic recommended?", "Not on its own. It can help an assistant find your main pages, but it does not replace pages that answer patient questions. Write the pages first."],
      ["Is this different from SEO?", "It overlaps. Clear treatment pages, clinician pages and consistent listings help both Google rankings and AI answers. The difference is in how you measure it: you ask the questions patients ask and record whether your clinic is named."],
    ],
    related: ["clinic-fewer-whatsapp-enquiries", "clinic-ad-leads-not-turning-into-bookings"],
    closing: "Ask ChatGPT the question your next patient will ask. Do you show up?",
  },
  {
    slug: "clinic-fewer-whatsapp-enquiries",
    title: "Why Is My Clinic Getting Fewer WhatsApp Enquiries?",
    date: "2026-12-07",
    author: "Çağatay Samet Macar",
    description: "A quiet weekend is not always a slow season. On many clinic websites the WhatsApp button doesn’t work for patients abroad. Here is a 10-minute test to find out.",
    carousel: "The Broken Door Test",
    answer: [
      "Sometimes it is a slow season. But often the WhatsApp button on your website is broken for some patients, most commonly because the link has no country code, so a patient abroad taps it and nothing happens.",
      "Nobody tells you when this happens. Patients just open the next clinic’s tab. A 10-minute test from your phone, and from a friend’s phone abroad, will tell you whether your quiet week is an empty street or a broken door.",
    ],
    sections: [
      {
        heading: "Is it really a slow season?",
        paragraphs: [
          "Monday, 9am. Your coordinator says: “Only three WhatsApp messages this weekend.” And you think: it’s a slow season.",
          "Maybe. But this year I went through 1,000 clinic websites, and on a surprising number of them the WhatsApp button didn’t work for patients abroad. No country code. The patient taps. Nothing happens.",
          "Nobody complains. Nobody tells you. They just open the next clinic’s tab. The silence looks like a slow season. It’s a broken door.",
        ],
      },
      {
        heading: "Why does the WhatsApp button stop working for patients abroad?",
        paragraphs: [
          "A WhatsApp link needs the full international number: the country code first, without the leading zero, plus signs, spaces or brackets. A link written with a local number can look fine when you test it from inside your own country and still fail for a patient in London or Dublin, because WhatsApp can’t tell which country the number belongs to.",
          "Other ways the door breaks are just as quiet:",
        ],
        list: [
          "The button opens WhatsApp Web on a desktop browser where the patient isn’t logged in, and they give up.",
          "The number on the button belongs to an old phone, or to a staff member who has left.",
          "The pre-filled message is in a language the patient doesn’t speak, or it is so long that they delete it and never write their own.",
          "A cookie banner or chat widget covers the button on smaller phones.",
          "The click to call opens a number that only works inside the country.",
        ],
      },
      {
        heading: "How do I test my clinic’s WhatsApp button?",
        paragraphs: [
          "This takes ten minutes and costs nothing.",
        ],
        list: [
          "Open your website on your phone, not on a computer. Most patients will.",
          "Tap every button: WhatsApp, call, the booking form. Send a real test message through each one and check that it arrives where it should.",
          "Ask a friend abroad to do the same from their phone. If you want patients from the UK, ask someone in the UK. Ask them to tell you exactly what they saw after each tap.",
          "Repeat on the treatment pages, not just the homepage. Patients often land on a treatment page from Google or an AI answer and never see your homepage.",
        ],
        html: [
          'If any of these fail, fix the link first. Everything else can wait. Our <a href="/en/services/cro-updates">website conversion</a> work starts with exactly this check.',
        ],
      },
      {
        heading: "What else can make enquiries go quiet?",
        paragraphs: [
          "If every button works, look at the path before the button. Can a patient on a phone find it without scrolling past three screens of photos? Is there a clear next step on each treatment page, or only on the contact page? Is the form asking for ten fields when three would do?",
          "Then look at what happens after the message arrives. Patients abroad often message several clinics at once. If the first reply comes hours later, or is a price list with no question back, the conversation may be over before it starts.",
          "And check what you are counting. If WhatsApp enquiries are only counted when someone remembers to write them down, a quiet week might be a busy week that nobody recorded.",
        ],
        html: [
          'I wrote more about counting enquiries in <a href="/en/blog/clinic-ad-leads-not-turning-into-bookings">Why are my clinic’s ad leads not turning into bookings?</a>',
        ],
      },
      {
        heading: "What should the WhatsApp button say?",
        paragraphs: [
          "Say what happens when the patient taps it. “Message us on WhatsApp” or “Ask about implants on WhatsApp” is clearer than a green icon on its own, and it tells the patient they are about to leave the page.",
          "Keep the pre-filled message short and in the patient’s language: a greeting and the treatment page they came from is enough. It helps your coordinator reply to the right question, and the patient can edit it before sending.",
          "Then reply quickly, and end the first reply with a question. A price list on its own gives the patient no reason to write back.",
        ],
      },
      {
        heading: "How often should I check?",
        paragraphs: [
          "Every time the website changes, and at least once a month. Theme updates, new plugins, a new phone number or a new cookie banner can all break a button that worked last week. Put the ten-minute test on the same day every month, and include one phone from abroad.",
          "Quiet weeks are sometimes a broken door, not an empty street.",
        ],
      },
    ],
    faqs: [
      ["What is the correct format for a WhatsApp link?", "Use https://wa.me/ followed by the full international number with the country code and no leading zero, plus sign, spaces or brackets. For a Turkish mobile number that starts 0531, the link starts https://wa.me/90531."],
      ["Why does my WhatsApp button work for me but not for patients?", "You are usually testing from inside your own country, often on a phone that already has the clinic number saved. A patient abroad has neither. Ask someone in your target country to test it."],
      ["Should I show a phone number as well as WhatsApp?", "Yes. Some patients prefer to call, and some can’t use WhatsApp at work. Show the number in international format so it works from abroad."],
      ["How do I know how many WhatsApp enquiries my website brings?", "Track clicks on the button and, more importantly, count the messages that actually arrive and where they came from. A click is not an enquiry until a message is sent."],
    ],
    related: ["clinic-ad-leads-not-turning-into-bookings", "get-clinic-recommended-by-chatgpt"],
    closing: "When did someone last tap every button on your site from abroad?",
  },
  {
    slug: "clinic-ad-leads-not-turning-into-bookings",
    title: "Why Are My Clinic’s Ad Leads Not Turning Into Bookings?",
    date: "2026-12-07",
    author: "Çağatay Samet Macar",
    description: "The agency report says leads are up. The diary looks the same. Usually nobody is counting the same thing. Here is how to trace one patient from first click to booked chair.",
    carousel: "Why your leads go up but bookings stay flat",
    answer: [
      "Usually the ads are not the problem. The agency report and your coordinator are counting different things. The report counts clicks, form opens and short calls. Your coordinator counts people who actually asked about a treatment.",
      "Before you change the agency, the budget or the platform, count every real enquiry in one shared sheet for a few weeks: date, source, treatment, booked or not. Then you can see which channel brings the patients who actually book.",
    ],
    sections: [
      {
        heading: "Why do leads go up while bookings stay flat?",
        paragraphs: [
          "Monday, 9am. The agency report says leads are up. Your coordinator says the phones were quiet. Both are telling the truth.",
          "“We spend more on ads every month. So why does the diary look the same?”",
          "Most owners decide the ads stopped working. So they change the agency. Or the budget. Or the platform. The numbers move for a few weeks, and then the same conversation happens again.",
          "The real problem is that nobody in the room is counting the same thing.",
        ],
      },
      {
        heading: "What does a “lead” actually mean in the agency report?",
        paragraphs: [
          "The report counts clicks, form opens and short calls. The coordinator counts people who actually asked about treatment. Same week. Two different numbers.",
          "On many clinic websites, a click on the WhatsApp button is counted as a lead. Whether a message was ever sent is not. A patient who taps the button by accident, or taps it and then closes WhatsApp, still appears in the report.",
          "The same happens with calls. A ten-second call from someone looking for the pharmacy next door is a lead in one report and not an enquiry for your coordinator. Neither report is wrong. They are measuring different things.",
        ],
      },
      {
        heading: "Which channel brings the patients who book?",
        paragraphs: [
          "Almost no one follows the enquiry to the end. Ads, Google, AI assistants, Instagram, referrals: each brings people to the website or to WhatsApp, but the booking happens days or weeks later, often by phone, and the link to the first click is lost.",
          "Without that link you are judging every channel by the number that is easiest to count, not the number that pays the bills. A channel with fewer leads can bring more booked patients. A channel with more leads can bring people who were never going to book.",
        ],
        html: [
          'This is also why we start every <a href="/en/services/cro-updates">website conversion</a> project by setting up enquiry tracking before changing anything else.',
        ],
      },
      {
        heading: "How do I trace one patient from first click to booked chair?",
        paragraphs: [
          "What I wish someone had told me earlier: don’t buy more traffic until you can trace one patient from first click to booked chair.",
          "Start small. You don’t need a new CRM. One shared sheet is enough. Every real enquiry, by any channel, gets one row:",
        ],
        list: [
          "Date of the enquiry.",
          "Source: ask the patient “How did you find us?” and write down the answer, and add the source your form or tracking link records if there is one.",
          "Treatment they asked about.",
          "Booked or not, and the date of the booking.",
        ],
        after: [
          "Agree on what counts as a real enquiry: a person who asked about a treatment, by message, call or form. Not a click, not a form opened and closed.",
          "A few weeks is enough to see the pattern. Put the sheet next to the agency report at the end of the month. Where the numbers differ, you will learn more than from either report on its own.",
        ],
      },
      {
        heading: "What should I change once I can see the numbers?",
        paragraphs: [
          "If enquiries are high and bookings are low, look at what happens after the first message: how fast the reply comes, whether the reply asks a question back, and how many steps it takes to get to a consultation.",
          "If enquiries are low compared with the clicks in the report, look at the website: the buttons, the forms and the treatment pages patients land on. Make sure every button actually works first.",
          "If one channel brings fewer enquiries but more booked patients, that is the channel to protect when budgets are cut.",
          "Share the sheet with the agency too. A good agency will want to know which of its leads became patients, and it can use that to stop paying for clicks that never turn into enquiries. If the agency can’t or won’t look at booked patients, that tells you something as well.",
          "Keep the sheet going after the first month. Seasons, prices and treatments change, and the pattern you saw in spring may not hold in autumn.",
        ],
        html: [
          'If the buttons are the problem, start with the 10-minute test in <a href="/en/blog/clinic-fewer-whatsapp-enquiries">Why is my clinic getting fewer WhatsApp enquiries?</a>',
        ],
      },
    ],
    faqs: [
      ["What counts as a real enquiry for a clinic?", "A person who asked about a treatment, by message, phone or form. Clicks on a button, form opens and very short calls are signals, not enquiries."],
      ["Do I need a CRM to track enquiries?", "Not to start. A shared sheet with date, source, treatment and booked or not is enough to see the pattern within a few weeks. Move to a CRM when the sheet becomes hard to keep up."],
      ["How do I know where a patient came from?", "Ask them, and write down the answer. Where possible, also use tracking links on ads and a hidden source field on forms, but the patient’s own answer is often the most useful."],
      ["Should I stop my ads while I set this up?", "No. Keep them running and start counting. You need the ads running to see which ones bring booked patients."],
    ],
    related: ["clinic-fewer-whatsapp-enquiries", "get-clinic-recommended-by-chatgpt"],
    closing: "If you could know only one number this month, would it be leads or booked patients?",
  },
]
