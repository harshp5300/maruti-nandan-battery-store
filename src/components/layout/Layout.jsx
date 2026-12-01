import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import AnnouncementBar from './AnnouncementBar'
import Navbar from '../navigation/Navbar'
import Footer from '../footer/Footer'
import WhatsAppFloat from '../common/WhatsAppFloat'
import SearchModal from '../common/SearchModal'
import { getLocalBusinessJsonLd } from '../../utils/seo'
import './Layout.css'

export default function Layout() {
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    const scriptId = 'local-business-jsonld'
    let script = document.getElementById(scriptId)
    if (!script) {
      script = document.createElement('script')
      script.id = scriptId
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(getLocalBusinessJsonLd())
  }, [])

  return (
    <div className="app-shell">
      <AnnouncementBar />
      <Navbar onSearchOpen={() => setSearchOpen(true)} />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
