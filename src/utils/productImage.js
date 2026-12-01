/**
 * Resolve local Exide Care product image path.
 * Files live in /public/images/products for dynamic lookup.
 */
function withBase(path) {
  const base = import.meta.env.BASE_URL || '/'
  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${base}${normalized}`
}

export function getProductImageSrc(product) {
  if (!product?.image) return null
  // product.image like "products/MLDIN55.png"
  return withBase(`images/${product.image}`)
}

export function getSeriesImageSrc(series, products) {
  const match = products.find((p) => p.series === series && p.image)
  return match ? getProductImageSrc(match) : null
}
