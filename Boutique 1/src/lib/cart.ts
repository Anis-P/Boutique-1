export type CartItem = {
  id: string
  name: string
  price: number
  image: string
  size: string
  quantity: number
}

const CART_KEY = 'zariya-boutique-cart'

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(CART_KEY)
    return raw ? (JSON.parse(raw) as CartItem[]) : []
  } catch {
    return []
  }
}

export function saveCart(items: CartItem[]) {
  window.localStorage.setItem(CART_KEY, JSON.stringify(items))
  window.dispatchEvent(new Event('cart-updated'))
}

export function addToCart(item: CartItem) {
  const cart = getCart()
  const existing = cart.find((entry) => entry.id === item.id && entry.size === item.size)

  if (existing) {
    existing.quantity += item.quantity
  } else {
    cart.push(item)
  }

  saveCart(cart)
}

export function updateQuantity(id: string, size: string, quantity: number) {
  const cart = getCart()
    .map((item) =>
      item.id === id && item.size === size
        ? { ...item, quantity: Math.max(1, quantity) }
        : item,
    )
  saveCart(cart)
}

export function removeFromCart(id: string, size: string) {
  const cart = getCart().filter((item) => !(item.id === id && item.size === size))
  saveCart(cart)
}

export function cartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0)
}

export function cartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0)
}
