import { useEffect, useRef, useState } from 'react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Categories', href: '#categories' },
  { label: 'Shop', href: '#new-arrivals' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  // Close the menu with Escape
  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-blush bg-white">
      <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative flex min-h-20 items-center justify-center md:justify-between">
          {/* Menu button (phones only) */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="absolute left-0 flex size-11 items-center justify-center text-charcoal md:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
              {isMenuOpen ? (
                <path d="m6 6 12 12M6 18 18 6" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Logo and name */}
          <a href="#home" onClick={closeMenu} className="flex items-center gap-3">
            <img
              src="/images/logo.jpeg"
              alt="Fareedah Signature"
              className="size-14 rounded-full object-cover"
            />
            <span className="hidden font-serif text-2xl font-semibold text-charcoal sm:inline">
              Fareedah Signature
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm font-medium text-charcoal transition-colors hover:text-pink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile menu */}
        <div id="mobile-menu" hidden={!isMenuOpen} className="border-t border-blush pb-5 pt-3 md:hidden">
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="flex min-h-11 items-center px-2 text-sm font-medium text-charcoal hover:text-pink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Navbar