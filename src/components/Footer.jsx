import { categories, whatsappNumber } from '../data/products'

const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Fareedah Signature, I would like to make an order.')}`

function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-3">
        {/* Brand */}
        <div>
          <img
            src="/images/logo.jpeg"
            alt="Fareedah Signature"
            className="size-24 rounded-full bg-white object-cover"
          />
          <p className="mt-4 font-serif text-2xl font-semibold">
            Fareedah Signature
          </p>
          <p className="mt-1 italic text-white/70">
            Step out in Style
          </p>
        </div>

        {/* Shop links */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white/70">
            Shop
          </h2>
          <ul className="mt-4 space-y-3">
            {categories.map((category) => (
              <li key={category.id}>
                <a href={`#${category.id}`} className="hover:text-blush hover:underline">
                  {category.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white/70">
            Contact Us
          </h2>
          <ul className="mt-4 space-y-3">
            <li>📍 Osogbo, Iree &amp; Igbajo, Osun State</li>
            <li>
              <a href="tel:+2348142352744" className="hover:text-blush hover:underline">
                📞 0814 235 2744
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/fareedah.signature/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blush hover:underline"
              >
                📸 @fareedah.signature
              </a>
            </li>
          </ul>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-pink px-8 text-sm font-semibold text-white transition-colors hover:bg-pink-dark"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <p className="border-t border-white/15 px-4 py-6 text-center text-sm text-white/60">
        © 2026 Fareedah Signature. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer