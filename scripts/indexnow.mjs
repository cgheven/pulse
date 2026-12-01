#!/usr/bin/env node
// Notify IndexNow (Bing, Yandex, et al.) that URLs changed, for near-instant
// re-crawl. The key below is also hosted at public/<KEY>.txt so the receiving
// engines can verify ownership.
//
// Usage:
//   node scripts/indexnow.mjs                 # submit every URL in the sitemap
//   node scripts/indexnow.mjs <url> [url...]  # submit specific URLs
//
// Run it AFTER a deploy (the key file must be live first).

const KEY = 'a2ddaf29ecf8a6e3b95e07fb42a92342'
const HOST = 'www.yourpulse.io'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const ENDPOINT = 'https://api.indexnow.org/indexnow'

async function sitemapUrls() {
  const res = await fetch(`https://${HOST}/sitemap.xml`)
  if (!res.ok) throw new Error(`sitemap fetch failed: HTTP ${res.status}`)
  const xml = await res.text()
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim())
}

const args = process.argv.slice(2)
const urlList = args.length ? args : await sitemapUrls()
if (!urlList.length) {
  console.error('IndexNow: no URLs to submit')
  process.exit(1)
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
})

console.log(`IndexNow: submitted ${urlList.length} URL(s) -> HTTP ${res.status}`)
if (![200, 202].includes(res.status)) {
  console.log(await res.text())
  process.exit(1)
}
