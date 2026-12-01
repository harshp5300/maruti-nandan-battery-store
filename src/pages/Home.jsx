import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Hero from '../components/hero/Hero'
import TrustHighlights from '../components/common/TrustHighlights'
import CategoryCard from '../components/categories/CategoryCard'
import ProductCard from '../components/products/ProductCard'
import WhyChooseUs from '../components/common/WhyChooseUs'
import BatteryFinder from '../components/battery-finder/BatteryFinder'
import CtaBanner from '../components/common/CtaBanner'
import GoogleReviews from '../components/common/GoogleReviews'
import LocationSection from '../components/common/LocationSection'
import Reveal, { Stagger, StaggerItem } from '../components/animations/Reveal'
import { categories } from '../data/categories'
import { getFeaturedProducts } from '../data/products'
import { services } from '../data/services'
import { usePageMeta } from '../hooks/usePageMeta'
import './Home.css'

export default function Home() {
  usePageMeta({
    title: 'Exide Care Battery Showroom Thaltej Ahmedabad',
    description:
      'Maruti Nandan Auto Sale — Exide Care battery showroom in Thaltej, Ahmedabad. Car, bike, inverter, commercial and more. Call 098986 29719.',
    path: '/',
  })

  const featured = getFeaturedProducts(8)

  return (
    <div className="home">
      <Hero />
      <TrustHighlights />

      <section className="section home-categories">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">Categories</p>
            <h2 className="section-title">What kind of battery do you need?</h2>
            <p className="section-lead">
              Pick a category below, browse models with Exide Care MRP, then
              confirm stock with us in Thaltej.
            </p>
          </Reveal>
          <Stagger className="grid-4">
            {categories.map((category) => (
              <StaggerItem key={category.id}>
                <CategoryCard category={category} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section home-featured">
        <div className="container">
          <Reveal className="home-featured__head">
            <div>
              <p className="section-eyebrow">Popular picks</p>
              <h2 className="section-title">Batteries customers ask for often</h2>
              <p className="section-lead">
                Real Exide Care models with official MRP. Final selling price and
                availability — ask at the showroom.
              </p>
            </div>
            <Link to="/products" className="btn btn-secondary">
              Full Catalogue
              <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Stagger className="grid-4">
            {featured.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <WhyChooseUs />

      <section className="section home-finder">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">Battery finder</p>
            <h2 className="section-title">Start with your vehicle type</h2>
            <p className="section-lead">
              Choose car, bike, SUV or commercial — we’ll show matching Exide
              categories. Exact fitment is always confirmed at the showroom.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <BatteryFinder compact />
          </Reveal>
        </div>
      </section>

      <section className="section home-services">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">Services</p>
            <h2 className="section-title">More than just selling a battery</h2>
            <p className="section-lead">
              Replacement, recharge guidance, jump-start help and selection
              support — from the same Thaltej counter.
            </p>
          </Reveal>
          <Stagger className="grid-3">
            {services.slice(0, 6).map((service) => (
              <StaggerItem key={service.id}>
                <article className="home-service-card">
                  <h3>{service.title}</h3>
                  <p>{service.shortDescription}</p>
                  <Link to="/services">See details</Link>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner />

      <GoogleReviews />

      <LocationSection />
    </div>
  )
}
