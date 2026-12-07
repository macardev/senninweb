// Notify Bing, Yandex and other IndexNow engines about changed URLs.
// Run AFTER a deploy is live (the key file must be reachable on the site).
//
//   npm run indexnow -- --since 2026-12-07          URLs in the live sitemap with lastmod >= date
//   npm run indexnow -- --since 2026-12-07 --redirects   …plus every redirected source in vercel.json
//   npm run indexnow -- https://www.senninweb.com/en https://www.senninweb.com/
//   add --dry-run to print the list without sending
//
// The key lives in public/<key>.txt (file name = key = file content).
import { readFileSync, readdirSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const HOST = 'www.senninweb.com'
const SITE = `https://${HOST}`

const keyFile = readdirSync(resolve(root, 'public')).find(f => /^[0-9a-f]{32}\.txt$/.test(f))
if (!keyFile) throw new Error('No IndexNow key file (public/<32 hex>.txt) found')
const key = readFileSync(resolve(root, 'public', keyFile), 'utf-8').trim()

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const sinceIdx = args.indexOf('--since')
const since = sinceIdx >= 0 ? args[sinceIdx + 1] : null
const withRedirects = args.includes('--redirects')
let urls = args.filter((a, i) => a.startsWith('http') && i !== sinceIdx + 1)

if (since) {
  const res = await fetch(`${SITE}/sitemap.xml`)
  if (!res.ok) throw new Error(`Live sitemap returned ${res.status}`)
  const xml = await res.text()
  for (const [, loc, lastmod] of xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
    if (lastmod >= since) urls.push(loc)
  }
}
if (withRedirects) {
  const { redirects = [] } = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf-8'))
  for (const r of redirects) {
    if (!r.source.includes(':') && !r.source.includes('(') && r.source !== '/' && !r.source.endsWith('/') && !r.has) urls.push(SITE + r.source)
  }
}
urls = [...new Set(urls)].filter(u => u.startsWith(SITE))
if (!urls.length) { console.log('Nothing to submit.'); process.exit(0) }

console.log(`${urls.length} URL(s):\n` + urls.map(u => '  ' + u).join('\n'))
if (dryRun) process.exit(0)

const keyCheck = await fetch(`${SITE}/${key}.txt`)
if (!keyCheck.ok || (await keyCheck.text()).trim() !== key) {
  throw new Error(`Key file ${SITE}/${key}.txt is not live yet. Deploy first.`)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList: urls }),
})
console.log(`IndexNow responded ${res.status} ${res.statusText}`)
if (res.status >= 400) process.exit(1)
