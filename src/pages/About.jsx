import { Link } from 'react-router-dom'
import { MapPin, MessageCircle, ShieldCheck, Wrench, BatteryCharging } from 'lucide-react'
import { business } from '../data/business'
import { categories } from '../data/categories'
import Reveal, { Stagger, StaggerItem } from '../components/animations/Reveal'
import LocationSection from '../components/common/LocationSection'
import CtaBanner from '../components/common/CtaBanner'
import { buildWhatsAppUrl, generalEnquiryMessage } from '../utils/whatsapp'
import { usePageMeta } from '../hooks/usePageMeta'
import './About.css'

export default function About() {
  usePageMeta({
    title: 'About Us',
    description:
      'About Maruti Nandan Auto Sale — Exide Care battery showroom near Sal Hospital, Surdhara Circle, Thaltej, Ahmedabad.',
    path: '/about',
  })

  return (
    <div className="page about">
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">About us</p>
            <h1>Maruti Nandan Auto Sale</h1>
            <p>
              We’re an Exide Care showroom in Thaltej. People come here for car,
              bike, commercial and home inverter batteries — and for straight
              answers on what fits and what’s in stock.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section about-intro">
        <div className="container about-intro__grid">
          <Reveal>
            <h2>A neighbourhood Exide Care counter</h2>
            <p>
              You’ll find us at Surdhara Circle, near Sal Hospital. Walk in with
              your vehicle model or old battery details — we’ll show suitable Exide
              options from the Care catalogue and tell you what’s available today.
            </p>
            <p>
              No complicated pitch. You get genuine Exide products, clear MRP
              references from Exide Care, and help with replacement, recharge or
              jump-start when you need it.
            </p>
            <div className="about-intro__meta">
              <div>
                <MapPin size={18} />
                <span>{business.address.area}, {business.address.city}</span>
              </div>
              <div>
                <ShieldCheck size={18} />
                <span>Exide Care authorised showroom</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="about-intro__panel">
            <h3>What customers usually ask</h3>
            <ul>
              <li>
                <BatteryCharging size={18} />
                Car, bike, SUV and commercial batteries
              </li>
              <li>
                <Wrench size={18} />
                Replacement and fitting help
              </li>
              <li>
                <ShieldCheck size={18} />
                Warranty as per Exide terms
              </li>
              <li>
                <MessageCircle size={18} />
                Price and same-day availability
              </li>
            </ul>
            <a
              href={buildWhatsAppUrl(generalEnquiryMessage())}
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp the showroom
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section about-range">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">What we keep</p>
            <h2 className="section-title">Battery categories at this showroom</h2>
            <p className="section-lead">
              Browse the catalogue online, then message us to lock price and stock.
            </p>
          </Reveal>
          <Stagger className="about-range__grid">
            {categories.map((c) => (
              <StaggerItem key={c.id}>
                <Link to={`/products?category=${c.slug}`} className="about-range__item">
                  {c.name}
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner
        title="Not sure which Exide model you need?"
        description="Send your vehicle name or photo of the old battery on WhatsApp — we’ll suggest options."
      />
      <LocationSection />
    </div>
  )
}
