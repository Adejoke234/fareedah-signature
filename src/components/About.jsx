const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'size-7',
  'aria-hidden': true,
}

const promises = [
  {
    title: 'Trendy Styles',
    text: 'The latest bags, shoes and jewellery.',
    icon: (
      <svg {...iconProps}>
        <path d="M6 3h12l4 6-10 12L2 9z" />
        <path d="M2 9h20M12 21 8 9l4-6 4 6-4 12" />
      </svg>
    ),
  },
  {
    title: 'Top Quality',
    text: 'Pieces chosen to look good and last.',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </svg>
    ),
  },
  {
    title: 'Affordable Prices',
    text: 'Style that fits your budget.',
    icon: (
      <svg {...iconProps}>
        <path d="M7 10v11H4V10h3z" />
        <path d="M7 10l4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 17.6 21H7" />
      </svg>
    ),
  },
  {
    title: 'Shop with Confidence',
    text: 'Chat with us before you buy.',
    icon: (
      <svg {...iconProps}>
        <path d="M5 8h14l-1 13H6L5 8z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
    ),
  },
]

function About() {
  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-pink">
            About Us
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-charcoal md:text-5xl">
            Fashion at its Best
          </h2>
          <div aria-hidden="true" className="mx-auto mt-5 h-px w-24 bg-gold" />
          <p className="mt-6 text-lg leading-8 text-charcoal/80">
            Fareedah Signature brings you beautiful bags, shoes, slippers and
            jewellery in Osogbo, Iree and Igbajo, Osun State. Every piece is
            chosen to help you look good, feel great and step out in style.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {promises.map((promise) => (
            <li
              key={promise.title}
              className="flex flex-col items-center rounded-2xl bg-blush p-6 text-center"
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-pink text-white ring-4 ring-gold/40">
                {promise.icon}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">
                {promise.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-charcoal/75">
                {promise.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About