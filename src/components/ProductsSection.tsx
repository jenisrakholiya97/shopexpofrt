import React from 'react'
import { FAQS_DATA, PRODUCT_CATEGORIES } from '../data/products'
import type { PageId } from '../types'

interface ProductsSectionProps {
  isActive: boolean
  onNavigate: (page: PageId) => void
  onEnquireProduct?: (productName: string, categoryName: string) => void
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  isActive,
  onNavigate,
  onEnquireProduct,
}) => {
  const handleLinkClick = (page: PageId) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onNavigate(page)
  }

  return (
    <div className={`page${isActive ? ' on' : ''}`} id="products">
      <section>
        <div className="wrap">
          <h1>Products</h1>
          <p>
            Seven product categories, sourced from growers across India. Exact specification is
            confirmed in your quotation.
          </p>
          <h2>Product details</h2>

          {PRODUCT_CATEGORIES.map((category) => (
            <React.Fragment key={category.name}>
              <h3 className="pcat">
                {category.name} <span>{category.note}</span>
              </h3>
              <div className="pgrid">
                {category.items.map((item) => (
                  <button
                    type="button"
                    className="pitem"
                    key={item.name}
                    onClick={() => {
                      if (onEnquireProduct) {
                        onEnquireProduct(item.name, category.name)
                      } else {
                        onNavigate('contact')
                      }
                    }}
                    aria-label={`Enquire about ${item.name}`}
                  >
                    <div className="ph">
                      <img src={item.imageSrc} alt={item.name} loading="lazy" />
                    </div>
                    <p>{item.name}</p>
                  </button>
                ))}
              </div>
            </React.Fragment>
          ))}

          <p className="note">
            Exact specification, price and minimum order quantity are confirmed in the quotation.
          </p>
          <p className="note">
            Fruits and vegetables are seasonal. Ask us what is available for your shipping month.
          </p>
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <h2>Need a specific grade or size?</h2>
          <p>Tell us what you need and we will confirm what we can supply.</p>
          <div className="row">
            <a className="btn" href="#contact" onClick={handleLinkClick('contact')}>
              Ask for a sample
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Common questions</h2>
          {FAQS_DATA.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
