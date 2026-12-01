import { MessageCircle } from 'lucide-react'
import { services } from '../data/services'
import Reveal, { Stagger, StaggerItem } from '../components/animations/Reveal'
import CtaBanner from '../components/common/CtaBanner'
import {
  buildWhatsAppUrl,
  generalEnquiryMessage,
} from '../utils/whatsapp'
import { usePageMeta } from '../hooks/usePageMeta'
import './Services.css'

export default function Services() {
  usePageMeta({
    title: 'Battery Services',
    description:
      'Battery replacement, recharge help, jump-start support and inverter batteries at Maruti Nandan Auto Sale, Thaltej Ahmedabad.',
    path: '/services',
  })

  return (
    <div className="page services-page">
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">Services</p>
            <h1>Help beyond buying a battery</h1>
            <p>
              Selection, replacement, recharge guidance, jump-start support and
              warranty questions — handled at the Thaltej counter.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Stagger className="services-page__grid">
            {services.map((service) => (
              <StaggerItem key={service.id}>
                <article className="service-detail">
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  <a
                    href={buildWhatsAppUrl(
                      generalEnquiryMessage(service.title.toLowerCase()),
                    )}
                    className="btn btn-whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={16} />
                    WhatsApp About This
                  </a>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner
        title="Need help choosing a battery?"
        description="Send your vehicle model or old battery photo on WhatsApp — we’ll suggest Exide options."
      />
    </div>
  )
}
