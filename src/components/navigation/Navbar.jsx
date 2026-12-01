import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, MessageCircle, Search, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import { buildWhatsAppUrl, generalEnquiryMessage } from '../../utils/whatsapp'
import BrandLogo from '../common/BrandLogo'
import './Navbar.css'

export default function Navbar({ onSearchOpen }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Close mobile menu whenever the route changes
  const [lastPath, setLastPath] = useState(location.pathname)
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname)
    if (open) setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container-wide navbar__inner">
        <BrandLogo className="navbar__brand" />

        <nav className="navbar__nav" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
              end={link.path === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__icon-btn"
            aria-label="Search products"
            onClick={onSearchOpen}
          >
            <Search size={20} />
          </button>
          <a
            href={buildWhatsAppUrl(generalEnquiryMessage())}
            className="btn btn-whatsapp navbar__wa"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            className="navbar__icon-btn navbar__menu-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`navbar__mobile ${open ? 'navbar__mobile--open' : ''}`}>
        <nav className="navbar__mobile-nav" aria-label="Mobile">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `navbar__mobile-link ${isActive ? 'is-active' : ''}`
              }
              end={link.path === '/'}
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={buildWhatsAppUrl(generalEnquiryMessage())}
            className="btn btn-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} />
            WhatsApp Enquiry
          </a>
        </nav>
      </div>
    </header>
  )
}
