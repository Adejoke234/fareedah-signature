import { useState } from 'react'
import { useProducts } from '../data/useProducts'
import { formatPrice, makeAskLink } from '../data/helpers'
import ProductModal from './ProductModal'

function Products() {
  const categories = useProducts()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const searchText = search.trim().toLowerCase()

  const visibleCategories = categories
    .filter((category) => activeCategory === 'all' || category.id === activeCategory)
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => item.name.toLowerCase().includes(searchText)),
    }))
    .filter((category) => category.items.length > 0)

  const filterButtons = [{ id: 'all', name: 'All' }, ...categories]

  return (
    <section id="new-arrivals" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="font-serif text-4xl font-semibold text-charcoal md:text-5xl">
          Our Products
        </h2>

        {/* Search box */}
        <div className="mt-8 max-w-md">
          <label htmlFor="product-search" className="text-sm font-medium text-charcoal">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="e.g. gold, sneakers, clutch"
            className="mt-2 min-h-12 w-full rounded-full border border-charcoal/20 bg-white px-5 text-charcoal placeholder:text-charcoal/50 focus:border-pink focus:outline-none"
          />
        </div>

        {/* Filter buttons */}
        <div className="mt-6 flex flex-wrap gap-2">
          {filterButtons.map((button) => {
            const isActive = activeCategory === button.id
            return (
              <button
                key={button.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(button.id)}
                className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-pink text-white'
                    : 'border border-pink bg-white text-pink hover:bg-pink hover:text-white'
                }`}
              >
                {button.name}
              </button>
            )
          })}
        </div>

        {/* Products */}
        {visibleCategories.length === 0 ? (
          <p className="mt-16 text-center text-lg text-charcoal/70">
            {search ? `No products found for “${search}”. Try another word.` : 'Loading products...'}
          </p>
        ) : (
          <div className="mt-12 space-y-20">
            {visibleCategories.map((category) => (
              <div key={category.id} id={category.id} className="scroll-mt-24">
                <h3 className="font-serif text-3xl font-semibold text-charcoal">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm text-charcoal/70">
                  {category.items.length} items
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                  {category.items.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col rounded-2xl border border-blush bg-white p-3 shadow-sm"
                    >
                      {/* Tap to see details */}
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(item)}
                        className="group flex flex-1 flex-col text-left"
                      >
                        <div className="relative overflow-hidden rounded-xl">
                          <img
                            src={item.image}
                            alt=""
                            loading="lazy"
                            className={`aspect-square w-full bg-blush object-cover transition-transform duration-500 group-hover:scale-105 ${item.soldOut ? 'opacity-50' : ''}`}
                          />
                          {item.soldOut && (
                            <span className="absolute left-2 top-2 rounded-full bg-charcoal px-3 py-1 text-xs font-semibold text-white">
                              Sold out
                            </span>
                          )}
                        </div>

                        <h4 className="mt-3 text-sm font-medium text-charcoal group-hover:text-pink md:text-base">
                          {item.name}
                        </h4>

                        <p className="mt-1 flex-1 text-sm font-semibold text-charcoal">
                          {item.price ? formatPrice(item.price) : 'Ask for price'}
                        </p>
                      </button>

                      {item.soldOut ? (
                        <span className="mt-3 flex min-h-11 items-center justify-center rounded-full bg-charcoal/10 px-4 text-center text-sm font-semibold text-charcoal/60">
                          Sold out
                        </span>
                      ) : (
                        <a
                          href={makeAskLink(item)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 flex min-h-11 items-center justify-center rounded-full bg-pink px-4 text-center text-sm font-semibold text-white transition-colors hover:bg-pink-dark"
                        >
                          Ask on WhatsApp
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product details popup */}
      {selectedProduct && (
        <ProductModal
          key={selectedProduct.id}
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  )
}

export default Products