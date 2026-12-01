import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, MessageCircle, Navigation } from 'lucide-react'
import { business } from '../../data/business'
import { footerQuickLinks, footerCategories } from '../../data/navigation'
import { buildWhatsAppUrl, generalEnquiryMessage } from '../../utils/whatsapp'
import BrandLogo from '../common/BrandLogo'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <BrandLogo className="brand-logo--footer footer__logo" asLink={false} />
          <p>
            Authorised Exide Care showroom in Thaltej — car, bike, commercial,
            tractor and home inverter batteries, with local replacement help.
          </p>
          <div className="footer__cta-row">
            <a
              href={buildWhatsAppUrl(generalEnquiryMessage())}
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
            <a
              href={business.googleShareUrl}
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation size={18} />
              Google Maps
            </a>
          </div>
        </div>

        <div>
          <h3>Quick Links</h3>
          <ul>
            {footerQuickLinks.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Products</h3>
          <ul>
            {footerCategories.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="footer__contact">
            <li>
              <MapPin size={16} />
              <span>{business.address.full}</span>
            </li>
            <li>
              <Phone size={16} />
              <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
            </li>
            <li>
              <Mail size={16} />
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </li>
            <li>
              <MessageCircle size={16} />
              <span>{business.hoursSummary}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            © 2026 {business.name}. Exide Care Battery Store, Thaltej,
            Ahmedabad.
          </p>
          <p className="footer__disclaimer">
            Product names and warranties follow Exide published info. Price and
            stock — confirm at the showroom.
          </p>
        </div>
      </div>
    </footer>
  )
}
