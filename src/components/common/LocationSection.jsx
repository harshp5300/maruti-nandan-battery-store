import { MapPin, Phone, MessageCircle, Navigation, Clock, Star, ParkingSquare } from 'lucide-react'
import { business } from '../../data/business'
import { buildWhatsAppUrl, generalEnquiryMessage } from '../../utils/whatsapp'
import Reveal from '../animations/Reveal'
import './LocationSection.css'

export default function LocationSection() {
  return (
    <section className="location section" id="location">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Visit us</p>
          <h2 className="section-title">Thaltej showroom — Surdhara Circle</h2>
          <p className="section-lead">
            {business.listingName}, near Sal Hospital. Free parking on site.
          </p>
        </Reveal>

        <div className="location__grid">
          <Reveal className="location__info">
            <div className="location__title-row">
              <h3>{business.name}</h3>
              <a
                href={business.googleShareUrl}
                className="location__rating"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Star size={14} fill="currentColor" />
                {business.googleRating.value.toFixed(1)} · {business.googleRating.reviewCount}+ reviews
              </a>
            </div>
            <p className="location__listing">{business.listingName}</p>
            <ul>
              <li>
                <MapPin size={18} />
                <span>{business.address.full}</span>
              </li>
              <li>
                <Clock size={18} />
                <span>{business.hoursSummary}</span>
              </li>
              <li>
                <Phone size={18} />
                <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
              </li>
              <li>
                <ParkingSquare size={18} />
                <span>{business.parking}</span>
              </li>
            </ul>
            <div className="location__actions">
              <a
                href={business.mapsUrl}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={18} />
                Get Directions
              </a>
              <a href={`tel:${business.phone}`} className="btn btn-secondary">
                <Phone size={18} />
                Call Now
              </a>
              <a
                href={buildWhatsAppUrl(generalEnquiryMessage())}
                className="btn btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="location__map">
            <iframe
              title="Maruti Nandan Auto Sale location map"
              src={business.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
