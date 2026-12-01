import { ShieldCheck, Star, Layers, MapPinned } from 'lucide-react'
import { trustHighlights } from '../../data/categories'
import Reveal, { Stagger, StaggerItem } from '../animations/Reveal'
import './TrustHighlights.css'

const icons = [ShieldCheck, Star, Layers, MapPinned]

export default function TrustHighlights() {
  return (
    <section className="trust section-sm">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Why visit us</p>
          <h2 className="section-title">What you get at this Thaltej showroom</h2>
        </Reveal>
        <Stagger className="trust__grid">
          {trustHighlights.map((item, i) => {
            const Icon = icons[i]
            return (
              <StaggerItem key={item.id}>
                <article className="trust__card">
                  <div className="trust__icon">
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
