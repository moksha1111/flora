const BASE = 'https://images.unsplash.com/photo-'
const Q = '?w=600&q=75&fit=crop&crop=top'

export const products = [
  {
    id: 1,
    name: 'Wisteria Slip Dress',
    price: '£185',
    category: 'Dresses',
    tag: 'New Arrival',
    image: `${BASE}1551803091-e20673f15770${Q}`,
    colors: [
      { name: 'Blush Ivory', dot: '#E8D5C8' },
      { name: 'Dusty Rose',  dot: '#D4A896' },
      { name: 'Sage Mist',   dot: '#7A8C6E' },
    ],
  },
  {
    id: 2,
    name: 'Linen Reverie Top',
    price: '£95',
    category: 'Tops',
    tag: 'Bestseller',
    image: `${BASE}1564257631407-4deb1f99d992${Q}`,
    colors: [
      { name: 'Natural Linen', dot: '#F0EAE0' },
      { name: 'Warm Chalk',    dot: '#EAD8CC' },
      { name: 'Bark Brown',    dot: '#6B4A3A' },
      { name: 'Petal Pink',    dot: '#F0D8D0' },
    ],
  },
  {
    id: 3,
    name: 'Meadow Midi Skirt',
    price: '£130',
    category: 'Bottoms',
    tag: null,
    image: `${BASE}1490481651871-ab68de25d43d${Q}`,
    colors: [
      { name: 'Cream Flora',  dot: '#E8D8C8' },
      { name: 'Moss Green',   dot: '#7A8C6E' },
      { name: 'Terracotta',   dot: '#C49070' },
    ],
  },
  {
    id: 4,
    name: 'Cashmere Cloud Sweater',
    price: '£210',
    category: 'Tops',
    tag: 'Limited',
    image: `${BASE}1445205170230-053b83016050${Q}`,
    colors: [
      { name: 'Oat',       dot: '#EBE0D0' },
      { name: 'Rose Dust', dot: '#DCC0B0' },
      { name: 'Fog Blue',  dot: '#B8C4D0' },
    ],
  },
  {
    id: 5,
    name: 'Botanical Wrap Dress',
    price: '£220',
    category: 'Dresses',
    tag: 'New Arrival',
    image: `${BASE}1572804013427-4d7ca7268217${Q}`,
    colors: [
      { name: 'Garden Print', dot: '#C8C0A8' },
      { name: 'Ivory',        dot: '#F0E8DC' },
      { name: 'Deep Rose',    dot: '#C07860' },
    ],
  },
  {
    id: 6,
    name: 'Silk Reverie Blouse',
    price: '£165',
    category: 'Tops',
    tag: null,
    image: `${BASE}1556905055-8f358a7a47b2${Q}`,
    colors: [
      { name: 'Pearl',      dot: '#EDE8E0' },
      { name: 'Blush',      dot: '#E0C4B4' },
      { name: 'Warm Teal',  dot: '#A0B8B0' },
      { name: 'Champagne',  dot: '#E8DCC4' },
    ],
  },
  {
    id: 7,
    name: 'Oversized Linen Coat',
    price: '£295',
    category: 'Outerwear',
    tag: 'Bestseller',
    image: `${BASE}1591047139829-d91aecb6caea${Q}`,
    colors: [
      { name: 'Raw Linen', dot: '#D8CCA8' },
      { name: 'Truffle',   dot: '#A09070' },
      { name: 'Sage',      dot: '#A8B898' },
    ],
  },
  {
    id: 8,
    name: 'Petal Gathered Dress',
    price: '£175',
    category: 'Dresses',
    tag: 'Spring 2026',
    image: `${BASE}1434389677669-e08b4cac3105${Q}`,
    colors: [
      { name: 'Morning Rose', dot: '#E8C8B8' },
      { name: 'Moonlight',    dot: '#EDE4D8' },
      { name: 'Moss Shadow',  dot: '#A8B4A0' },
    ],
  },
]

export const bestsellers = [
  { ...products[0], rating: 4.9, reviews: 142 },
  { ...products[1], rating: 4.8, reviews: 289 },
  { ...products[6], rating: 4.7, reviews: 96  },
  { ...products[7], rating: 4.9, reviews: 178 },
]
