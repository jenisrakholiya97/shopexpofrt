import type { OrderStep, WhyReason } from '../types'

export const COMPANY_INFO = {
  name: 'VNI Export & Import',
  addressLines: ['Plot No. 18, Bhajiwala Estate-2,', 'A.K. Road, Surat – 395006,', 'Gujarat, India'],
  footerAddress: 'Plot No. 18, Bhajiwala Estate-2, A.K. Road, Surat – 395006, India',
  email: 'info@vniexport.com',
  phoneDisplay: '+91 95107 36285',
  whatsappNumber: '919510736285',
}

export const WHY_BUYERS_REASONS: WhyReason[] = [
  {
    title: 'Direct sourcing',
    description:
      'We buy from growers and mills we know, so we can answer questions about origin and quality.',
  },
  {
    title: 'Quality checks',
    description:
      'Every lot is checked before packing. Third-party inspection is possible when you ask for it.',
  },
  {
    title: 'Clear communication',
    description: 'One contact person. Quick replies by email and WhatsApp.',
  },
]

export const ORDER_STEPS: OrderStep[] = [
  {
    title: 'Inquiry',
    description: 'Send us the product, grade, packing and destination port.',
  },
  {
    title: 'Sample',
    description: 'We courier a sample so you can test it.',
  },
  {
    title: 'Quotation',
    description: 'We send a price for FOB, CIF or your preferred terms.',
  },
  {
    title: 'Shipment',
    description: 'We pack, load and share shipping documents with you.',
  },
]
