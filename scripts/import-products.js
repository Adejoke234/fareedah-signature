import { createClient } from '@sanity/client'
import { createReadStream } from 'node:fs'
import { categories } from '../src/data/products.js'

const token = process.env.SANITY_TOKEN

if (!token) {
  console.error('Error: No token found. Run: set SANITY_TOKEN=your-token')
  process.exit(1)
}

const client = createClient({
  projectId: 'futvebkt',
  dataset: 'production',
  apiVersion: '2025-01-01',
  token,
  useCdn: false,
})

for (const category of categories) {
  for (const item of category.items) {
    const documentId = `product-${item.id}`

    // Skip products that were already imported
    const existing = await client.getDocument(documentId)
    if (existing) {
      console.log(`Skipped (already added): ${item.name}`)
      continue
    }

    // Upload the photo, then create the product
    const asset = await client.assets.upload(
      'image',
      createReadStream(`public${item.image}`),
      { filename: `${item.id}.jpeg` },
    )

    await client.createOrReplace({
      _id: documentId,
      _type: 'product',
      name: item.name,
      category: category.id,
      soldOut: false,
      image: {
        _type: 'image',
        asset: { _type: 'reference', _ref: asset._id },
      },
    })

    console.log(`Added: ${item.name}`)
  }
}

console.log('All done!')