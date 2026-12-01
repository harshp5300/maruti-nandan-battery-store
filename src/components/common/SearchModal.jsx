import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { products } from '../../data/products'
import { categories } from '../../data/categories'
import './SearchModal.css'

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const t = setTimeout(() => inputRef.current?.focus(), 50)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.series.toLowerCase().includes(q) ||
          p.category.includes(q) ||
          (p.modelCode && p.modelCode.toLowerCase().includes(q)),
      )
      .slice(0, 8)
  }, [query])

  if (!open) return null

  const categoryName = (id) => categories.find((c) => c.id === id)?.name || id

  return (
    <div className="search-modal" role="dialog" aria-modal="true" aria-label="Search products">
      <button
        type="button"
        className="search-modal__backdrop"
        aria-label="Close search"
        onClick={() => {
          setQuery('')
          onClose()
        }}
      />
      <div className="search-modal__panel">
        <div className="search-modal__bar">
          <Search size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            placeholder="Search Exide series, models…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products"
          />
          <button
            type="button"
            onClick={() => {
              setQuery('')
              onClose()
            }}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="search-modal__results">
          {!query.trim() && (
            <p className="search-modal__hint">Try “Mileage”, “Xplore”, “Inverter”, “AGMi”…</p>
          )}
          {query.trim() && results.length === 0 && (
            <p className="search-modal__hint">No match. Try another name, or WhatsApp us the model.</p>
          )}
          {results.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.slug}`}
              className="search-modal__item"
              onClick={onClose}
            >
              <strong>{product.name}</strong>
              <span>
                {categoryName(product.category)} · {product.series}
              </span>
            </Link>
          ))}
          {query.trim() && (
            <Link to={`/products?q=${encodeURIComponent(query)}`} className="search-modal__all" onClick={onClose}>
              View all results in catalogue
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
