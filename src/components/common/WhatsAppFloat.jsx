import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, generalEnquiryMessage } from '../../utils/whatsapp'
import './WhatsAppFloat.css'

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(generalEnquiryMessage())}
      className="wa-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} strokeWidth={2.2} />
      <span className="wa-float__pulse" aria-hidden="true" />
    </a>
  )
}
