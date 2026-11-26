const whatsappLink = 'https://wa.me/2348142352744?text=' +
  encodeURIComponent('Hello Fareedah Signature, I would like to make an order.')

function Hero() {
  return (
    <section className="bg-blush">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:gap-16 md:py-20">
        {/* Text */}
        <div className="order-2 md:order-1">
          <p className="text-sm font-semibold uppercase tracking-widest text-pink">
            New Collection
          </p>

          <h1 className="mt-4 font-serif text-5xl font-semibold leading-tight text-charcoal md:text-7xl">
            Step out in Style
          </h1>

          <p className="mt-6 max-w-md text-lg leading-8 text-charcoal/80">
            Beautiful bags, shoes, slippers and jewellery, chosen to make you
            look good and feel great. Shop in Osogbo, Iree and Igbajo.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#categories"
              className="inline-flex min-h-12 items-center justify-center bg-pink px-8 text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-pink-dark"
            >
              Shop Collection
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center border-2 border-pink px-8 text-sm font-semibold uppercase tracking-widest text-pink transition-colors hover:bg-pink hover:text-white"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>

        {/* Photo with gold frame */}
        <div className="relative order-1 md:order-2">
          <img
            src="/images/hero.jpeg"
            alt="Fareedah Signature bags, shoes and jewellery"
            className="aspect-4/5 w-full rounded-2xl bg-white object-cover md:aspect-auto md:h-140"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-xl border border-gold"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero