import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, ArrowRight, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDemoModal } from '../context/DemoModalContext'

const navItems = [
  {
    label: 'Platform',
    items: [
      { 
        name: 'Platform Pillars', 
        href: '/pillars', 
        desc: 'The six architectural anchors of the NXπ platform',
        subItems: [
          { name: 'Pillar 1: MCP Integration', href: '/pillars#pillar-1' },
          { name: 'Pillar 2: Multi-Agent', href: '/pillars#pillar-2' },
          { name: 'Pillar 3: Hybrid RAG', href: '/pillars#pillar-3' },
          { name: 'Pillar 4: Workflow Automation', href: '/pillars#pillar-4' },
          { name: 'Pillar 5: Unified Data', href: '/pillars#pillar-5' },
          { name: 'Pillar 6: Zero-Trust', href: '/pillars#pillar-6' },
        ]
      },
      { name: 'How It Works', href: '/platform#how-it-works', desc: '8-step traceable RAG pipeline architecture' },
      { name: 'Integrations', href: '/integrations', desc: '60+ integrations across ERP, CRM, databases, cloud, and LLM providers' },
    ]
  },
  {
    label: 'Solutions',
    items: [
      { name: 'Insight', href: '/solutions/insight', desc: 'CDO & CMO — Data fabric, hybrid RAG, and unified customer intelligence' },
      { name: 'Action', href: '/solutions/action', desc: 'COO & CEO — Visual workflows, process automation, and strategic AI consolidation' },
      { name: 'Strategy', href: '/solutions/strategy', desc: 'CFO, CISO & CIO — Token economics, zero-trust governance, and tool sprawl reduction' },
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
  const [expandedPillars, setExpandedPillars] = useState(false)
  const { pathname, hash } = useLocation()
  const { openDemoModal } = useDemoModal()

  const handleLinkClick = (to) => {
    const [path, h] = to.split('#')
    const targetHash = h ? '#' + h : ''

    if (pathname === path) {
      if (targetHash) {
        setTimeout(() => {
          const element = document.getElementById(h)
          if (element) {
            const offset = 100
            const elementPosition = element.getBoundingClientRect().top + window.scrollY
            window.scrollTo({
              top: elementPosition - offset,
              behavior: 'smooth'
            })
          }
        }, 100)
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
    setExpandedPillars(false)
  }, [pathname, hash])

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
            <div className={`h-6 w-px ${scrolled ? 'bg-black/10' : 'bg-white/20'} transition-colors duration-500`} />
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
                onMouseLeave={() => {
                  setActiveDropdown(null)
                  setExpandedPillars(false)
                }}
              >
                <button className={`flex items-center gap-2 px-5 py-2 text-[11px] font-black tracking-[0.15em] uppercase transition-all duration-300
                  ${activeDropdown === index
                    ? 'text-[var(--color-primary)]'
                    : scrolled ? 'text-black/80 hover:text-[var(--color-primary)]' : 'text-white/90 hover:text-white'}`}>
                  {item.label}
                  <ChevronDown size={12} className={`transition-transform duration-300 opacity-50 ${activeDropdown === index ? 'rotate-180 opacity-100 text-[var(--color-primary)]' : ''}`} />
                </button>

                {/* Dropdown Panel */}
                <div className={`absolute top-full left-0 w-[24rem] pt-6 transition-all duration-300 origin-top-left
                  ${activeDropdown === index ? 'opacity-100 scale-100 pointer-events-auto translate-y-0' : 'opacity-0 scale-95 pointer-events-none -translate-y-2'}`}>
                  <div className="bg-white border border-black/5 rounded-2xl shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] p-2 overflow-visible backdrop-blur-2xl relative">
                    {item.items.map((subItem) => (
                      <div key={subItem.name} className="relative group/item">
                        {subItem.subItems ? (
                          <div 
                            className="relative"
                            onMouseEnter={() => setExpandedPillars(true)}
                            onMouseLeave={() => setExpandedPillars(false)}
                          >
                            <Link 
                              to={subItem.href}
                              onClick={() => handleLinkClick(subItem.href)}
                              className={`block p-4 rounded-xl transition-all cursor-pointer ${expandedPillars ? 'bg-[var(--boomi-blue-light)] text-[var(--color-primary)]' : 'hover:bg-[var(--boomi-blue-light)] text-black'}`}
                            >
                              <div className={`text-[13px] font-bold flex items-center justify-between`}>
                                {subItem.name}
                                <ChevronRight size={14} className={`transition-transform duration-300 ${expandedPillars ? 'translate-x-1' : ''}`} />
                              </div>
                              <div className="text-[11px] text-[var(--color-text-muted)] mt-1.5 font-medium leading-relaxed">{subItem.desc}</div>
                            </Link>
                            
                            {/* Nested Pillars Menu - MOVED TO THE RIGHT */}
                            <AnimatePresence>
                              {expandedPillars && (
                                <motion.div 
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: -10 }}
                                  className="absolute top-0 left-full ml-2 w-[18rem] bg-white border border-black/5 rounded-2xl shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] p-2 backdrop-blur-2xl z-[60]"
                                >
                                  <div className="text-[9px] font-bold text-[var(--color-primary)] uppercase tracking-[0.3em] px-4 py-3 border-b border-black/5 mb-2">
                                    Platform Pillars
                                  </div>
                                  {subItem.subItems.map((pillar) => (
                                    <Link
                                      key={pillar.name}
                                      to={pillar.href}
                                      onClick={() => handleLinkClick(pillar.href)}
                                      className="block px-4 py-3 text-[11px] font-bold text-black/60 hover:text-[var(--color-primary)] hover:bg-[var(--boomi-blue-light)] rounded-lg transition-all flex items-center justify-between group/p"
                                    >
                                      {pillar.name}
                                      <ArrowRight size={12} className="opacity-0 group-hover/p:opacity-100 transition-all -translate-x-2 group-hover/p:translate-x-0" />
                                    </Link>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <Link
                            to={subItem.href}
                            onClick={() => handleLinkClick(subItem.href)}
                            onMouseEnter={() => setExpandedPillars(false)}
                            className="block p-4 rounded-xl hover:bg-[var(--boomi-blue-light)] transition-all group/link"
                          >
                            <div className="text-[13px] font-bold text-black group-hover/link:text-[var(--color-primary)] group-hover/link:translate-x-1 transition-all flex items-center justify-between">
                              {subItem.name}
                              <ArrowRight size={14} className="opacity-0 group-hover/link:opacity-100 transition-all -translate-x-2 group-hover/link:translate-x-0" />
                            </div>
                            <div className="text-[11px] text-[var(--color-text-muted)] mt-1.5 font-medium leading-relaxed">{subItem.desc}</div>
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <Link
              to="/partners"
              onClick={() => handleLinkClick('/partners')}
              className={`px-5 py-2 text-[11px] font-black tracking-[0.15em] uppercase transition-all duration-300 ${scrolled ? 'text-black/80 hover:text-black' : 'text-white/90 hover:text-white'}`}
            >
              Partners
            </Link>
          </div>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-6">
          <button
            onClick={() => openDemoModal()}
            className={`text-[11px] font-black transition-colors tracking-[0.15em] uppercase px-2 ${scrolled ? 'text-black/80 hover:text-black' : 'text-white/90 hover:text-white'}`}
          >
            Book Demo
          </button>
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
                  <div key={subItem.name} className="flex flex-col gap-4">
                    <Link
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
                    {subItem.subItems && (
                      <div className="grid grid-cols-2 gap-x-4 gap-y-2 ml-2">
                        {subItem.subItems.map((pillar) => (
                          <Link
                            key={pillar.name}
                            to={pillar.href}
                            onClick={() => {
                              setOpen(false)
                              handleLinkClick(pillar.href)
                            }}
                            className="text-[10px] font-bold text-black/40 uppercase tracking-widest py-2"
                          >
                            {pillar.name.split(':')[0]}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-6 pt-10 border-t border-black/5">
            <button onClick={() => { setOpen(false); openDemoModal(); }} className="text-left text-base font-bold text-black tracking-tight">Book Demo</button>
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
