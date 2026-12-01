import { Link } from 'react-router-dom'
import { MessageCircle, ArrowUpRight } from 'lucide-react'
import ProductMedia from './ProductMedia'
import { categories } from '../../data/categories'
import { buildWhatsAppUrl, productEnquiryMessage } from '../../utils/whatsapp'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const category = categories.find((c) => c.id === product.category)

  return (
    <article className="product-card">
      <Link to={`/products/${product.slug}`} className="product-card__media">
        <ProductMedia product={product} size="md" />
      </Link>
      <div className="product-card__body">
        <span className="product-card__cat">{category?.name || product.category}</span>
        <h3>
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p>{product.shortDescription}</p>
        {product.mrp != null && (
          <p className="product-card__mrp">
            MRP <strong>₹{product.mrp.toLocaleString('en-IN')}</strong>
            <span>Incl. taxes · Ask for showroom price</span>
          </p>
        )}
        <ul className="product-card__specs">
          {product.specs
            .filter((spec) => spec.label !== 'MRP')
            .slice(0, 3)
            .map((spec) => (
              <li key={spec.label}>
                <span>{spec.label}</span>
                <strong>{spec.value}</strong>
              </li>
            ))}
        </ul>
        <div className="product-card__actions">
          <Link to={`/products/${product.slug}`} className="btn btn-secondary">
            View Details
            <ArrowUpRight size={16} />
          </Link>
          <a
            href={buildWhatsAppUrl(productEnquiryMessage(product))}
            className="btn btn-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  )
}
