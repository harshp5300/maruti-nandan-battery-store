import fs from 'node:fs'
import path from 'node:path'
import { products } from '../src/data/products.js'

const OUT_DIR = path.resolve('src/assets/images/products')
const BRAND_PAGES = [
  'https://www.exidecare.com/find-exide/brands/exide-dare',
  'https://www.exidecare.com/find-exide/brands/exide-agmi',
  'https://www.exidecare.com/find-exide/brands/exide-epiq',
  'https://www.exidecare.com/find-exide/brands/exide-matrix',
  'https://www.exidecare.com/find-exide/brands/exide-mileage',
  'https://www.exidecare.com/find-exide/brands/exide-mileage-iss',
  'https://www.exidecare.com/find-exide/brands/exide-eezy',
  'https://www.exidecare.com/find-exide/brands/exide-eezy-iss',
  'https://www.exidecare.com/find-exide/brands/exide-ride',
  'https://www.exidecare.com/find-exide/brands/exide-drive',
  'https://www.exidecare.com/find-exide/brands/exide-xpress',
  'https://www.exidecare.com/find-exide/brands/exide-xplore',
  'https://www.exidecare.com/find-exide/brands/exide-eko',
  'https://www.exidecare.com/find-exide/brands/exide-jai-kisan',
  'https://www.exidecare.com/find-exide/brands/exide-genplus',
  'https://www.exidecare.com/find-exide/batteries-for-inverter',
  'https://www.exidecare.com/find-exide/batteries-for-car-suv-muv',
  'https://www.exidecare.com/exide-batteries/',
]

fs.mkdirSync(OUT_DIR, { recursive: true })

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
      Accept: 'text/html,application/xhtml+xml',
    },
  })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.text()
}

function extractImageUrls(html) {
  const urls = new Set()
  const re = /https?:\/\/www\.exidecare\.com\/assets\/ProductImages\/[^"'\\\s>]+\.(?:jpg|jpeg|png|webp)/gi
  for (const match of html.matchAll(re)) urls.add(match[0].replace(/&amp;/g, '&'))
  const re2 = /\/assets\/ProductImages\/[^"'\\\s>]+\.(?:jpg|jpeg|png|webp)/gi
  for (const match of html.matchAll(re2)) {
    urls.add(`https://www.exidecare.com${match[0].replace(/&amp;/g, '&')}`)
  }
  return [...urls]
}

function basenameFromUrl(url) {
  return decodeURIComponent(url.split('/').pop().split('?')[0])
}

function normalizeKey(name) {
  return String(name)
    .toUpperCase()
    .replace(/_RESIZED/gi, '')
    .replace(/\.(JPG|JPEG|PNG|WEBP)$/i, '')
    .replace(/[^A-Z0-9]/g, '')
}

async function download(url, dest) {
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
      Referer: 'https://www.exidecare.com/',
    },
  })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 1000) throw new Error(`too small ${url}`)
  fs.writeFileSync(dest, buf)
  return buf.length
}

const discovered = new Set()
for (const page of BRAND_PAGES) {
  try {
    const html = await fetchText(page)
    const urls = extractImageUrls(html)
    urls.forEach((u) => discovered.add(u))
    console.log(`OK ${page} -> ${urls.length} images`)
  } catch (err) {
    console.warn(`FAIL ${page}: ${err.message}`)
  }
  await sleep(250)
}

// Also try direct ProductImages URLs from model codes
const guesses = []
for (const p of products) {
  if (!p.modelCode || p.category === 'inverter') continue
  const code = p.modelCode
  const variants = [
    code,
    code.replace(/[()]/g, ''),
    `${code}_Resized`,
    `${code.replace(/[()]/g, '')}_Resized`,
  ]
  // known quirk: ML38B20L -> ML38820L on CDN
  if (code === 'ML38B20L') variants.push('ML38820L')
  for (const v of variants) {
    guesses.push(`https://www.exidecare.com/assets/ProductImages/${v}.jpg`)
  }
}

for (const url of guesses) discovered.add(url)

const downloaded = {}
let ok = 0
let fail = 0

for (const url of discovered) {
  const file = basenameFromUrl(url)
  const dest = path.join(OUT_DIR, file)
  const key = normalizeKey(file)
  try {
    if (!fs.existsSync(dest)) {
      const size = await download(url, dest)
      console.log(`DL ${file} (${size} bytes)`)
      await sleep(80)
    }
    downloaded[key] = `products/${file}`
    ok += 1
  } catch {
    fail += 1
  }
}

// Build mapping modelCode -> local relative path
const byModel = {}
const bySeries = {}

for (const [key, rel] of Object.entries(downloaded)) {
  byModel[key] = rel
}

for (const p of products) {
  const codeKey = normalizeKey(p.modelCode || '')
  const seriesKey = normalizeKey(p.series || '')
  if (byModel[codeKey]) {
    bySeries[seriesKey] ||= byModel[codeKey]
  }
}

// Special guesses for inverter series brand art from page assets if any downloaded match
const map = {}
for (const p of products) {
  const codeKey = normalizeKey(p.modelCode || '')
  const seriesKey = normalizeKey(p.series || '')
  map[p.id] =
    byModel[codeKey] ||
    byModel[normalizeKey((p.modelCode || '').replace(/[()]/g, ''))] ||
    bySeries[seriesKey] ||
    null
}

fs.writeFileSync(
  path.resolve('src/data/product-images.json'),
  JSON.stringify({ map, downloadedCount: Object.keys(downloaded).length, ok, fail }, null, 2),
)

console.log(`Downloaded keys: ${Object.keys(downloaded).length}`)
console.log(`Products with image: ${Object.values(map).filter(Boolean).length}/${products.length}`)
