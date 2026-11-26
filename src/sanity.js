import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 'futvebkt',
  dataset: 'production',
  apiVersion: '2025-01-01',
  useCdn: false,
})