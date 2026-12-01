import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from 'lucide-react'
import { business } from '../data/business'
import Reveal from '../components/animations/Reveal'
import CustomSelect from '../components/common/CustomSelect'
import {
  buildWhatsAppUrl,
  contactFormMessage,
  openWhatsApp,
} from '../utils/whatsapp'
import { usePageMeta } from '../hooks/usePageMeta'
import './Contact.css'

const initial = { name: '', mobile: '', requirement: '', message: '' }

const REQUIREMENT_OPTIONS = [
  { value: '', label: 'Select requirement' },
  { value: 'Car Battery', label: 'Car Battery' },
  { value: 'Two-Wheeler Battery', label: 'Two-Wheeler Battery' },
  { value: 'SUV Battery', label: 'SUV Battery' },
  { value: 'Commercial Battery', label: 'Commercial Battery' },
  { value: 'Inverter Battery', label: 'Inverter Battery' },
  { value: 'Tractor Battery', label: 'Tractor Battery' },
  { value: 'Battery Replacement', label: 'Battery Replacement' },
  { value: 'General Enquiry', label: 'General Enquiry' },
]

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  usePageMeta({
    title: 'Contact Us',
    description:
      'Contact Maruti Nandan Auto Sale Exide Care showroom in Thaltej, Ahmedabad. Call, WhatsApp or visit Surdhara Circle.',
    path: '/contact',
  })

  const validate = () => {
    const next = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.'
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\s/g, ''))) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.'
    }
    if (!form.requirement.trim()) {
      next.requirement = 'Please select or describe your requirement.'
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = 'Please add a short message (at least 8 characters).'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validate()) {
      setStatus('')
      return
    }
    // Frontend-only: route enquiry to WhatsApp instead of a backend
    openWhatsApp(contactFormMessage(form))
    setStatus('Opening WhatsApp with your message…')
    setForm(initial)
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="page contact-page">
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">Contact</p>
            <h1>Call, WhatsApp or visit</h1>
            <p>
              Thaltej showroom near Sal Hospital. For price and stock, WhatsApp
              is usually the fastest — or walk in during business hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container contact-page__grid">
          <Reveal className="contact-info">
            <h2>{business.name}</h2>
            <p className="contact-info__brand">Exide Care Battery Store</p>
            <ul>
              <li>
                <MapPin size={18} />
                <span>{business.address.full}</span>
              </li>
              <li>
                <Phone size={18} />
                <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
              </li>
              <li>
                <Mail size={18} />
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
              <li>
                <Clock size={18} />
                <span>{business.hoursSummary}</span>
              </li>
            </ul>

            <div className="contact-info__hours">
              <h3>Business hours</h3>
              <ul>
                {business.hours.map((h) => (
                  <li key={h.day}>
                    <span>{h.day}</span>
                    <strong>{h.time}</strong>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-info__actions">
              <a href={`tel:${business.phone}`} className="btn btn-primary">
                <Phone size={18} />
                Call Now
              </a>
              <a
                href={buildWhatsAppUrl('Hello Maruti Nandan Auto Sale, I have an enquiry.')}
                className="btn btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href={business.mapsUrl}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={18} />
                Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="contact-form-wrap">
            <h2>Send an enquiry</h2>
            <p>
              Fill this in and continue on WhatsApp — your message opens directly
              with our showroom number.
            </p>
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <label>
                <span>Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your full name"
                  autoComplete="name"
                />
                {errors.name && <em>{errors.name}</em>}
              </label>

              <label>
                <span>Mobile Number</span>
                <input
                  name="mobile"
                  value={form.mobile}
                  onChange={onChange}
                  placeholder="10-digit mobile number"
                  inputMode="numeric"
                  autoComplete="tel"
                />
                {errors.mobile && <em>{errors.mobile}</em>}
              </label>

              <label>
                <span>Requirement</span>
                <CustomSelect
                  value={form.requirement}
                  ariaLabel="Requirement"
                  options={REQUIREMENT_OPTIONS}
                  onChange={(value) =>
                    setForm((prev) => ({ ...prev, requirement: value }))
                  }
                />
                {errors.requirement && <em>{errors.requirement}</em>}
              </label>

              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={5}
                  placeholder="Tell us about your vehicle or requirement"
                />
                {errors.message && <em>{errors.message}</em>}
              </label>

              <button type="submit" className="btn btn-primary">
                <MessageCircle size={18} />
                Continue on WhatsApp
              </button>
              {status && <p className="contact-form__status">{status}</p>}
            </form>
          </Reveal>
        </div>
      </section>

      <section className="section-sm contact-map">
        <div className="container">
          <iframe
            title="Showroom location map"
            src={business.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </div>
  )
}
