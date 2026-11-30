import { EMAIL, WHATSAPP_NUMBER } from '../utils/leads.js'

const email = `<a class="underline" href="mailto:${EMAIL}">`
const whatsapp = `<a class="underline" href="https://wa.me/${WHATSAPP_NUMBER}">`

export const blogContact = {
  tr: `Sizin de bir web siteniz varsa ve ziyaretçilerin neden randevu almaya çalışmadığını merak ediyorsanız bana ${email}e-posta</a> veya ${whatsapp}WhatsApp</a> üzerinden ulaşabilirsiniz.`,
  en: `If you have a website and you’re wondering why visitors aren’t trying to book an appointment, you can reach me by ${email}email</a> or on ${whatsapp}WhatsApp</a>.`
}
