import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Landmark, Zap, Globe, Target, Network, Activity, Terminal, Cpu, Brain, CheckCircle2 } from 'lucide-react'
import { aboutContent as c } from '../lib/pages-content'
import CTA from '../components/CTA'

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('Framework')
  const [isSticky, setIsSticky] = useState(false)
  const navRef = useRef(null)
  const sectionRefs = {
    Framework: useRef(null),
    Principles: useRef(null),
    Services: useRef(null),
    Leadership: useRef(null),
    Product: useRef(null)
  }

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        setIsSticky(window.scrollY > navRef.current.offsetTop)
      }

      // Update active tab based on scroll position
      const scrollPos = window.scrollY + 200
      Object.entries(sectionRefs).forEach(([name, ref]) => {
        if (ref.current && scrollPos >= ref.current.offsetTop && scrollPos < ref.current.offsetTop + ref.current.offsetHeight) {
          setActiveTab(name)
        }
      })
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (name) => {
    const ref = sectionRefs[name]
    if (ref.current) {
      window.scrollTo({
        top: ref.current.offsetTop - 80,
        behavior: 'smooth'
      })
    }
  }

  const serviceIcons = {
    network: <Network className="text-black" />,
    activity: <Activity className="text-black" />,
    terminal: <Terminal className="text-black" />,
    cpu: <Cpu className="text-black" />,
    brain: <Brain className="text-black" />,
    shield: <Shield className="text-black" />
  }

  return (
    <div className="bg-white min-h-screen text-black">
      
      {/* Hero Section - Centered Navy */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)] text-center">
        {/* Concentric Circle Pattern */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] pointer-events-none opacity-20">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
              style={{ width: i * 250, height: i * 250 }}
            />
          ))}
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[var(--boomi-blue)] rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500 rounded-full blur-[100px] animate-pulse delay-700" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.3em] uppercase mb-8 block font-mono">
              {c.hero.eyebrow}
            </span>
            <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-10 leading-[0.9]">
              {c.hero.headline}
            </h1>
            <p className="text-xl md:text-2xl text-white/60 font-medium max-w-3xl mx-auto leading-relaxed">
              {c.hero.subtext}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky Sub-Nav */}
      <div 
        ref={navRef}
        className={`z-40 w-full transition-all duration-300 ${isSticky ? 'fixed top-20 bg-white/80 backdrop-blur-xl border-b border-black/5 shadow-sm' : 'relative bg-white border-b border-black/5'}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 h-16 flex items-center">
          <div className="flex gap-10">
            {['Framework', 'Principles', 'Services', 'Leadership', 'Product'].map((tab) => (
              <button
                key={tab}
                onClick={() => scrollToSection(tab)}
                className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all relative py-5
                  ${activeTab === tab ? 'text-[var(--color-primary)]' : 'text-black/40 hover:text-black'}`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="subnav-about" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-primary)]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Strategic Framework Section */}
      <section ref={sectionRefs.Framework} className="py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="text-center mb-32">
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 block font-mono">
              {c.framework.eyebrow}
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tighter leading-[0.9]">
              {c.framework.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(c.framework.items).map(([key, item], i) => {
              const icons = {
                name: <Landmark size={24} />,
                purpose: <Zap size={24} />,
                vision: <Globe size={24} />,
                mission: <Target size={24} />
              }
              return (
                <motion.div
                  key={key}
                  className="relative p-[1px] rounded-[2.5rem] bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 transition-all duration-500 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="bg-white p-12 rounded-[2.4rem] h-full flex flex-col justify-center shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-black/5">
                    <div className="w-16 h-16 rounded-2xl bg-zinc-50 border border-black/5 flex items-center justify-center mb-10 group-hover:bg-black group-hover:text-white transition-all duration-500">
                      {icons[key]}
                    </div>
                    <h3 className="text-2xl font-bold text-black mb-4 tracking-tight">{item.title}</h3>
                    <p className="text-black/50 text-lg leading-relaxed font-medium whitespace-pre-line">{item.body}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Founding Principles - Synaptic Stack Style */}
      <section ref={sectionRefs.Principles} className="py-40 bg-zinc-50 overflow-hidden border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            {/* Content Side */}
            <div>
              <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-8 block font-mono">
                {c.principles.eyebrow}
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-black mb-10 tracking-tighter leading-[0.9]">
                {c.principles.title}
              </h2>
              <div className="space-y-6">
                {c.principles.items.map((p, i) => (
                  <motion.div 
                    key={i}
                    className="relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-pink-500/50 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 transition-all duration-500 group"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="bg-white px-8 py-6 rounded-[15px] flex gap-8 items-center h-full">
                      <div className="text-4xl font-black text-black/5 font-mono group-hover:text-[var(--color-primary)] transition-colors shrink-0">
                        {p.num}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-black mb-1 tracking-tight">{p.title}</h4>
                        <p className="text-sm text-black/50 font-medium leading-relaxed line-clamp-2">{p.body}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Visual Part */}
            <div className="relative aspect-square flex items-center justify-center">
               {[320, 480, 640].map((size, i) => (
                <motion.div
                  key={size}
                  className="absolute border border-black/5 rounded-full"
                  style={{ width: size, height: size }}
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                />
              ))}
              <div className="w-32 h-32 rounded-full bg-black flex items-center justify-center text-white font-bold text-xl relative z-10">
                CORE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Scrolling Pillars Style */}
      <section ref={sectionRefs.Services} className="py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="text-center mb-32">
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 block font-mono">
              {c.services.eyebrow}
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tighter leading-[0.9]">
              {c.services.heading}
            </h2>
            <p className="text-xl text-black/50 font-medium max-w-2xl mx-auto mt-8 leading-relaxed">
              {c.services.subtext}
            </p>
          </div>

          <div className="flex flex-col gap-12 lg:gap-24">
            {c.services.items.map((svc, i) => (
              <motion.div
                key={i}
                className="sticky top-32 lg:top-40 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ zIndex: i + 1 }}
              >
                <div className="bg-white rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_20px_80px_-20px_rgba(0,0,0,0.12)] border border-black/5 hover:border-black/10 transition-all duration-500">
                  {/* Left Side: Text Content (40%) */}
                  <div className="lg:w-[40%] p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-black/5 flex flex-col justify-center bg-white relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-zinc-50 border border-black/5 flex items-center justify-center mb-8 group-hover:bg-black group-hover:text-white transition-all duration-500">
                       {serviceIcons[svc.icon]}
                    </div>
                    <h3 className="text-3xl font-bold text-black mb-5 tracking-tighter leading-tight">
                      {svc.title}
                    </h3>
                    <p className="text-black/50 text-lg leading-relaxed font-medium mb-8">
                      {svc.body}
                    </p>
                  </div>

                  {/* Right Side: Visual Section (60%) */}
                  <div className={`lg:w-[60%] p-10 lg:p-14 flex items-center justify-center bg-zinc-50/20 relative overflow-hidden`}>
                    <div className="relative z-10 text-center">
                      <div className="text-7xl font-black mb-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tighter leading-none opacity-10">
                        0{i+1}
                      </div>
                    </div>
                    <div className="absolute inset-0 opacity-[0.02]">
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-[15px] border-black rounded-full" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section ref={sectionRefs.Leadership} className="py-40 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="text-center mb-32">
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-6 block font-mono">
              {c.leadership.founders.eyebrow}
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tighter leading-[0.9]">
              {c.leadership.founders.heading}
            </h2>
            <p className="text-xl text-black/50 font-medium max-w-3xl mx-auto mt-8 leading-relaxed whitespace-pre-line">
              {c.leadership.founders.story}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-40">
            {c.leadership.founders.items.map((f, i) => (
              <motion.div
                key={i}
                className="group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden mb-8 border border-black/5 grayscale hover:grayscale-0 transition-all duration-700 bg-black/[0.02]">
                  <img src={f.image} alt={f.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-2 tracking-tight">{f.name}</h3>
                <p className="text-black/40 text-[10px] font-bold tracking-[0.3em] uppercase font-mono">{f.designation}</p>
              </motion.div>
            ))}
          </div>

          {/* Advisory Board */}
          <div className="text-center mb-24">
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4 block font-mono">
              {c.leadership.advisors.eyebrow}
            </span>
            <h2 className="text-3xl font-bold text-black tracking-tight">{c.leadership.advisors.heading}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-5xl mx-auto">
            {c.leadership.advisors.items.map((adv, i) => (
              <motion.div
                key={i}
                className="text-center group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 border border-black/5 grayscale group-hover:grayscale-0 transition-all duration-500 bg-black/[0.02]">
                  <img src={adv.image} alt={adv.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100" />
                </div>
                <h4 className="text-black font-bold text-base mb-2">{adv.name}</h4>
                <p className="text-black/40 text-[10px] font-bold tracking-[0.2em] uppercase font-mono">{adv.designation}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Callout Section */}
      <section ref={sectionRefs.Product} className="py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div
            className="relative p-[1px] rounded-[4rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-[0_40px_100px_rgba(0,0,0,0.1)] overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white p-24 rounded-[3.9rem] text-center">
              <div className="relative z-10 max-w-3xl mx-auto">
                <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-8 block font-mono">{c.product.eyebrow}</span>
                <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tighter mb-8 leading-[1]">{c.product.heading}</h2>
                <p className="text-xl text-zinc-500 font-medium mb-12 leading-relaxed">{c.product.body}</p>
                <Link to={c.product.ctaHref} className="bg-black text-white px-12 py-6 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-zinc-800 transition-all inline-flex items-center gap-4 mx-auto w-fit shadow-xl">
                  {c.product.cta}
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTA />
    </div>
  )
}
