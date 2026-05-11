import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react'
import { Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { addToCart, cartCount, cartTotal, getCart, removeFromCart, updateQuantity } from './lib/cart'
import { categories, products, reviews } from './lib/data'

type ProductCardProps = {
  product: (typeof products)[number]
}

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/lookbook', label: 'Lookbook' },
  { to: '/contact', label: 'Contact' },
  { to: '/cart', label: 'Cart' },
]

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
}

function useCartCount() {
  const [count, setCount] = useState(cartCount())

  useEffect(() => {
    const update = () => setCount(cartCount())
    window.addEventListener('cart-updated', update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener('cart-updated', update)
      window.removeEventListener('storage', update)
    }
  }, [])

  return count
}

function Layout({ children }: { children: React.ReactNode }) {
  const count = useCartCount()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-[#fffaf7] text-[#4d372c]">
      <div className="fixed inset-x-0 top-0 z-50 border-b border-[#eaded3]/80 bg-[#fffaf7]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8bf9d] bg-white text-lg font-semibold text-[#b78b52] shadow-[0_10px_30px_rgba(183,139,82,0.15)]">Z</div>
            <div>
              <p className="font-serif text-xl tracking-[0.28em] text-[#8f6f55] uppercase">Zariya</p>
              <p className="text-[11px] uppercase tracking-[0.35em] text-[#c1a487]">Boutique India</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="nav-link text-sm uppercase tracking-[0.22em] text-[#755847] transition hover:text-[#b78b52]">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/cart" className="relative rounded-full border border-[#eaded3] bg-white p-3 transition hover:-translate-y-0.5 hover:border-[#d8bf9d] hover:shadow-[0_10px_30px_rgba(183,139,82,0.15)]">
              <ShoppingBag size={18} />
              {count > 0 ? <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#b78b52] px-1 text-[10px] font-semibold text-white">{count}</span> : null}
            </Link>
            <button onClick={() => setOpen((value) => !value)} className="rounded-full border border-[#eaded3] bg-white p-3 lg:hidden">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-[#eaded3] bg-[#fffaf7] lg:hidden">
              <div className="mx-auto flex max-w-7xl flex-col px-5 py-4">
                {navLinks.map((link) => (
                  <Link key={link.to} to={link.to} className="border-b border-[#f1e5da] py-3 text-sm uppercase tracking-[0.22em] text-[#755847] last:border-b-0">
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <main className="pt-24">{children}</main>
      <footer className="mt-24 border-t border-[#eaded3] bg-[#fff7f0]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1.3fr_0.8fr_0.8fr] lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#b78b52]">Zariya Boutique, India</p>
            <h3 className="mt-4 max-w-md font-serif text-3xl text-[#5d4033]">Curated Indian luxury for celebrations, heirloom moments, and elegant everyday dressing.</h3>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#8f6f55]">Explore</p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#6b5244]">
              {navLinks.slice(0, 5).map((link) => (
                <Link key={link.to} to={link.to} className="transition hover:text-[#b78b52]">{link.label}</Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#8f6f55]">Visit</p>
            <div className="mt-5 space-y-3 text-sm text-[#6b5244]">
              <p>New Delhi, India</p>
              <p>12345678</p>
              <p>hello@zariaboutique.in</p>
            </div>
          </div>
        </div>
        <div className="border-t border-[#eaded3] px-5 py-5 text-center text-xs uppercase tracking-[0.28em] text-[#9a7d66]">
          Designed &amp; Developed by Besto Solutions
        </div>
      </footer>
    </div>
  )
}

function SectionHeading({ eyebrow, title, text, align = 'left' }: { eyebrow: string; title: string; text?: string; align?: 'left' | 'center' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <p className="text-xs uppercase tracking-[0.38em] text-[#b78b52]">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-4xl leading-tight text-[#5d4033] md:text-5xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-8 text-[#7b6252]">{text}</p> : null}
    </div>
  )
}

function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate()

  return (
    <motion.div layout className="group overflow-hidden rounded-[2rem] border border-[#eaded3] bg-white shadow-[0_20px_60px_rgba(183,139,82,0.09)]">
      <button onClick={() => navigate(`/product/${product.id}`)} className="block w-full text-left">
        <div className="relative aspect-[0.82] overflow-hidden">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          {product.badge ? <span className="absolute left-4 top-4 rounded-full bg-[#fff7f0]/90 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-[#8f6f55] backdrop-blur">{product.badge}</span> : null}
          <button className="absolute right-4 top-4 rounded-full bg-white/90 p-3 text-[#8f6f55] shadow-lg transition hover:scale-105" aria-label="Wishlist">
            <Heart size={16} />
          </button>
        </div>
      </button>
      <div className="space-y-4 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-[#b78b52]">{categories.find((item) => item.id === product.category)?.name}</p>
          <button onClick={() => navigate(`/product/${product.id}`)} className="mt-2 block text-left font-serif text-2xl text-[#5d4033] transition hover:text-[#b78b52]">{product.name}</button>
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-lg font-medium text-[#5d4033]">{formatPrice(product.price)}</p>
          <button
            onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, size: product.sizes[0], quantity: 1 })}
            className="rounded-full border border-[#d8bf9d] px-5 py-3 text-xs uppercase tracking-[0.28em] text-[#8f6f55] transition hover:-translate-y-0.5 hover:bg-[#b78b52] hover:text-white"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function HomePage() {
  const featured = products.slice(0, 4)
  const bestSellers = products.filter((item) => item.badge === 'Best Seller')
  const limited = products.filter((item) => item.badge === 'Limited Edition')
  const newArrivals = products.filter((item) => item.badge === 'New Arrival')

  return (
    <div>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
        <div className="order-2 lg:order-1">
          <p className="text-xs uppercase tracking-[0.45em] text-[#b78b52]">Luxury Indian Boutique</p>
          <h1 className="mt-6 max-w-2xl font-serif text-5xl leading-tight text-[#5d4033] md:text-7xl">Elegant Styles for Every Occasion</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#7b6252]">Discover refined bridal couture, graceful sarees, and feminine festive silhouettes crafted for modern Indian celebrations with timeless elegance.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/shop" className="rounded-full bg-[#b78b52] px-8 py-4 text-sm uppercase tracking-[0.26em] text-white transition hover:-translate-y-1 hover:bg-[#a87944] hover:shadow-[0_15px_30px_rgba(183,139,82,0.25)]">Shop Now</Link>
            <Link to="/lookbook" className="rounded-full border border-[#d8bf9d] bg-white px-8 py-4 text-sm uppercase tracking-[0.26em] text-[#8f6f55] transition hover:-translate-y-1 hover:border-[#b78b52] hover:text-[#b78b52]">Explore Collection</Link>
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 rounded-[2rem] border border-[#eaded3] bg-white/80 p-6 shadow-[0_20px_60px_rgba(183,139,82,0.07)]">
            {[
              ['1200+', 'Looks Curated'],
              ['15+', 'Designer Drops'],
              ['4.9', 'Client Rating'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-serif text-3xl text-[#5d4033]">{value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#9a7d66]">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="relative mx-auto max-w-[36rem]">
            <div className="absolute -left-8 top-10 hidden h-44 w-44 rounded-full bg-[#f7e4df] blur-3xl lg:block" />
            <div className="absolute -bottom-10 right-0 hidden h-52 w-52 rounded-full bg-[#f4e8d8] blur-3xl lg:block" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#eaded3] bg-[#f7efe9] p-4 shadow-[0_30px_90px_rgba(183,139,82,0.16)]">
              <img src="/images/hero.jpg" alt="Indian model in ethnic luxury wear" className="h-[36rem] w-full rounded-[2rem] object-cover object-top md:h-[46rem]" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <SectionHeading eyebrow="Curated Collections" title="Boutique categories crafted for every celebration" text="A premium wardrobe of bridal artistry, festive dressing, and elegant everyday classics." align="center" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {categories.map((category) => (
            <Link key={category.id} to={`/shop?category=${category.id}`} className="group overflow-hidden rounded-[2rem] border border-[#eaded3] bg-white shadow-[0_20px_50px_rgba(183,139,82,0.08)]">
              <div className="aspect-[0.85] overflow-hidden">
                <img src={category.image} alt={category.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="space-y-3 p-6">
                <h3 className="font-serif text-2xl text-[#5d4033]">{category.name}</h3>
                <p className="text-sm leading-7 text-[#7b6252]">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <SectionHeading eyebrow="Featured Edit" title="Signature silhouettes from the Zariya atelier" text="Luxury textures, graceful cuts, and Indian occasionwear with elevated detail." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-3 lg:px-8">
        {[
          { title: 'New Arrivals', products: newArrivals },
          { title: 'Best Sellers', products: bestSellers },
          { title: 'Limited Edition', products: limited },
        ].map((group) => (
          <div key={group.title} className="rounded-[2rem] border border-[#eaded3] bg-white p-8 shadow-[0_20px_60px_rgba(183,139,82,0.08)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#b78b52]">{group.title}</p>
            <div className="mt-8 space-y-6">
              {group.products.slice(0, 3).map((product) => (
                <Link key={product.id} to={`/product/${product.id}`} className="flex gap-4 rounded-[1.5rem] transition hover:bg-[#fff7f0] p-2">
                  <img src={product.image} alt={product.name} className="h-24 w-20 rounded-[1rem] object-cover" />
                  <div>
                    <h3 className="font-serif text-xl text-[#5d4033]">{product.name}</h3>
                    <p className="mt-2 text-sm text-[#7b6252]">{formatPrice(product.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="overflow-hidden rounded-[2.5rem] border border-[#eaded3] bg-white p-4 shadow-[0_25px_80px_rgba(183,139,82,0.1)]">
          <img src="/images/about-store.jpg" alt="Zariya boutique interior" className="h-full min-h-[24rem] w-full rounded-[2rem] object-cover" />
        </div>
        <div>
          <SectionHeading eyebrow="The House of Zariya" title="A feminine boutique vision rooted in Indian craft" text="Zariya Boutique, India celebrates heirloom-inspired design, modern draping, and understated luxury. Each collection is imagined for women who seek elegance that feels personal, graceful, and unforgettable." />
          <Link to="/about" className="mt-8 inline-flex rounded-full border border-[#d8bf9d] px-6 py-3 text-xs uppercase tracking-[0.28em] text-[#8f6f55] transition hover:bg-[#b78b52] hover:text-white">Discover Our Story</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <SectionHeading eyebrow="Client Love" title="Luxury that leaves a lasting impression" text="Thoughtfully crafted looks cherished by brides, hosts, and modern celebrants across India." align="center" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.name} className="rounded-[2rem] border border-[#eaded3] bg-white p-8 shadow-[0_20px_60px_rgba(183,139,82,0.07)]">
              <div className="flex gap-1 text-[#b78b52]">{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={16} fill="currentColor" />)}</div>
              <p className="mt-6 text-lg leading-8 text-[#6f5547]">“{review.text}”</p>
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-[#9a7d66]">{review.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function ShopPage() {
  const location = useLocation()
  const query = new URLSearchParams(location.search)
  const initialCategory = query.get('category') ?? 'all'
  const [category, setCategory] = useState(initialCategory)
  const [size, setSize] = useState('all')
  const [price, setPrice] = useState(30000)

  const filtered = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === 'all' || product.category === category) &&
          (size === 'all' || product.sizes.includes(size)) &&
          product.price <= price,
      ),
    [category, size, price],
  )

  useEffect(() => {
    setCategory(initialCategory)
  }, [initialCategory])

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <SectionHeading eyebrow="Boutique Shop" title="Shop elevated Indian occasionwear" text="Browse every Zariya silhouette through a premium boutique shopping experience." />
      <div className="mt-10 grid gap-8 lg:grid-cols-[18rem_1fr]">
        <aside className="h-fit rounded-[2rem] border border-[#eaded3] bg-white p-6 shadow-[0_20px_60px_rgba(183,139,82,0.07)]">
          <h3 className="font-serif text-2xl text-[#5d4033]">Filters</h3>
          <div className="mt-8 space-y-8">
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-[#9a7d66]">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-3 w-full rounded-2xl border border-[#eaded3] bg-[#fffaf7] px-4 py-3 outline-none">
                <option value="all">All Categories</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-[#9a7d66]">Size</label>
              <select value={size} onChange={(e) => setSize(e.target.value)} className="mt-3 w-full rounded-2xl border border-[#eaded3] bg-[#fffaf7] px-4 py-3 outline-none">
                <option value="all">All Sizes</option>
                {['S', 'M', 'L', 'XL'].map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-[#9a7d66]">Price up to {formatPrice(price)}</label>
              <input type="range" min={3000} max={30000} step={500} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="mt-4 w-full accent-[#b78b52]" />
            </div>
          </div>
        </aside>
        <div>
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm uppercase tracking-[0.28em] text-[#9a7d66]">{filtered.length} Products</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => item.id === id) ?? products[0]
  const [selectedImage, setSelectedImage] = useState(product.gallery[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])

  useEffect(() => {
    setSelectedImage(product.gallery[0])
    setSelectedSize(product.sizes[0])
  }, [product])

  const addItem = () => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, size: selectedSize, quantity: 1 })

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <div className="overflow-hidden rounded-[2.5rem] border border-[#eaded3] bg-white p-4 shadow-[0_25px_80px_rgba(183,139,82,0.09)]">
            <img src={selectedImage} alt={product.name} className="h-[32rem] w-full rounded-[2rem] object-cover object-top md:h-[46rem]" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            {product.gallery.map((image) => (
              <button key={image} onClick={() => setSelectedImage(image)} className={`overflow-hidden rounded-[1.5rem] border p-2 ${selectedImage === image ? 'border-[#b78b52]' : 'border-[#eaded3]'}`}>
                <img src={image} alt={product.name} className="h-32 w-full rounded-[1rem] object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-[2.5rem] border border-[#eaded3] bg-white p-8 shadow-[0_25px_80px_rgba(183,139,82,0.07)] lg:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b78b52]">{categories.find((item) => item.id === product.category)?.name}</p>
          <h1 className="mt-4 font-serif text-4xl text-[#5d4033] md:text-5xl">{product.name}</h1>
          <p className="mt-5 text-3xl text-[#5d4033]">{formatPrice(product.price)}</p>
          <p className="mt-6 text-base leading-8 text-[#7b6252]">{product.description}</p>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.3em] text-[#9a7d66]">Select Size</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button key={size} onClick={() => setSelectedSize(size)} className={`rounded-full border px-5 py-3 text-sm transition ${selectedSize === size ? 'border-[#b78b52] bg-[#b78b52] text-white' : 'border-[#eaded3] text-[#6f5547] hover:border-[#d8bf9d]'}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 space-y-3 rounded-[1.8rem] bg-[#fff7f0] p-6">
            {product.details.map((detail) => (
              <p key={detail} className="text-sm leading-7 text-[#6f5547]">• {detail}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button onClick={addItem} className="rounded-full bg-[#b78b52] px-8 py-4 text-sm uppercase tracking-[0.26em] text-white transition hover:-translate-y-1 hover:bg-[#a87944]">Add to Cart</button>
            <button onClick={() => { addItem(); navigate('/cart') }} className="rounded-full border border-[#d8bf9d] px-8 py-4 text-sm uppercase tracking-[0.26em] text-[#8f6f55] transition hover:-translate-y-1 hover:bg-[#fff7f0]">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="overflow-hidden rounded-[2.5rem] border border-[#eaded3] bg-white p-4 shadow-[0_25px_80px_rgba(183,139,82,0.08)]">
          <img src="/images/about-store.jpg" alt="Boutique interior" className="h-[28rem] w-full rounded-[2rem] object-cover md:h-[40rem]" />
        </div>
        <div>
          <SectionHeading eyebrow="About Zariya" title="Inspired by Indian craft, designed for contemporary elegance" text="Zariya Boutique, India was envisioned as a destination for women who cherish understated luxury. Our story begins with a love for Indian textiles, feminine silhouettes, and occasionwear that feels effortlessly refined." />
          <div className="mt-8 space-y-5 text-base leading-8 text-[#6f5547]">
            <p>From bridal lehengas to boutique kurtis, each collection is guided by intricate finish, premium drape, and thoughtful detailing. We blend heritage inspiration with modern styling so every piece feels celebratory yet wearable.</p>
            <p>Our designer journey is rooted in handpicked fabrics, artisanal embellishment, and a desire to create memorable wardrobes for weddings, festivities, and elegant daily moments.</p>
            <p>Zariya stands for grace, confidence, and high-end Indian fashion crafted with softness, romance, and timeless femininity.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function LookbookPage() {
  const images = ['/images/lookbook-1.jpg', '/images/lookbook-2.jpg', '/images/lookbook-3.jpg', '/images/bridal.jpg', '/images/party.jpg', '/images/saree.jpg']

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <SectionHeading eyebrow="Gallery / Lookbook" title="A visual diary of feminine luxury" text="Signature Indian fashion moments captured through couture drape, pastel elegance, and boutique styling." align="center" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {images.map((image, index) => (
          <div key={image} className={`group overflow-hidden rounded-[2rem] border border-[#eaded3] bg-white p-3 shadow-[0_20px_60px_rgba(183,139,82,0.08)] ${index % 3 === 0 ? 'xl:row-span-2' : ''}`}>
            <div className="overflow-hidden rounded-[1.5rem]">
              <img src={image} alt={`Lookbook ${index + 1}`} className={`w-full object-cover transition duration-700 group-hover:scale-105 ${index % 3 === 0 ? 'h-[42rem]' : 'h-[20rem]'}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2.5rem] border border-[#eaded3] bg-white p-8 shadow-[0_25px_80px_rgba(183,139,82,0.07)]">
          <SectionHeading eyebrow="Contact" title="Visit or connect with Zariya Boutique" text="For bridal appointments, private previews, and festive styling enquiries, reach out to our team." />
          <div className="mt-8 space-y-4 text-base text-[#6f5547]">
            <p><strong>Address:</strong> India</p>
            <p><strong>Phone:</strong> 12345678</p>
            <p><strong>Email:</strong> hello@zariaboutique.in</p>
          </div>
        </div>
        <form className="rounded-[2.5rem] border border-[#eaded3] bg-white p-8 shadow-[0_25px_80px_rgba(183,139,82,0.07)]">
          <div className="grid gap-5 md:grid-cols-2">
            <input placeholder="Name" className="rounded-2xl border border-[#eaded3] bg-[#fffaf7] px-5 py-4 outline-none" />
            <input placeholder="Phone" className="rounded-2xl border border-[#eaded3] bg-[#fffaf7] px-5 py-4 outline-none" />
            <input placeholder="Email" className="rounded-2xl border border-[#eaded3] bg-[#fffaf7] px-5 py-4 outline-none md:col-span-2" />
            <textarea placeholder="Message" rows={6} className="rounded-2xl border border-[#eaded3] bg-[#fffaf7] px-5 py-4 outline-none md:col-span-2" />
          </div>
          <button type="button" className="mt-6 rounded-full bg-[#b78b52] px-8 py-4 text-sm uppercase tracking-[0.26em] text-white transition hover:-translate-y-1 hover:bg-[#a87944]">Send Message</button>
        </form>
      </div>
    </div>
  )
}

function CartPage() {
  const [items, setItems] = useState(getCart())

  useEffect(() => {
    const sync = () => setItems(getCart())
    window.addEventListener('cart-updated', sync)
    return () => window.removeEventListener('cart-updated', sync)
  }, [])

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <SectionHeading eyebrow="Your Cart" title="A refined shopping bag for your boutique picks" text="Review your selected looks and proceed with confidence." />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-5">
          {items.length === 0 ? (
            <div className="rounded-[2rem] border border-[#eaded3] bg-white p-10 text-center shadow-[0_20px_60px_rgba(183,139,82,0.07)]">
              <p className="font-serif text-3xl text-[#5d4033]">Your cart is empty</p>
              <Link to="/shop" className="mt-6 inline-flex rounded-full bg-[#b78b52] px-7 py-3 text-xs uppercase tracking-[0.28em] text-white">Continue Shopping</Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="flex flex-col gap-5 rounded-[2rem] border border-[#eaded3] bg-white p-6 shadow-[0_20px_60px_rgba(183,139,82,0.07)] md:flex-row md:items-center">
                <img src={item.image} alt={item.name} className="h-40 w-full rounded-[1.5rem] object-cover md:w-28" />
                <div className="flex-1">
                  <h3 className="font-serif text-2xl text-[#5d4033]">{item.name}</h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.22em] text-[#9a7d66]">Size {item.size}</p>
                  <p className="mt-3 text-lg text-[#5d4033]">{formatPrice(item.price)}</p>
                </div>
                <div className="flex items-center gap-3 rounded-full border border-[#eaded3] px-3 py-2">
                  <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} className="rounded-full p-2 hover:bg-[#fff7f0]"><Minus size={16} /></button>
                  <span className="min-w-8 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} className="rounded-full p-2 hover:bg-[#fff7f0]"><Plus size={16} /></button>
                </div>
                <button onClick={() => removeFromCart(item.id, item.size)} className="text-sm uppercase tracking-[0.24em] text-[#b78b52]">Remove</button>
              </div>
            ))
          )}
        </div>
        <div className="h-fit rounded-[2rem] border border-[#eaded3] bg-white p-7 shadow-[0_20px_60px_rgba(183,139,82,0.07)]">
          <h3 className="font-serif text-3xl text-[#5d4033]">Order Summary</h3>
          <div className="mt-6 space-y-4 text-sm text-[#6f5547]">
            <div className="flex justify-between"><span>Items</span><span>{items.reduce((sum, item) => sum + item.quantity, 0)}</span></div>
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(cartTotal())}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>Free</span></div>
          </div>
          <div className="mt-6 border-t border-[#eaded3] pt-6">
            <div className="flex justify-between font-serif text-2xl text-[#5d4033]"><span>Total</span><span>{formatPrice(cartTotal())}</span></div>
            <button className="mt-6 w-full rounded-full bg-[#b78b52] px-6 py-4 text-sm uppercase tracking-[0.26em] text-white transition hover:bg-[#a87944]">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/lookbook" element={<LookbookPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </Layout>
  )
}

export default App
