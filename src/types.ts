export type PageId = 'home' | 'products' | 'contact'

export interface ProductGridItem {
  name: string
  imageSrc: string
}

export interface ProductCategoryGroup {
  name: string
  note: string
  items: ProductGridItem[]
}

export interface WhyReason {
  title: string
  description: string
}

export interface OrderStep {
  title: string
  description: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface QuoteFormData {
  fullName: string
  companyAndCountry: string
  contactMethod: string
  productAndQuantity: string
  category: string
  incoterm: 'EXW' | 'FCA' | 'FOB' | 'CFR' | 'CIF' | 'CIP' | string
  destinationPort: string
  message: string
}

export interface FormErrors {
  fullName?: string
  companyAndCountry?: string
  contactMethod?: string
  productAndQuantity?: string
}

export interface SubmittedInquiry extends QuoteFormData {
  inquiryId: string
  submittedAt: string
}
