import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { ContactSection } from '../components/ContactSection'
import type { ContactSectionHandle } from '../components/ContactSection'
import { FloatingActions } from '../components/FloatingActions'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { HomeSection } from '../components/HomeSection'
import { ProductsSection } from '../components/ProductsSection'
import type { PageId } from '../types'

const VALID_PAGES: PageId[] = ['home', 'products', 'contact']

function resolveHashPage(): PageId {
  if (typeof window === 'undefined') return 'home'
  const hash = window.location.hash.replace('#', '') as PageId
  return VALID_PAGES.includes(hash) ? hash : 'home'
}

export const Route = createFileRoute('/')({
  component: HomePage,
})

export function HomePage() {
  const [activePage, setActivePage] = useState<PageId>('home')
  const contactRef = useRef<ContactSectionHandle>(null)

  useEffect(() => {
    const syncRoute = () => {
      setActivePage(resolveHashPage())
      window.scrollTo(0, 0)
    }

    syncRoute()
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  const handleNavigate = (page: PageId) => {
    setActivePage(page)
    if (typeof window !== 'undefined') {
      if (window.location.hash !== `#${page}`) {
        window.location.hash = `#${page}`
      }
      window.scrollTo(0, 0)
    }
  }

  const handleEnquireProduct = (productName: string, categoryName: string) => {
    contactRef.current?.prefillProduct(productName, categoryName)
    handleNavigate('contact')
  }

  return (
    <>
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <main>
        <HomeSection isActive={activePage === 'home'} onNavigate={handleNavigate} />
        <ProductsSection
          isActive={activePage === 'products'}
          onNavigate={handleNavigate}
          onEnquireProduct={handleEnquireProduct}
        />
        <ContactSection ref={contactRef} isActive={activePage === 'contact'} />
      </main>

      <Footer />

      {/* Floating WhatsApp and Scroll Top */}
      <FloatingActions />
    </>
  )
}
