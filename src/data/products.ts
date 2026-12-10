import type { FaqItem, ProductCategoryGroup } from '../types'

export const PRODUCT_CATEGORIES: ProductCategoryGroup[] = [
  {
    name: 'Rice',
    note: 'Packaging as per buyer’s requirement',
    items: [{ name: 'Rice', imageSrc: '/images/rice.jpg' }],
  },
  {
    name: 'Pulses',
    note: 'Packaging as per buyer’s requirement',
    items: [
      { name: 'Chickpeas (Kabuli)', imageSrc: '/images/chana.jpg' },
      { name: 'Chickpeas (Desi)', imageSrc: '/images/products/chickpeas-desi.jpg' },
      { name: 'Green Gram (Whole Mung Beans)', imageSrc: '/images/moong.jpg' },
      { name: 'Split Mung Beans (Moong Dal)', imageSrc: '/images/products/split-mung-beans.jpg' },
      { name: 'Red Kidney Beans', imageSrc: '/images/products/red-kidney-beans.jpg' },
      {
        name: 'Speckled Kidney Beans (Chitra)',
        imageSrc: '/images/products/speckled-kidney-beans.jpg',
      },
    ],
  },
  {
    name: 'Soybeans',
    note: 'Packaging as per buyer’s requirement',
    items: [
      { name: 'Yellow Soybeans (Food Use)', imageSrc: '/images/soyabean.jpg' },
      { name: 'Yellow Soybeans (Feed Use)', imageSrc: '/images/products/soybeans-feed.jpg' },
    ],
  },
  {
    name: 'Spices',
    note: 'Packaging as per buyer’s requirement',
    items: [
      { name: 'Turmeric Fingers (Whole Dried)', imageSrc: '/images/products/turmeric-fingers.jpg' },
      { name: 'Turmeric Powder', imageSrc: '/images/products/turmeric-powder.jpg' },
      { name: 'Cumin Seeds', imageSrc: '/images/products/cumin-seeds.jpg' },
      { name: 'Coriander Seeds', imageSrc: '/images/products/coriander-seeds.jpg' },
      { name: 'Dried Red Chilli', imageSrc: '/images/products/dried-red-chilli.jpg' },
      { name: 'Green Cardamom', imageSrc: '/images/products/green-cardamom.jpg' },
      { name: 'Black Cardamom', imageSrc: '/images/products/black-cardamom.jpg' },
      { name: 'Red Chilli Powder', imageSrc: '/images/products/red-chilli-powder.jpg' },
      { name: 'Chilli Flakes', imageSrc: '/images/products/chilli-flakes.jpg' },
      {
        name: 'Coriander-Cumin Powder',
        imageSrc: '/images/products/coriander-cumin-powder.jpg',
      },
      { name: 'Black Pepper', imageSrc: '/images/products/black-pepper.jpg' },
      { name: 'Cinnamon', imageSrc: '/images/products/cinnamon.jpg' },
      { name: 'Cloves', imageSrc: '/images/products/cloves.jpg' },
      { name: 'Nutmeg', imageSrc: '/images/products/nutmeg.jpg' },
      { name: 'Saffron', imageSrc: '/images/products/saffron.jpg' },
      { name: 'Bay Leaf', imageSrc: '/images/products/bay-leaf.jpg' },
      { name: 'Mustard Seeds', imageSrc: '/images/products/mustard-seeds.jpg' },
      { name: 'Fennel Seeds', imageSrc: '/images/products/fennel-seeds.jpg' },
      { name: 'Fenugreek Seeds', imageSrc: '/images/products/fenugreek-seeds.jpg' },
      {
        name: 'Dried Fenugreek Leaves (Kasuri Methi)',
        imageSrc: '/images/products/kasuri-methi.jpg',
      },
      { name: 'Carom Seeds (Ajwain)', imageSrc: '/images/products/ajwain.jpg' },
      { name: 'Asafoetida (Hing)', imageSrc: '/images/products/hing.jpg' },
      { name: 'Dried Ginger Powder', imageSrc: '/images/products/dried-ginger-powder.jpg' },
      { name: 'Black Salt (Kala Namak)', imageSrc: '/images/products/black-salt.jpg' },
      { name: 'Curry Leaves', imageSrc: '/images/products/curry-leaves.jpg' },
      {
        name: 'Dried Pomegranate Seeds (Anardana)',
        imageSrc: '/images/products/anardana.jpg',
      },
      { name: 'Dry Mango Powder (Amchur)', imageSrc: '/images/products/amchur.jpg' },
    ],
  },
  {
    name: 'Nuts',
    note: 'Packaging as per buyer’s requirement',
    items: [
      { name: 'Cashew Kernels', imageSrc: '/images/products/cashew-kernels.jpg' },
      { name: 'Groundnuts (Peanuts)', imageSrc: '/images/products/groundnuts.jpg' },
      { name: 'Almonds', imageSrc: '/images/products/almonds.jpg' },
      { name: 'Walnut Kernels', imageSrc: '/images/products/walnut-kernels.jpg' },
    ],
  },
  {
    name: 'Fruits',
    note: 'Packaging as per buyer’s requirement. Shipped by reefer container or air.',
    items: [
      { name: 'Mango', imageSrc: '/images/products/mango.jpg' },
      { name: 'Banana', imageSrc: '/images/products/banana.jpg' },
      { name: 'Pomegranate', imageSrc: '/images/products/pomegranate.jpg' },
      { name: 'Grapes', imageSrc: '/images/products/grapes.jpg' },
      { name: 'Papaya', imageSrc: '/images/products/papaya.jpg' },
    ],
  },
  {
    name: 'Vegetables',
    note: 'Packaging as per buyer’s requirement',
    items: [
      { name: 'Onions', imageSrc: '/images/products/onions.jpg' },
      { name: 'Potatoes', imageSrc: '/images/products/potatoes.jpg' },
      { name: 'Green Chillies', imageSrc: '/images/products/green-chillies.jpg' },
      { name: 'Okra (Lady’s Finger)', imageSrc: '/images/products/okra.jpg' },
      { name: 'Ginger', imageSrc: '/images/products/ginger.jpg' },
      { name: 'Garlic', imageSrc: '/images/products/garlic.jpg' },
    ],
  },
]

export const FAQS_DATA: FaqItem[] = [
  {
    question: 'Can I get a sample before ordering?',
    answer:
      'Yes. Send us your address and the product you want to test. We will tell you the sample and courier terms.',
  },
  {
    question: 'What is the minimum order?',
    answer:
      'By sea, the minimum is one 20 ft container. By air, the minimum is 1 ton. Smaller trial orders can be discussed.',
  },
  {
    question: 'Which shipping terms do you offer?',
    answer: 'FOB, CIF or FCA, depending on what suits you.',
  },
  {
    question: 'Can you pack under our brand?',
    answer: 'Yes. Send us your artwork and bag size, and we will confirm what is possible.',
  },
  {
    question: 'How do payments work?',
    answer:
      'For a first order we usually agree an irrevocable letter of credit or advance payment. Terms are set in the quotation.',
  },
]
