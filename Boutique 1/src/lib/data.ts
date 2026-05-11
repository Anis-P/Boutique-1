export type Category = {
  id: string
  name: string
  image: string
  description: string
}

export type Product = {
  id: string
  name: string
  price: number
  category: string
  sizes: string[]
  image: string
  gallery: string[]
  badge?: string
  description: string
  details: string[]
}

export const categories: Category[] = [
  {
    id: 'bridal-wear',
    name: 'Bridal Wear',
    image: '/images/bridal.jpg',
    description: 'Hand-finished lehengas and couture silhouettes for ceremonies steeped in elegance.',
  },
  {
    id: 'party-wear',
    name: 'Party Wear',
    image: '/images/party.jpg',
    description: 'Statement occasion looks with graceful drape, shimmer, and contemporary tailoring.',
  },
  {
    id: 'casual-wear',
    name: 'Casual Wear',
    image: '/images/casual.jpg',
    description: 'Effortless festive separates, breezy kurtas, and versatile everyday refinement.',
  },
  {
    id: 'designer-sarees',
    name: 'Designer Sarees',
    image: '/images/saree.jpg',
    description: 'Rich textures, fluid pleats, and heritage-inspired sarees for modern celebrations.',
  },
  {
    id: 'kurtis',
    name: 'Kurtis',
    image: '/images/kurti.jpg',
    description: 'Elegant boutique kurtis designed for elevated daily dressing and festive lunches.',
  },
]

export const products: Product[] = [
  {
    id: 'zariya-rose-bridal-lehenga',
    name: 'Zariya Rose Bridal Lehenga',
    price: 28999,
    category: 'bridal-wear',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/bridal.jpg',
    gallery: ['/images/bridal.jpg', '/images/lookbook-2.jpg', '/images/lookbook-1.jpg'],
    badge: 'Best Seller',
    description: 'A couture bridal lehenga in blush rose tones with intricate zari embroidery and regal finishing.',
    details: ['Hand embroidery with zari and sequin work', 'Can-can supported flare with embroidered dupatta', 'Crafted for weddings, receptions, and trousseau styling'],
  },
  {
    id: 'ivory-regal-saree',
    name: 'Ivory Regal Saree',
    price: 12499,
    category: 'designer-sarees',
    sizes: ['S', 'M', 'L'],
    image: '/images/saree.jpg',
    gallery: ['/images/saree.jpg', '/images/lookbook-3.jpg', '/images/hero.jpg'],
    badge: 'Limited Edition',
    description: 'An elegant drape with soft sheen, delicate embellishment, and timeless occasion appeal.',
    details: ['Lightweight fabric with luxe fall', 'Blouse styling available on request', 'Ideal for engagement dinners and festive soirées'],
  },
  {
    id: 'midnight-party-anarkali',
    name: 'Midnight Party Anarkali',
    price: 9499,
    category: 'party-wear',
    sizes: ['M', 'L', 'XL'],
    image: '/images/party.jpg',
    gallery: ['/images/party.jpg', '/images/lookbook-1.jpg', '/images/lookbook-2.jpg'],
    badge: 'New Arrival',
    description: 'A fluid party silhouette featuring graceful movement, flattering structure, and evening glamour.',
    details: ['Contoured bodice with flowing hem', 'Elegant sheen for festive evenings', 'Pairs beautifully with minimal jewellery'],
  },
  {
    id: 'everyday-grace-kurti',
    name: 'Everyday Grace Kurti',
    price: 3499,
    category: 'kurtis',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/kurti.jpg',
    gallery: ['/images/kurti.jpg', '/images/casual.jpg', '/images/lookbook-3.jpg'],
    description: 'A polished boutique kurti designed for daytime sophistication with artisanal detailing.',
    details: ['Breathable fabric for all-day wear', 'Elegant neckline and sleeve detailing', 'Perfect for office gatherings and casual celebrations'],
  },
  {
    id: 'pastel-daylight-set',
    name: 'Pastel Daylight Set',
    price: 5299,
    category: 'casual-wear',
    sizes: ['S', 'M', 'L'],
    image: '/images/casual.jpg',
    gallery: ['/images/casual.jpg', '/images/hero.jpg', '/images/lookbook-2.jpg'],
    badge: 'New Arrival',
    description: 'A soft-toned ethnic set balancing comfort and boutique styling for daytime events.',
    details: ['Pastel palette with feminine finish', 'Easy silhouette with elevated detailing', 'Ideal for brunches, poojas, and travel wardrobes'],
  },
  {
    id: 'golden-heirloom-lehenga',
    name: 'Golden Heirloom Lehenga',
    price: 21999,
    category: 'bridal-wear',
    sizes: ['M', 'L', 'XL'],
    image: '/images/lookbook-2.jpg',
    gallery: ['/images/lookbook-2.jpg', '/images/bridal.jpg', '/images/lookbook-1.jpg'],
    badge: 'Limited Edition',
    description: 'A statement lehenga with heritage detailing, radiant textures, and a majestic celebratory presence.',
    details: ['Grand flare with refined embroidery', 'Designed for sangeet and wedding functions', 'Boutique finishing with premium lining'],
  },
  {
    id: 'blush-evening-drape',
    name: 'Blush Evening Drape',
    price: 10999,
    category: 'designer-sarees',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/lookbook-3.jpg',
    gallery: ['/images/lookbook-3.jpg', '/images/saree.jpg', '/images/lookbook-1.jpg'],
    description: 'A feminine designer saree with elevated drape and subtle opulence for refined evenings.',
    details: ['Soft blush palette with luxe finish', 'Understated glamour for receptions', 'Style with statement earrings for a complete look'],
  },
  {
    id: 'signature-soiree-gown',
    name: 'Signature Soirée Gown',
    price: 13999,
    category: 'party-wear',
    sizes: ['S', 'M', 'L'],
    image: '/images/hero.jpg',
    gallery: ['/images/hero.jpg', '/images/party.jpg', '/images/lookbook-2.jpg'],
    badge: 'Best Seller',
    description: 'A boutique evening ensemble made for celebratory occasions with luxurious flow and modern femininity.',
    details: ['Premium drape with flattering tailoring', 'Soft romantic tone with festive charm', 'Perfect for cocktail evenings and intimate functions'],
  },
]

export const reviews = [
  {
    name: 'Ananya Mehra',
    text: 'Zariya Boutique made my bridal shopping unforgettable. Every detail felt couture and deeply personal.',
  },
  {
    name: 'Ritika Sharma',
    text: 'The quality, finishing, and elegance are truly premium. My partywear piece received endless compliments.',
  },
  {
    name: 'Pooja Sethi',
    text: 'The silhouettes are graceful and feminine, exactly what I wanted from a high-end Indian boutique brand.',
  },
]
