import { useEffect, useState } from 'react'

const NAV_LINKS = ['Collection', 'Lookbook', 'About', 'Journal']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-sm border-b border-petal/40 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 grid grid-cols-3 items-center">
        {/* Left — nav links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.slice(0, 2).map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-body text-[0.65rem] tracking-[0.2em] uppercase text-bark/60 hover:text-rose transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-bark"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
            <line x1="0" y1="1" x2="22" y2="1" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="0" y1="8" x2="22" y2="8" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="0" y1="15" x2="22" y2="15" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </button>

        {/* Center — logo */}
        <div className="flex flex-col items-center">
          <span className="font-display text-bark text-xl tracking-[0.35em] uppercase">
            FLORA
          </span>
          <span className="font-serif italic text-fog text-[0.55rem] tracking-widest -mt-0.5">
            slow fashion
          </span>
        </div>

        {/* Right — nav links + icons */}
        <div className="flex items-center justify-end gap-6">
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.slice(2).map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-body text-[0.65rem] tracking-[0.2em] uppercase text-bark/60 hover:text-rose transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
          {/* Search */}
          <button className="text-bark/60 hover:text-rose transition-colors duration-300" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="7.5" cy="7.5" r="6" stroke="currentColor" strokeWidth="1.3"/>
              <line x1="12" y1="12" x2="17" y2="17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
            </svg>
          </button>
          {/* Cart */}
          <button className="text-bark/60 hover:text-rose transition-colors duration-300 relative" aria-label="Cart">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M1 1h3l2 9h8l2-6H5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="8" cy="15.5" r="1" fill="currentColor"/>
              <circle cx="13" cy="15.5" r="1" fill="currentColor"/>
            </svg>
            <span className="absolute -top-1.5 -right-1.5 bg-rose text-cream text-[0.5rem] w-3.5 h-3.5 rounded-full flex items-center justify-center font-body">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-cream/98 border-t border-petal/30 px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="font-body text-sm tracking-[0.2em] uppercase text-bark/70 hover:text-rose transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
