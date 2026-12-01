import fs from 'node:fs'
import path from 'node:path'
import { products as rawProducts, productSeries } from '../src/data/products.js'

const DIR = path.resolve('src/assets/images/products')
const files = fs.readdirSync(DIR)

function normalize(name) {
  return String(name)
    .toUpperCase()
    .replace(/_RESIZED/gi, '')
    .replace(/\.(JPG|JPEG|PNG|WEBP)$/i, '')
    .replace(/[^A-Z0-9]/g, '')
}

const fileIndex = new Map()
for (const file of files) {
  fileIndex.set(normalize(file), `products/${file}`)
  // also strip leading DARE prefix variants
  const noDare = normalize(file.replace(/^dare/i, ''))
  if (noDare && !fileIndex.has(noDare)) fileIndex.set(noDare, `products/${file}`)
}

const seriesFallback = {
  'EL Ultra': 'products/exide-elultra.jpg',
  'Home InvaTubular': 'products/exide-invatubular.png',
  'Home InvaMaster': 'products/exide-invamaster.png',
  'Home InvaZen': 'products/exide-invazen.png',
  'Home InvaMagic': 'products/exide-invamagic.png',
  PowerBox: 'products/exide-powerbox.jpg',
  Mileage: 'products/ML38820L.jpg',
  'Mileage ISS': 'products/MLN55(ISS).jpg',
  Dare: 'products/DRDIN60.jpg',
  Genplus: 'products/GP110D31R.jpg',
}

const products = rawProducts.map((p) => {
  const codeKey = normalize(p.modelCode || '')
  const codeKeyPlain = normalize((p.modelCode || '').replace(/[()]/g, ''))
  const image =
    fileIndex.get(codeKey) ||
    fileIndex.get(codeKeyPlain) ||
    seriesFallback[p.series] ||
    null

  return { ...p, image }
})

const withImage = products.filter((p) => p.image).length

const file = `/**
 * Exide Care product catalogue with official product images
 * Images sourced from https://www.exidecare.com/
 * Total products: ${products.length}
 * With images: ${withImage}
 */

export const productSeries = ${JSON.stringify(productSeries, null, 2)}

export const products = ${JSON.stringify(products, null, 2)}

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug)
}

export function getFeaturedProducts(limit = 8) {
  return products.filter((p) => p.featured).slice(0, limit)
}

export function getRelatedProducts(product, limit = 4) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit)
}

export function getProductsByCategory(categoryId) {
  return products.filter((p) => p.category === categoryId)
}
`

fs.writeFileSync('src/data/products.js', file)
console.log(`Products with images: ${withImage}/${products.length}`)
const missing = products.filter((p) => !p.image)
if (missing.length) console.log('Missing:', missing.map((p) => p.modelCode).join(', '))
