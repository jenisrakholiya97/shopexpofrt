import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import fs from 'node:fs'
import path from 'node:path'
import { HomePage } from '../routes/index'

describe('VNI Export & Import Complete Site Suite', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.location.hash = ''
    window.scrollTo = vi.fn()
  })

  describe('1. Header, Old Company Logo & Hash Routing', () => {
    it('renders old company VniLogo and Main navigation links with Home active by default', () => {
      render(<HomePage />)
      const logo = document.querySelector('a.logo')
      expect(logo).toHaveAttribute('aria-label', 'VNI Export & Import')
      expect(logo?.querySelector('svg[aria-label="VNI logo mark"]')).toBeInTheDocument()
      expect(logo).toHaveTextContent('VNI')
      expect(logo).toHaveTextContent('EXPORT & IMPORT')

      const nav = screen.getByRole('navigation', { name: 'Main' })
      const homeLink = nav.querySelector('a[data-p="home"]')
      const productsLink = nav.querySelector('a[data-p="products"]')
      const contactLink = nav.querySelector('a[data-p="contact"]')

      expect(homeLink).toHaveAttribute('aria-current', 'page')
      expect(productsLink).not.toHaveAttribute('aria-current')
      expect(contactLink).not.toHaveAttribute('aria-current')

      expect(document.getElementById('home')).toHaveClass('page', 'on')
      expect(document.getElementById('products')).not.toHaveClass('on')
      expect(document.getElementById('contact')).not.toHaveClass('on')
    })

    it('switches pages when clicking Products and Contact nav links and CTA buttons', () => {
      render(<HomePage />)
      const nav = screen.getByRole('navigation', { name: 'Main' })

      fireEvent.click(nav.querySelector('a[data-p="products"]')!)
      expect(window.location.hash).toBe('#products')
      expect(document.getElementById('products')).toHaveClass('page', 'on')
      expect(nav.querySelector('a[data-p="products"]')).toHaveAttribute('aria-current', 'page')

      fireEvent.click(nav.querySelector('a[data-p="contact"]')!)
      expect(window.location.hash).toBe('#contact')
      expect(document.getElementById('contact')).toHaveClass('page', 'on')
      expect(nav.querySelector('a[data-p="contact"]')).toHaveAttribute('aria-current', 'page')

      fireEvent.click(document.querySelector('a.logo')!)
      expect(window.location.hash).toBe('#home')
      expect(document.getElementById('home')).toHaveClass('page', 'on')
    })

    it('loads directly on #products or #contact when hash is preset', () => {
      window.location.hash = '#products'
      render(<HomePage />)
      expect(document.getElementById('products')).toHaveClass('page', 'on')
      expect(document.getElementById('home')).not.toHaveClass('on')
    })
  })

  describe('2. Home Page Content', () => {
    it('renders hero heading, description, About us, Why buyers work with us, and 4 order steps', () => {
      render(<HomePage />)
      const homePage = document.getElementById('home')!

      expect(
        within(homePage).getByRole('heading', {
          name: /Indian rice, pulses, spices, nuts, fruits and vegetables, shipped to your port/i,
        })
      ).toBeInTheDocument()

      expect(within(homePage).getByRole('heading', { name: /About us/i })).toBeInTheDocument()
      expect(
        within(homePage).getByRole('heading', { name: /Why buyers work with us/i })
      ).toBeInTheDocument()
      expect(within(homePage).getByText(/Direct sourcing/i)).toBeInTheDocument()
      expect(within(homePage).getByText(/Quality checks/i)).toBeInTheDocument()
      expect(within(homePage).getByText(/Clear communication/i)).toBeInTheDocument()

      expect(
        within(homePage).getByRole('heading', { name: /How an order works/i })
      ).toBeInTheDocument()
      expect(within(homePage).getByText('Inquiry')).toBeInTheDocument()
      expect(within(homePage).getByText('Sample')).toBeInTheDocument()
      expect(within(homePage).getByText('Quotation')).toBeInTheDocument()
      expect(within(homePage).getByText('Shipment')).toBeInTheDocument()

      expect(
        within(homePage).getByRole('heading', { name: /Ready to ask for a price\?/i })
      ).toBeInTheDocument()
    })
  })

  describe('3. Products Catalog Images, Categories & FAQs', () => {
    it('renders all 7 categories and all 51 product items with real images that exist in public/', () => {
      render(<HomePage />)
      const productsPage = document.getElementById('products')!

      const categories = Array.from(productsPage.querySelectorAll('h3.pcat')).map(
        (el) => el.childNodes[0]?.textContent?.trim()
      )
      expect(categories).toEqual([
        'Rice',
        'Pulses',
        'Soybeans',
        'Spices',
        'Nuts',
        'Fruits',
        'Vegetables',
      ])

      const items = productsPage.querySelectorAll('.pgrid .pitem')
      expect(items.length).toBe(51)

      const images = productsPage.querySelectorAll('.pgrid .pitem .ph img')
      expect(images.length).toBe(51)

      const srcList: string[] = []
      images.forEach((img) => {
        const src = img.getAttribute('src') || ''
        expect(src).toMatch(/^\/images\/(?:products\/)?[a-z-]+\.jpg$/)
        const filePath = path.resolve(process.cwd(), 'public', src.replace(/^\//, ''))
        expect(fs.existsSync(filePath)).toBe(true)
        expect(img.getAttribute('alt')).toBeTruthy()
        srcList.push(src)
      })

      // Every single one of the 51 products must have its own distinct image (zero duplicates)
      expect(new Set(srcList).size).toBe(51)

      expect(screen.queryByText(/^Photo$/)).not.toBeInTheDocument()
    })

    it('pre-fills product in Contact form and switches to #contact when clicking any product card', () => {
      render(<HomePage />)
      const nav = screen.getByRole('navigation', { name: 'Main' })
      fireEvent.click(nav.querySelector('a[data-p="products"]')!)

      const chickpeasBtn = screen.getByRole('button', { name: /Enquire about Chickpeas \(Kabuli\)/i })
      fireEvent.click(chickpeasBtn)

      expect(window.location.hash).toBe('#contact')
      expect(document.getElementById('contact')).toHaveClass('page', 'on')

      const productInput = document.getElementById('field-product') as HTMLInputElement
      expect(productInput.value).toBe('Chickpeas (Kabuli), 1 x 20ft Container')
    })

    it('renders Fruits shipping note and 5 FAQ details', () => {
      render(<HomePage />)
      expect(
        screen.getByText(
          /Packaging as per buyer’s requirement\. Shipped by reefer container or air\./i
        )
      ).toBeInTheDocument()

      const productsPage = document.getElementById('products')!
      const faqs = productsPage.querySelectorAll('details')
      expect(faqs.length).toBe(5)
      expect(screen.getByText(/Can I get a sample before ordering\?/i)).toBeInTheDocument()
      expect(screen.getByText(/What is the minimum order\?/i)).toBeInTheDocument()
      expect(screen.getByText(/Which shipping terms do you offer\?/i)).toBeInTheDocument()
      expect(screen.getByText(/Can you pack under our brand\?/i)).toBeInTheDocument()
      expect(screen.getByText(/How do payments work\?/i)).toBeInTheDocument()
    })
  })

  describe('4. Old Contact Us Design & Working Functionality', () => {
    it('renders Request a quote layout, Surat address, WhatsApp, email, and Fast Trade Response badge', () => {
      render(<HomePage />)
      const contactPage = document.getElementById('contact')!
      expect(within(contactPage).getByRole('heading', { name: /Request a quote/i })).toBeInTheDocument()
      expect(contactPage).toHaveTextContent('Plot No. 18, Bhajiwala Estate-2, A.K. Road, Surat - 395006 (Gujarat, India)')
      expect(contactPage).toHaveTextContent('+91 95107 36285')
      expect(contactPage).toHaveTextContent('info@vniexport.com')
      expect(within(contactPage).getByText(/Fast Trade Response/i)).toBeInTheDocument()
      expect(within(contactPage).getByText(/20 ft container \(By Sea\)/i)).toBeInTheDocument()
    })

    it('renders red required asterisk immediately next to required field labels and not on optional fields', () => {
      render(<HomePage />)
      const form = screen.getByTestId('quote-form')
      const labels = form.querySelectorAll('label.form-label')

      const requiredLabels = ['Name', 'Company and country', 'Email', 'Product and quantity']
      requiredLabels.forEach((fieldName) => {
        const label = Array.from(labels).find((l) => l.textContent?.includes(fieldName))
        expect(label).toBeDefined()
        const reqStar = label?.querySelector('.req')
        expect(reqStar).toBeInTheDocument()
        expect(reqStar?.textContent).toBe('*')
      })

      const optionalLabels = ['Preferred Incoterm', 'Destination Seaport', 'Message']
      optionalLabels.forEach((fieldName) => {
        const label = Array.from(labels).find((l) => l.textContent?.includes(fieldName))
        expect(label).toBeDefined()
        const reqStar = label?.querySelector('.req')
        expect(reqStar).toBeNull()
      })
    })

    it('shows validation errors when submitting empty form', () => {
      render(<HomePage />)
      const submitBtn = screen.getByRole('button', { name: /Send Export Enquiry/i })
      fireEvent.click(submitBtn)

      expect(screen.getByText(/Please enter your name\./i)).toBeInTheDocument()
      expect(screen.getByText(/Please enter your company name and country\./i)).toBeInTheDocument()
      expect(screen.getByText(/Please enter your email\./i)).toBeInTheDocument()
      expect(
        screen.getByText(/Please specify the product and required quantity\./i)
      ).toBeInTheDocument()
    })

    it('shows validation error when an invalid email is entered', () => {
      render(<HomePage />)
      fireEvent.change(document.getElementById('field-name')!, {
        target: { value: 'Fatima Zahra' },
      })
      fireEvent.change(document.getElementById('field-company')!, {
        target: { value: 'Middle East Foods LLC' },
      })
      fireEvent.change(document.getElementById('field-contact')!, {
        target: { value: 'invalid-email-format' },
      })
      fireEvent.change(document.getElementById('field-product')!, {
        target: { value: 'Basmati Rice 1121' },
      })

      fireEvent.click(screen.getByRole('button', { name: /Send Export Enquiry/i }))
      expect(screen.getByText(/Please enter a valid email address\./i)).toBeInTheDocument()
    })

    it('renders all 6 Incoterm options in exact sequence defaulting to EXW', () => {
      render(<HomePage />)
      const select = screen.getByLabelText(/Preferred Incoterm \(Delivery Terms\)/i) as HTMLSelectElement
      expect(select.value).toBe('EXW')

      const values = Array.from(select.options).map((o) => o.value)
      expect(values).toEqual(['EXW', 'FCA', 'FOB', 'CFR', 'CIF', 'CIP'])

      fireEvent.change(select, { target: { value: 'CIF' } })
      expect(select.value).toBe('CIF')
    })

    it('submits valid form via FormSubmit fetch, shows confirmation voucher, and resets properly', async () => {
      const fetchSpy = vi
        .spyOn(globalThis, 'fetch')
        .mockResolvedValue({ ok: true, json: async () => ({ success: 'true' }) } as Response)

      render(<HomePage />)
      fireEvent.change(document.getElementById('field-name')!, {
        target: { value: 'Fatima Zahra' },
      })
      fireEvent.change(document.getElementById('field-company')!, {
        target: { value: 'Middle East Foods LLC, UAE' },
      })
      fireEvent.change(document.getElementById('field-contact')!, {
        target: { value: 'trade@mefoods.ae' },
      })
      fireEvent.change(document.getElementById('field-product')!, {
        target: { value: 'Basmati Rice 1121, 1 x 20ft FCL' },
      })
      fireEvent.change(document.getElementById('field-incoterm')!, {
        target: { value: 'CIP' },
      })
      fireEvent.change(document.getElementById('field-port')!, {
        target: { value: 'Jebel Ali' },
      })
      fireEvent.change(document.getElementById('field-message')!, {
        target: { value: '25kg BOPP bags' },
      })

      fireEvent.click(screen.getByRole('button', { name: /Send Export Enquiry/i }))

      expect(fetchSpy).toHaveBeenCalledWith(
        'https://formsubmit.co/ajax/mayur.isamaliya@vniexport.com',
        expect.objectContaining({ method: 'POST' })
      )

      await waitFor(
        () => {
          expect(screen.getByTestId('quote-success-card')).toBeInTheDocument()
        },
        { timeout: 1500 }
      )

      const voucher = screen.getByTestId('quote-success-card')
      expect(within(voucher).getByText(/Enquiry Received Successfully!/i)).toBeInTheDocument()
      expect(within(voucher).getByText(/Fatima Zahra/i)).toBeInTheDocument()
      expect(within(voucher).getByText(/VNI-REQ-/i)).toBeInTheDocument()
      expect(within(voucher).getByText(/CIP \(Jebel Ali\)/i)).toBeInTheDocument()
      expect(
        within(voucher).getAllByText(/mayur\.isamaliya@vniexport\.com/i).length
      ).toBeGreaterThan(0)

      fireEvent.click(within(voucher).getByRole('button', { name: /Submit Another Enquiry/i }))
      expect(screen.getByTestId('quote-form')).toBeInTheDocument()
      expect((document.getElementById('field-name') as HTMLInputElement).value).toBe('')

      fetchSpy.mockRestore()
    })
  })

  describe('5. Footer Content', () => {
    it('renders footer logo, address, contact info, and copyright', () => {
      render(<HomePage />)
      const footer = document.querySelector('footer')!
      expect(footer.querySelector('svg[aria-label="VNI logo mark"]')).toBeInTheDocument()
      expect(footer).toHaveTextContent('VNI Export & Import')
      expect(footer).toHaveTextContent(
        'Plot No. 18, Bhajiwala Estate-2, A.K. Road, Surat – 395006, India'
      )
      expect(footer).toHaveTextContent('info@vniexport.com')
      expect(footer).toHaveTextContent('+91 95107 36285')
      expect(footer).toHaveTextContent('© VNI Export & Import')
    })
  })

  describe('6. Multi-Device Responsive CSS & Label Rules', () => {
    it('verifies sticky top navbar, responsive breakpoints for all devices, and form-label styling', () => {
      const cssContent = fs.readFileSync(path.resolve(process.cwd(), 'src/styles.css'), 'utf-8')

      // Sticky top navbar on all devices & overflow-x: clip (never overflow-x: hidden on html/body)
      expect(cssContent).toMatch(/header\s*\{[^}]*position:\s*sticky/i)
      expect(cssContent).toMatch(/header\s*\{[^}]*top:\s*0/i)
      expect(cssContent).toMatch(/header\s*\{[^}]*width:\s*100%/i)
      expect(cssContent).toMatch(/overflow-x:\s*clip/i)
      expect(cssContent).not.toMatch(/overflow-x:\s*hidden/i)
      expect(cssContent).toMatch(/min-height:\s*44px/i)

      // Responsive breakpoints covering mobile, phablet, tablet, laptop, desktop
      expect(cssContent).toMatch(/@media\s*\(max-width:\s*480px\)/)
      expect(cssContent).toMatch(/@media\s*\(min-width:\s*540px\)/)
      expect(cssContent).toMatch(/@media\s*\(min-width:\s*768px\)/)
      expect(cssContent).toMatch(/@media\s*\(min-width:\s*860px\)/)
      expect(cssContent).toMatch(/@media\s*\(min-width:\s*1024px\)/)
      expect(cssContent).toMatch(/@media\s*\(min-width:\s*1440px\)/)

      // Form label red star immediately next to label text
      expect(cssContent).toMatch(/\.form-label\s*\{[^}]*justify-content:\s*flex-start/i)
      expect(cssContent).toMatch(/\.form-label\s+\.req\s*\{[^}]*color:\s*var\(--error\)/i)
      expect(cssContent).toMatch(/\.floating-whatsapp\s*\{[^}]*position:\s*fixed/i)
    })
  })

  describe('7. Floating WhatsApp Icon, Contact WhatsApp & End-to-End Functionality', () => {
    it('renders proper non-blank WhatsApp SVG icon on floating button and Contact page', () => {
      render(<HomePage />)
      const waLink = screen.getByRole('link', { name: /Direct WhatsApp Chat with Export Desk/i })
      expect(waLink).toBeInTheDocument()
      expect(waLink).toHaveClass('floating-whatsapp')
      expect(waLink).toHaveAttribute(
        'href',
        'https://wa.me/919510736285?text=Hello%20VNI%20Export%2C%20I%20would%20like%20to%20inquire%20about%20agricultural%20products.'
      )
      expect(waLink).toHaveAttribute('target', '_blank')
      expect(waLink).toHaveAttribute('rel', 'noopener noreferrer')

      // Verify crisp inline SVG icon with explicit dimensions & white fill (never blank)
      const floatSvg = waLink.querySelector('svg[data-testid="whatsapp-icon"]')
      expect(floatSvg).toBeInTheDocument()
      expect(floatSvg).toHaveAttribute('width', '28')
      expect(floatSvg).toHaveAttribute('height', '28')
      const floatPath = floatSvg?.querySelector('path')
      expect(floatPath).toBeInTheDocument()
      expect(floatPath?.getAttribute('d')?.length).toBeGreaterThan(50)
      expect(floatPath).toHaveAttribute('fill', '#ffffff')

      // Contact section WhatsApp row also renders proper green WhatsApp SVG icon
      const contactPage = document.getElementById('contact')!
      const contactSvg = contactPage.querySelector('svg[data-testid="whatsapp-icon"]')
      expect(contactSvg).toBeInTheDocument()
      expect(contactSvg?.querySelector('path')).toHaveAttribute('fill', '#25d366')
      const contactWaLink = within(contactPage).getByRole('link', { name: '+91 95107 36285' })
      expect(contactWaLink).toHaveAttribute('href', 'https://wa.me/919510736285')
    })

    it('keeps floating WhatsApp action accessible across Home, Products, and Contact navigation and CTA buttons', () => {
      render(<HomePage />)
      const homePage = document.getElementById('home')!

      // Home "See products" CTA navigates to Products
      fireEvent.click(within(homePage).getByRole('link', { name: 'See products' }))
      expect(window.location.hash).toBe('#products')
      expect(document.getElementById('products')).toHaveClass('page', 'on')
      expect(screen.getByRole('link', { name: /Direct WhatsApp Chat with Export Desk/i })).toBeInTheDocument()

      // Products "Ask for a sample" CTA navigates to Contact
      const productsPage = document.getElementById('products')!
      fireEvent.click(within(productsPage).getByRole('link', { name: 'Ask for a sample' }))
      expect(window.location.hash).toBe('#contact')
      expect(document.getElementById('contact')).toHaveClass('page', 'on')
      expect(screen.getByRole('link', { name: /Direct WhatsApp Chat with Export Desk/i })).toBeInTheDocument()

      // Return to Home via logo and test "Request a quotation" CTA
      fireEvent.click(document.querySelector('a.logo')!)
      expect(document.getElementById('home')).toHaveClass('page', 'on')
      fireEvent.click(within(homePage).getAllByRole('link', { name: 'Request a quotation' })[0])
      expect(window.location.hash).toBe('#contact')
      expect(document.getElementById('contact')).toHaveClass('page', 'on')
    })

    it('toggles FAQ details items and shows back-to-top button when scrolled past 300px', () => {
      render(<HomePage />)
      const productsPage = document.getElementById('products')!
      const firstFaq = productsPage.querySelector('details')!
      expect(firstFaq.open).toBe(false)
      firstFaq.open = true
      expect(firstFaq.open).toBe(true)

      expect(screen.queryByRole('button', { name: /Scroll back to top/i })).not.toBeInTheDocument()

      Object.defineProperty(window, 'scrollY', { value: 450, writable: true, configurable: true })
      fireEvent.scroll(window)

      const topBtn = screen.getByRole('button', { name: /Scroll back to top/i })
      expect(topBtn).toBeInTheDocument()
      fireEvent.click(topBtn)
      expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })

      Object.defineProperty(window, 'scrollY', { value: 100, writable: true, configurable: true })
      fireEvent.scroll(window)
      expect(screen.queryByRole('button', { name: /Scroll back to top/i })).not.toBeInTheDocument()
    })
  })
})
