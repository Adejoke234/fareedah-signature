import { whatsappNumber } from './products'

export function formatPrice(price) {
  return `₦${price.toLocaleString()}`
}

export function makeAskLink(item) {
  const photoLink = item.image.startsWith('http') ? item.image : window.location.origin + item.image
  const priceText = item.price ? ` (${formatPrice(item.price)})` : ''
  const message = `Hello Fareedah Signature, I'm interested in the ${item.name}${priceText}. Is it available?\n${photoLink}`
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}