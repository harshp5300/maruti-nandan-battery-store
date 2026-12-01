import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, generalEnquiryMessage } from '../../utils/whatsapp'
import Reveal from '../animations/Reveal'
import './CtaBanner.css'

export default function CtaBanner({
  title = 'Need a battery today?',
  description = 'Tell us your vehicle or inverter need — we’ll share suitable Exide options, price and stock.',
}) {
  return (
    <section className="cta-banner section-sm">
      <div className="container">
        <Reveal className="cta-banner__panel">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="cta-banner__actions">
            <a
              href={buildWhatsAppUrl(generalEnquiryMessage('an Exide battery'))}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
            <Link to="/products" className="btn btn-ghost">
              Browse Catalogue
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
