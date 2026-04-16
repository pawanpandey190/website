import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

// Anchor links go to /#section so they work from any page
const navLinks = [
  { label: 'Platform', href: '/#platform' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Use Cases', href: '/#usecases' },
  { label: 'Pricing', href: '/#pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  const handleLinkClick = (to) => {
    // If navigating to the exact same place (path + hash), manually scroll
    const [path, h] = to.split('#')
    const targetHash = h ? '#' + h : ''

    if (pathname === path && hash === targetHash) {
      if (targetHash) {
        const element = document.getElementById(h)
        if (element) element.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-navy/90 backdrop-blur-md border-b border-white/8' : ''
        }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo — always goes to home */}
        <Link to="/" onClick={() => handleLinkClick('/')} className="flex items-baseline gap-0.5 group">
          <span className="text-2xl font-black text-white tracking-tight leading-none">NX</span>
          <span className="text-2xl font-black text-gold leading-none">π</span>
          <span className="ml-3 text-xs font-semibold text-g400 tracking-widest uppercase hidden sm:block">
            by Negentrophi
          </span>
        </Link>

        {/* Desktop nav — use Link for SPA navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => handleLinkClick(link.href)}
              className="text-sm font-medium text-g400 hover:text-white transition-colors duration-150"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/#pricing"
            onClick={() => handleLinkClick('/#pricing')}
            className="text-sm font-medium text-g400 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <ThemeToggle />
          <Link
            to="/#cta"
            onClick={() => handleLinkClick('/#cta')}
            className="btn-primary text-sm"
          >
            Request Demo
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-g400 hover:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-navy2 border-b border-white/8 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => {
                setOpen(false)
                handleLinkClick(link.href)
              }}
              className="text-sm font-medium text-g400 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle compact />
          <Link
            to="/#cta"
            onClick={() => {
              setOpen(false)
              handleLinkClick('/#cta')
            }}
            className="btn-primary text-sm text-center mt-2"
          >
            Request Demo
          </Link>
        </div>
      )}
    </header>
  )
}
