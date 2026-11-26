import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Product name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Bags', value: 'bags'},
          {title: 'Shoes', value: 'shoes'},
          {title: 'Slippers', value: 'slippers'},
          {title: 'Jewellery', value: 'jewellery'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Main photo',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'moreImages',
      title: 'More photos (optional)',
      description: 'Other angles or colours of the same product.',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
      options: {layout: 'grid'},
    }),
    defineField({
      name: 'price',
      title: 'Price (₦)',
      type: 'number',
      description: 'Leave empty if you want customers to ask for the price.',
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'sizes',
      title: 'Sizes (optional)',
      description: 'Type a size and press Enter. Example: 38, 39, 40 or Small, Large.',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'colours',
      title: 'Colours (optional)',
      description: 'Type a colour and press Enter. Example: Black, Pink, Gold.',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'soldOut',
      title: 'Sold out',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'description',
      title: 'Description (optional)',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'category', media: 'image'},
  },
})