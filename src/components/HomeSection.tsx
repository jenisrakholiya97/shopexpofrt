import React from 'react'
import { ORDER_STEPS, WHY_BUYERS_REASONS } from '../data/company'
import type { PageId } from '../types'

interface HomeSectionProps {
  isActive: boolean
  onNavigate: (page: PageId) => void
}

export const HomeSection: React.FC<HomeSectionProps> = ({ isActive, onNavigate }) => {
  const handleLinkClick = (page: PageId) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onNavigate(page)
  }

  return (
    <div className={`page${isActive ? ' on' : ''}`} id="home">
      <section className="hero">
        <div className="wrap">
          <h1>Indian rice, pulses, spices, nuts, fruits and vegetables, shipped to your port</h1>
          <p>
            We supply importers and wholesalers directly from Surat, Gujarat. You tell us the
            grade and packing. We send a sample and a clear quotation.
          </p>
          <div className="row">
            <a className="btn" href="#contact" onClick={handleLinkClick('contact')}>
              Request a quotation
            </a>
            <a className="btn alt" href="#products" onClick={handleLinkClick('products')}>
              See products
            </a>
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <h2>About us</h2>
          <p>
            We are a trading company based in Surat, Gujarat, India. We export agricultural
            products to importers and wholesalers abroad.
          </p>
          <p>
            We supply rice, pulses, soybeans, spices, nuts, fruits and vegetables. For each
            product we confirm grade, packing and availability before we quote, so you know what you
            will receive.
          </p>
          <div className="row">
            <a className="btn alt" href="#products" onClick={handleLinkClick('products')}>
              See our products
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Why buyers work with us</h2>
          <div className="grid">
            {WHY_BUYERS_REASONS.map((reason) => (
              <div className="card" key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <h2>How an order works</h2>
          <ol className="steps">
            {ORDER_STEPS.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <br />
                {step.description}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Ready to ask for a price?</h2>
          <p>Tell us what you need. We reply within one working day.</p>
          <a className="btn" href="#contact" onClick={handleLinkClick('contact')}>
            Request a quotation
          </a>
        </div>
      </section>
    </div>
  )
}

