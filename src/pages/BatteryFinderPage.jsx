import Reveal from '../components/animations/Reveal'
import BatteryFinder from '../components/battery-finder/BatteryFinder'
import CtaBanner from '../components/common/CtaBanner'
import { usePageMeta } from '../hooks/usePageMeta'

export default function BatteryFinderPage() {
  usePageMeta({
    title: 'Battery Finder',
    description:
      'Find Exide batteries for your car, bike, SUV or commercial vehicle. Confirm exact fitment at Maruti Nandan Auto Sale, Thaltej Ahmedabad.',
    path: '/battery-finder',
  })

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">Battery finder</p>
            <h1>Find a battery for your vehicle</h1>
            <p>
              Pick vehicle type, brand and model to see matching Exide categories.
              Before you buy, confirm exact fitment with us at the showroom.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-bg)' }}>
        <div className="container">
          <BatteryFinder />
        </div>
      </section>

      <CtaBanner
        title="Not sure which battery fits?"
        description="WhatsApp your vehicle details — we’ll suggest suitable Exide options with price and stock."
      />
    </div>
  )
}
