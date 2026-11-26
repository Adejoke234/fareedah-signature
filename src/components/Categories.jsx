import { categories } from '../data/products'

function Categories() {
  return (
    <section id="categories" className="bg-blush py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-pink">
          Our Collections
        </p>
        <h2 className="mt-3 font-serif text-4xl font-semibold text-charcoal md:text-5xl">
          Shop by Category
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.map((category) => (
            <a key={category.id} href={`#${category.id}`} className="group block">
              <div className="overflow-hidden rounded-2xl bg-white">
                <img
                  src={category.items[0].image}
                  alt=""
                  className="aspect-3/4 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="mt-3 flex items-center justify-between">
                <h3 className="font-serif text-xl font-semibold text-charcoal md:text-2xl">
                  {category.name}
                </h3>
                <span className="text-sm font-semibold text-pink">
                  {category.items.length} →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories