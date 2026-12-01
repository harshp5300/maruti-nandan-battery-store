import { Link, useParams } from 'react-router-dom'
import { MessageCircle, Phone, ArrowLeft, Shield } from 'lucide-react'
import ProductMedia from '../components/products/ProductMedia'
import ProductCard from '../components/products/ProductCard'
import Reveal from '../components/animations/Reveal'
import {
  getProductBySlug,
  getRelatedProducts,
} from '../data/products'
import { categories } from '../data/categories'
import { business } from '../data/business'
import {
  buildWhatsAppUrl,
  productEnquiryMessage,
} from '../utils/whatsapp'
import { usePageMeta } from '../hooks/usePageMeta'
import './ProductDetails.css'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)

  usePageMeta({
    title: product ? product.name : 'Product Not Found',
    description: product
      ? `${product.name} – ${product.shortDescription} Ask price and stock at Maruti Nandan Auto Sale, Thaltej.`
      : 'Product not found.',
    path: product ? `/products/${product.slug}` : '/products',
  })

  if (!product) {
    return (
      <div className="page product-details">
        <div className="container section">
          <h1>Product not found</h1>
          <p>This product is not in the catalogue.</p>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const category = categories.find((c) => c.id === product.category)
  const related = getRelatedProducts(product)

  return (
    <div className="page product-details">
      <section className="section-sm">
        <div className="container">
          <Link to="/products" className="product-details__back">
            <ArrowLeft size={16} />
            Back to Products
          </Link>

          <div className="product-details__grid">
            <Reveal className="product-details__gallery">
              <div className="product-details__image">
                <ProductMedia product={product} size="xl" className="product-media--lg" />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="product-details__info">
              <span className="product-details__cat">{category?.name}</span>
              <h1>{product.name}</h1>
              <p className="product-details__series">Series: {product.series}</p>
              <p>{product.shortDescription}</p>

              {product.mrp != null && (
                <div className="product-details__mrp">
                  <span>Exide Care MRP</span>
                  <strong>₹{product.mrp.toLocaleString('en-IN')}</strong>
                  <em>Incl. taxes. Ask showroom for today’s selling price.</em>
                </div>
              )}

              <ul className="product-details__specs">
                {product.specs
                  .filter((spec) => spec.label !== 'MRP' && spec.label !== 'Model')
                  .map((spec) => (
                    <li key={spec.label}>
                      <span>{spec.label}</span>
                      <strong>{spec.value}</strong>
                    </li>
                  ))}
                {product.modelCode && (
                  <li>
                    <span>Model Code</span>
                    <strong>{product.modelCode}</strong>
                  </li>
                )}
                {product.technology && (
                  <li>
                    <span>Technology</span>
                    <strong>{product.technology}</strong>
                  </li>
                )}
              </ul>

              {product.warranty && (
                <div className="product-details__warranty">
                  <Shield size={18} />
                  <div>
                    <strong>Warranty: {product.warranty}</strong>
                    <p>{product.warrantyNote}</p>
                  </div>
                </div>
              )}

              <div className="product-details__apps">
                <h2>Suitable applications</h2>
                <ul>
                  {product.applications.map((app) => (
                    <li key={app}>{app}</li>
                  ))}
                </ul>
                <p className="product-details__compat-note">
                  Fitment depends on your vehicle. Confirm size, terminals and Ah
                  with us before purchase.
                </p>
              </div>

              <div className="product-details__cta">
                <a
                  href={buildWhatsAppUrl(productEnquiryMessage(product))}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} />
                  WhatsApp About This Battery
                </a>
                <a href={`tel:${business.phone}`} className="btn btn-secondary">
                  <Phone size={18} />
                  Call Now
                </a>
              </div>

              {product.sourceUrl && (
                <p className="product-details__source">
                  Product details sourced from{' '}
                  <a href={product.sourceUrl} target="_blank" rel="noopener noreferrer">
                    Exide Care
                  </a>
                  .
                </p>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section product-details__related">
          <div className="container">
            <h2 className="section-title">Related products</h2>
            <div className="grid-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
