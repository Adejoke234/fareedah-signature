import { useEffect, useRef, useState } from 'react'
import { formatPrice, makeAskLink } from '../data/helpers'

function ProductModal({ product, onClose }) {
  const dialogRef = useRef(null)
  const [activeImage, setActiveImage] = useState(0)
  const images = product.images || [product.image]

  // Open the popup as soon as it appears
  useEffect(() => {
    dialogRef.current.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="product-title"
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-2xl bg-white p-0 text-charcoal backdrop:bg-charcoal/60"
    >
      <div className="relative grid gap-6 p-5 md:grid-cols-2 md:p-8">
        {/* Close button */}
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-full bg-white text-charcoal shadow hover:bg-blush"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
            <path d="m6 6 12 12M6 18 18 6" />
          </svg>
        </button>

        {/* Photos */}
        <div>
          <img
            src={images[activeImage]}
            alt={product.name}
            className="aspect-square w-full rounded-xl bg-blush object-cover"
          />

          {images.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {images.map((url, index) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show photo ${index + 1}`}
                  aria-current={index === activeImage}
                  className={`size-16 overflow-hidden rounded-lg border-2 ${
                    index === activeImage ? 'border-pink' : 'border-transparent'
                  }`}
                >
                  <img src={url} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <h2 id="product-title" className="pr-12 font-serif text-3xl font-semibold">
            {product.name}
          </h2>

          <p className="mt-3 text-xl font-semibold">
            {product.price ? formatPrice(product.price) : 'Ask for price'}
          </p>

          {product.soldOut && (
            <p className="mt-3 inline-block self-start rounded-full bg-charcoal px-3 py-1 text-sm font-semibold text-white">
              Sold out
            </p>
          )}

          {product.colours.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-charcoal/70">
                Colours
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {product.colours.map((colour) => (
                  <li key={colour} className="rounded-full border border-charcoal/20 px-4 py-2 text-sm">
                    {colour}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.sizes.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-charcoal/70">
                Sizes
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <li key={size} className="rounded-full border border-charcoal/20 px-4 py-2 text-sm">
                    {size}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.description && (
            <p className="mt-6 leading-7 text-charcoal/80">
              {product.description}
            </p>
          )}

          <div className="mt-auto pt-8">
            {product.soldOut ? (
              <span className="flex min-h-12 items-center justify-center rounded-full bg-charcoal/10 px-6 font-semibold text-charcoal/60">
                Sold out
              </span>
            ) : (
              <a
                href={makeAskLink(product)}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-12 items-center justify-center rounded-full bg-pink px-6 font-semibold text-white transition-colors hover:bg-pink-dark"
              >
                Ask on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}

export default ProductModal