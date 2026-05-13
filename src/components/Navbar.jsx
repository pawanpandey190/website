import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react'

const navItems = [
  {
    label: 'Platform',
    items: [
      { name: 'NXπ platform', href: '/platform', desc: 'Unified zero-latency intelligence architecture' },
      { name: 'GAP-Filling Intelligence', href: '/gap-intelligence', desc: 'Eliminate the gap between signal and action' },
      { name: 'Capabilities', href: '/platform#capabilities', desc: '17 integrated modules for production workloads' },
      { name: 'Use Cases', href: '/platform#use-cases', desc: 'Real enterprise deployments and outcomes' },
      { name: 'How It Works', href: '/platform#how-it-works', desc: '8-step traceable RAG pipeline architecture' },
      { name: 'Connector Ecosystem', href: '/integrations', desc: '400+ pre-built synaptic links to any enterprise app' },
    ]
  },
  {
    label: 'Solutions',
    items: [
      { name: 'Finance Automation', href: '/solutions/finance', desc: 'AI CFO Co-Pilot and autonomous financial operations' },
      { name: 'Manufacturing Intelligence', href: '/solutions/operations', desc: 'Industry 5.0 production line optimization' },
      { name: 'Supply Chain Orchestration', href: '/solutions/supply-chain', desc: 'Autonomous control tower for global logistics' },
      { name: 'Healthcare Intelligence', href: '/solutions/healthcare', desc: 'HIPAA-compliant patient data reasoning' },
      { name: 'Order-to-Cash', href: '/solutions/order-to-cash', desc: 'Accelerate revenue cycles with multi-agent logic' },
      { name: 'Hire-to-Retire', href: '/solutions/hire-to-retire', desc: 'Unified employee lifecycle management' },
      { name: 'ERP Modernization', href: '/solutions/erp-modernization', desc: 'Modernize SAP/Oracle without data migration' },
    ]
  },
  {
    label: 'Resources',
    items: [
      { name: 'Documentation', href: '/docs', desc: 'API references and architectural guides' },
      { name: 'Trust & Compliance', href: '/security', desc: 'Enterprise security and data governance' },
      { name: 'Release Notes', href: '/blog', desc: 'Latest updates and platform innovations' },
    ]
  },
  {
    label: 'Company',
    items: [
      { name: 'About Negentrophi', href: '/about', desc: 'Our mission to eliminate decision latency' },
      { name: 'Contact Sales', href: '/contact', desc: 'Schedule a personalized platform demo' },
    ]
  }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const { pathname, hash } = useLocation()

  const handleLinkClick = (to) => {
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
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${scrolled ? 'bg-white/80 backdrop-blur-xl border-black/5' : 'bg-transparent border-transparent'
        }`}
    >
      <nav className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-16">
          {/* Logo */}
          <Link to="/" onClick={() => handleLinkClick('/')} className="flex items-center gap-4 group">
            <div className="flex items-center gap-3">
              {/* Official Logo Image */}
              <div className="relative h-10 w-auto shrink-0">
                <img 
                  src="/images/logo-official.png" 
                  alt="Negentrophi" 
                  className={`h-full w-auto object-contain transition-all duration-500 ${
                    !scrolled ? 'brightness-0 invert' : ''
                  }`}
                />
              </div>
            </div>

            {/* Vertical Divider */}
            <div className={`h-6 w-px ${scrolled ? 'bg-black/10' : 'bg-white/20'} transition-colors duration-500`} />

            {/* Platform Shorthand - Multi-Tier Style */}
            <div className="flex flex-col">
              <div className={`flex items-baseline font-black transition-colors duration-500 ${scrolled ? 'text-[var(--color-primary)]' : 'text-white'}`} style={{ fontFamily: "'Poppins', sans-serif" }}>
                <span className="text-xl tracking-tight">NXπ</span>
              </div>
              <div className={`text-[8px] font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${scrolled ? 'text-black/30' : 'text-white/30'}`}>
                Platform
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item, index) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className={`flex items-center gap-2 px-5 py-2 text-[11px] font-black tracking-[0.15em] uppercase transition-all duration-300
                  ${activeDropdown === index
                    ? 'text-[var(--color-primary)]'
                    : scrolled ? 'text-black/80 hover:text-[var(--color-primary)]' : 'text-white/90 hover:text-white'}`}>
                  {item.label}
                  <ChevronDown size={12} className={`transition-transform duration-300 opacity-50 ${activeDropdown === index ? 'rotate-180 opacity-100 text-[var(--color-primary)]' : ''}`} />
                </button>

                {/* Dropdown Panel */}
                <div className={`absolute top-full left-0 w-[22rem] pt-6 transition-all duration-300 origin-top-left
                  ${activeDropdown === index ? 'opacity-100 scale-100 pointer-events-auto translate-y-0' : 'opacity-0 scale-95 pointer-events-none -translate-y-2'}`}>
                  <div className="bg-white border border-black/5 rounded-2xl shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] p-2 overflow-hidden backdrop-blur-2xl">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.href}
                        onClick={() => handleLinkClick(subItem.href)}
                        className="block p-4 rounded-xl hover:bg-[var(--boomi-blue-light)] transition-all group/link"
                      >
                        <div className="text-[13px] font-bold text-black group-hover/link:text-[var(--color-primary)] group-hover/link:translate-x-1 transition-all flex items-center justify-between">
                          {subItem.name}
                          <ArrowRight size={14} className="opacity-0 group-hover/link:opacity-100 transition-all -translate-x-2 group-hover/link:translate-x-0" />
                        </div>
                        <div className="text-[11px] text-[var(--color-text-muted)] mt-1.5 font-medium leading-relaxed">{subItem.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <Link
              to="/pricing"
              onClick={() => handleLinkClick('/pricing')}
              className={`px-5 py-2 text-[11px] font-black tracking-[0.15em] uppercase transition-all duration-300 ${scrolled ? 'text-black/80 hover:text-black' : 'text-white/90 hover:text-white'}`}
            >
              Pricing
            </Link>
          </div>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-6">
          <Link
            to="/#login"
            onClick={() => handleLinkClick('/#login')}
            className={`text-[11px] font-black transition-colors tracking-[0.15em] uppercase px-2 ${scrolled ? 'text-black/80 hover:text-black' : 'text-white/90 hover:text-white'}`}
          >
            Log In
          </Link>
          <Link
            to="/contact"
            className={`px-8 py-3.5 rounded-full font-bold text-[11px] tracking-[0.15em] uppercase transition-all ${scrolled ? 'bg-black text-white hover:bg-zinc-800' : 'bg-white text-black hover:bg-zinc-100'
              }`}
          >
            Contact Sales
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`lg:hidden p-2 transition-colors ${scrolled ? 'text-black/40 hover:text-black' : 'text-white/40 hover:text-white'}`}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-black/5 px-8 py-10 flex flex-col gap-10 max-h-[85vh] overflow-y-auto animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <div key={item.label}>
              <div className="text-[10px] font-bold text-[var(--color-primary)] uppercase tracking-[0.3em] mb-6">{item.label}</div>
              <div className="flex flex-col gap-6 pl-4 border-l border-[var(--color-primary)]/10">
                {item.items.map((subItem) => (
                  <Link
                    key={subItem.name}
                    to={subItem.href}
                    onClick={() => {
                      setOpen(false)
                      handleLinkClick(subItem.href)
                    }}
                    className="flex flex-col gap-1"
                  >
                    <span className="text-base font-bold text-black tracking-tight">{subItem.name}</span>
                    <span className="text-[11px] text-[var(--color-text-muted)] font-medium leading-relaxed">{subItem.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-6 pt-10 border-t border-black/5">
            <Link to="/#login" onClick={() => setOpen(false)} className="text-base font-bold text-black tracking-tight">Log In</Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="bg-[var(--color-primary)] text-white px-8 py-4 rounded-full font-bold text-xs tracking-widest uppercase text-center shadow-lg shadow-[#4B4FE2]/20"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
