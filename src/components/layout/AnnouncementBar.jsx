import { MapPin, Phone, MessageCircle, Star } from 'lucide-react'
import { business } from '../../data/business'
import { buildWhatsAppUrl, generalEnquiryMessage } from '../../utils/whatsapp'
import './AnnouncementBar.css'

export default function AnnouncementBar() {
  return (
    <div className="announcement">
      <div className="container-wide announcement__inner">
        <p className="announcement__text">
          <span className="announcement__brand">Exide Care Battery Showroom</span>
          <span className="announcement__sep" aria-hidden="true">·</span>
          <span className="announcement__loc">
            <MapPin size={14} aria-hidden="true" />
            Thaltej, Ahmedabad
          </span>
          <span className="announcement__sep" aria-hidden="true">·</span>
          <a
            href={business.googleShareUrl}
            className="announcement__rating"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Star size={13} fill="currentColor" aria-hidden="true" />
            {business.googleRating.value.toFixed(1)} ({business.googleRating.reviewCount}+)
          </a>
        </p>
        <div className="announcement__actions">
          <a href={`tel:${business.phone}`} className="announcement__link">
            <Phone size={14} aria-hidden="true" />
            Call Now
          </a>
          <a
            href={buildWhatsAppUrl(generalEnquiryMessage())}
            className="announcement__link announcement__link--wa"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={14} aria-hidden="true" />
            WhatsApp Enquiry
          </a>
        </div>
      </div>
    </div>
  )
}
