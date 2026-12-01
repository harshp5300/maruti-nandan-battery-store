import { useState } from 'react'
import BatteryVisual from '../common/BatteryVisual'
import { getProductImageSrc } from '../../utils/productImage'
import './ProductMedia.css'

export default function ProductMedia({
  product,
  size = 'md',
  className = '',
}) {
  const src = getProductImageSrc(product)
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className={`product-media product-media--fallback ${className}`}>
        <BatteryVisual
          category={product.category}
          series={product.series}
          label="EXIDE"
          size={size}
        />
      </div>
    )
  }

  return (
    <div className={`product-media ${className}`}>
      <img
        src={src}
        alt={`${product.name} – Exide Care product photo`}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  )
}
