import { Link } from 'react-router-dom'
import { ArrowRight, Car, Bike, Truck, Home, Sun, Factory, Zap, CarFront } from 'lucide-react'
import { products } from '../../data/products'
import { getProductImageSrc } from '../../utils/productImage'
import './CategoryCard.css'

const icons = {
  car: Car,
  bike: Bike,
  suv: CarFront,
  truck: Truck,
  home: Home,
  sun: Sun,
  factory: Factory,
  zap: Zap,
}

export default function CategoryCard({ category }) {
  const Icon = icons[category.icon] || Zap
  const sample = products.find((p) => p.category === category.id && p.image)
  const imageSrc = sample ? getProductImageSrc(sample) : null

  return (
    <Link to={`/products?category=${category.slug}`} className="category-card">
      {imageSrc ? (
        <div className="category-card__photo">
          <img src={imageSrc} alt="" loading="lazy" />
        </div>
      ) : (
        <div className="category-card__icon" style={{ '--accent': category.accent }}>
          <Icon size={26} strokeWidth={1.8} />
        </div>
      )}
      <h3>{category.name}</h3>
      <p>{category.shortDescription}</p>
      <span className="category-card__cta">
        View batteries
        <ArrowRight size={16} />
      </span>
    </Link>
  )
}
