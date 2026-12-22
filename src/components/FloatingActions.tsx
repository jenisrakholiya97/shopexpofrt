import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { COMPANY_INFO } from '../data/company'
import { WhatsAppIcon } from './WhatsAppIcon'

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Floating WhatsApp Action */}
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Hello%20VNI%20Export%2C%20I%20would%20like%20to%20inquire%20about%20agricultural%20products.`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Direct WhatsApp Chat with Export Desk"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon size={28} color="#ffffff" />
      </a>

      {/* Floating Back-to-Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="back-to-top"
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <ArrowUp size={20} strokeWidth={2.5} />
        </button>
      )}
    </>
  )
}
