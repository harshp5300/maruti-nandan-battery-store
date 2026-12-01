import { CheckCircle2 } from 'lucide-react'
import { whyChooseUs } from '../../data/services'
import Reveal from '../animations/Reveal'
import './WhyChooseUs.css'

export default function WhyChooseUs() {
  return (
    <section className="why section">
      <div className="container why__grid">
        <Reveal className="why__visual">
          <div className="why__visual-panel">
            <img
              src={`${import.meta.env.BASE_URL}images/products/AGMIDIN60.png`}
              alt="Exide AGMi car battery"
              className="why__photo"
              width={420}
              height={420}
              loading="lazy"
              decoding="async"
            />
            <div className="why__visual-caption">
              <strong>Exide Care Thaltej</strong>
              <span>Genuine batteries · Honest advice</span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="why__content">
          <p className="section-eyebrow">Why choose us</p>
          <h2 className="section-title">Local Exide Care help, without the runaround</h2>
          <p className="section-lead">
            Walk into Maruti Nandan Auto Sale with your vehicle details or backup
            need — we’ll help you pick a suitable Exide battery and confirm stock.
          </p>
          <ul className="why__list">
            {whyChooseUs.map((item) => (
              <li key={item.title}>
                <CheckCircle2 size={20} />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
