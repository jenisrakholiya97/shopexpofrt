import React from 'react'
import { COMPANY_INFO } from '../data/company'
import { VniLogo } from './VniLogo'
import type { PageId } from '../types'

interface HeaderProps {
  activePage: PageId
  onNavigate: (page: PageId) => void
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'contact', label: 'Contact' },
]

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const handleLinkClick = (page: PageId) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onNavigate(page)
  }

  return (
    <header>
      <div className="bar wrap">
        <a
          className="logo"
          href="#home"
          aria-label={COMPANY_INFO.name}
          onClick={handleLinkClick('home')}
        >
          <VniLogo size="md" />
        </a>
        <nav aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-p={item.id}
              aria-current={activePage === item.id ? 'page' : undefined}
              onClick={handleLinkClick(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
