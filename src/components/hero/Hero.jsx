import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { MessageCircle, Search, BatteryCharging } from 'lucide-react'
import exideCareLogo from '../../assets/images/exide-care-logo.png'
import { business } from '../../data/business'
import { buildWhatsAppUrl, generalEnquiryMessage } from '../../utils/whatsapp'
import './Hero.css'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const HERO_IMAGES = {
  main: {
    src: asset('images/products/MLDIN60.png'),
    alt: 'Exide Mileage car battery',
  },
  side: {
    src: asset('images/products/exide-elultra.png'),
    alt: 'Exide EL Ultra inverter battery',
  },
  small: {
    src: asset('images/products/XLTZ5A.png'),
    alt: 'Exide Xplore two-wheeler battery',
  },
}

export default function Hero() {
  const reduce = useReducedMotion()

  const fade = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
      </div>

      <div className="container-wide hero__inner">
        <div className="hero__content">
          <motion.p className="hero__eyebrow" {...fade(0)}>
            {business.brand} · Thaltej, Ahmedabad
          </motion.p>
          <motion.h1 {...fade(0.08)}>
            Exide batteries
            <span> for every need.</span>
          </motion.h1>
          <motion.p className="hero__lead" {...fade(0.16)}>
            Car, bike, commercial, tractor or home inverter — genuine Exide Care
            range at our Thaltej showroom. Call or WhatsApp for today’s price and
            stock.
          </motion.p>
          <motion.div className="hero__actions" {...fade(0.24)}>
            <Link to="/products" className="btn btn-primary">
              <BatteryCharging size={18} />
              Browse Batteries
            </Link>
            <Link to="/battery-finder" className="btn btn-ghost">
              <Search size={18} />
              Find Your Battery
            </Link>
            <a
              href={buildWhatsAppUrl(generalEnquiryMessage())}
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, scale: 0.92, y: 24 },
                animate: { opacity: 1, scale: 1, y: 0 },
                transition: { duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
              })}
        >
          <div className="hero__visual-stage">
            <motion.div
              className="hero__float hero__float--main"
              {...(reduce
                ? {}
                : {
                    animate: { y: [0, -12, 0] },
                    transition: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                  })}
            >
              <img
                src={HERO_IMAGES.main.src}
                alt={HERO_IMAGES.main.alt}
                className="hero__photo hero__photo--main"
                width={420}
                height={420}
                decoding="async"
              />
            </motion.div>
            <motion.div
              className="hero__float hero__float--side"
              {...(reduce
                ? {}
                : {
                    animate: { y: [0, 10, 0] },
                    transition: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                  })}
            >
              <img
                src={HERO_IMAGES.side.src}
                alt={HERO_IMAGES.side.alt}
                className="hero__photo hero__photo--side"
                width={180}
                height={180}
                decoding="async"
              />
            </motion.div>
            <motion.div
              className="hero__float hero__float--small"
              {...(reduce
                ? {}
                : {
                    animate: { y: [0, -8, 0] },
                    transition: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
                  })}
            >
              <img
                src={HERO_IMAGES.small.src}
                alt={HERO_IMAGES.small.alt}
                className="hero__photo hero__photo--small"
                width={120}
                height={120}
                decoding="async"
              />
            </motion.div>
            <div className="hero__badge">
              <img src={exideCareLogo} alt="Exide Care" className="hero__badge-logo" />
              <span>Authorised Showroom</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
