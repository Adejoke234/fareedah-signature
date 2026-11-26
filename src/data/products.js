export const whatsappNumber = '2348142352744'

// Turns "black-shoulder-bag" into "Black Shoulder Bag"
function toName(file) {
  return file
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ')
}

function makeItems(files) {
  return files.map((file) => ({
    id: file,
    name: toName(file),
    image: `/images/${file}.jpeg`,
  }))
}

const bags = makeItems([
  'assorted-structured-handbags',
  'beige-monogram-tote',
  'black-bag-and-slippers-set',
  'black-gold-clutch-bags',
  'black-handbag-wallet-set',
  'black-shoulder-bag',
  'brown-bag-gift-set',
  'brown-check-tote',
  'burgundy-handbag-wallet-set',
  'colourful-mini-bags',
  'colourful-round-mini-bags',
  'denim-teddy-bags',
  'fan-clutch-gift-boxes',
  'fan-clutch-with-box',
  'floral-print-bags',
  'fluffy-faux-fur-bags',
  'glossy-mini-bags',
  'gold-fan-clutch',
  'green-bag-and-slippers-set',
  'metallic-ring-handle-bags',
  'navy-handbag-set',
  'pastel-bags-with-charms',
  'quilted-chain-bags',
  'quilted-top-handle-bags',
  'sparkly-ring-handle-clutches',
  'tan-handbag-wallet-set',
  'teddy-charm-shoulder-bags',
])

const shoes = makeItems([
  'black-white-sneakers',
  'kids-loafers',
  'metallic-flat-loafers',
  'silver-bow-heels',
  'strappy-block-heels',
  'white-chunky-sneakers',
  'white-pink-sneakers',
])

const slippers = makeItems([
  'black-chunky-slides',
  'chain-strap-slides',
  'jewelled-flat-sandals',
  'woven-flat-mules',
])

const jewellery = makeItems([
  'black-clover-necklace',
  'black-flower-jewellery-set',
  'gold-bangle-watch-set',
  'gold-necklace-set',
  'gold-watch-set-red-box',
  'green-bangle-watch-set',
  'green-flower-necklace',
  'heart-pendant-set',
  'multicolour-flower-necklace',
  'orange-box-watch-gift-set',
  'pink-rose-jewellery-set',
  'pink-stone-jewellery-set',
  'purple-flower-necklace',
  'silver-jewellery-set',
  'silver-watch-set',
])

export const categories = [
  { id: 'bags', name: 'Bags', items: bags },
  { id: 'shoes', name: 'Shoes', items: shoes },
  { id: 'slippers', name: 'Slippers', items: slippers },
  { id: 'jewellery', name: 'Jewellery', items: jewellery },
]