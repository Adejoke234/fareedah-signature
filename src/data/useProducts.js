import { useEffect, useState } from 'react'
import { client } from '../sanity'
import { categories as categoryList } from './products'

// Ask the dashboard for all products, newest first
const query = `*[_type == "product"] | order(_createdAt desc) {
  _id, name, category, price, soldOut, sizes, colours, description,
  "image": image.asset->url,
  "moreImages": moreImages[].asset->url
}`

export function useProducts() {
  const [dashboardProducts, setDashboardProducts] = useState([])

  useEffect(() => {
    client
      .fetch(query)
      .then((data) => setDashboardProducts(data))
      .catch((error) => console.error('Could not load products:', error))
  }, [])

  return categoryList.map((category) => ({
    id: category.id,
    name: category.name,
    items: dashboardProducts
      .filter((product) => product.category === category.id && product.image)
      .map((product) => ({
        id: product._id,
        name: product.name,
        image: product.image + '?w=800&auto=format',
        images: [product.image, ...(product.moreImages || [])].map(
          (url) => url + '?w=1000&auto=format',
        ),
        price: product.price,
        soldOut: product.soldOut,
        sizes: product.sizes || [],
        colours: product.colours || [],
        description: product.description,
      })),
  }))
}