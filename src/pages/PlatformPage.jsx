import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Shield, Zap, Globe, ArrowRight, Play, ExternalLink } from 'lucide-react'
import { platformPage as c } from '../lib/content'
import CTA from '../components/CTA'

export default function PlatformPage() {
  const [activeTab, setActiveTab] = useState('Overview')
  const [isSticky, setIsSticky] = useState(false)
  const navRef = useRef(null)
  const sectionRefs = {
    Overview: useRef(null),
    Capabilities: useRef(null),
    Architecture: useRef(null),
    Integrations: useRef(null),
    Security: useRef(null)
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

  return (
    <div className="bg-white min-h-screen text-black">
      
      {/* Hero Section - Centered Navy */}
      <section ref={sectionRefs.Overview} className="relative pt-64 pb-48 overflow-hidden bg-[var(--color-navy)] text-center">
        {/* Concentric Circle Pattern (Boomi-style) */}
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
            <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-10 leading-[0.9]">
              {c.hero.heading}
            </h1>
            <p className="text-xl md:text-2xl text-white/60 font-medium max-w-3xl mx-auto leading-relaxed mb-16">
              {c.hero.subtext}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="px-12 py-6 rounded-full bg-white text-black font-bold text-xs tracking-[0.2em] uppercase hover:bg-zinc-100 transition-all active:scale-95 flex items-center gap-4 shadow-2xl">
                <Play size={18} fill="currentColor" />
                {c.hero.primaryCTA}
              </button>
              <button className="px-12 py-6 rounded-full bg-white/5 border border-white/10 text-white font-bold text-xs tracking-[0.2em] uppercase hover:bg-white/10 transition-all active:scale-95">
                {c.hero.secondaryCTA}
              </button>
            </div>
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
            {['Overview', 'Capabilities', 'Architecture', 'Integrations', 'Security'].map((tab) => (
              <button
                key={tab}
                onClick={() => scrollToSection(tab)}
                className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all relative py-5
                  ${activeTab === tab ? 'text-[var(--color-primary)]' : 'text-black/40 hover:text-black'}`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="subnav" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-primary)]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Capabilities Section - The Pillars */}
      <section ref={sectionRefs.Capabilities} className="py-40 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="flex flex-col gap-12 lg:gap-24">
            {c.pillars.map((pillar, i) => (
              <motion.div
                key={pillar.tag}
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
                    <span className="text-[10px] font-bold text-[var(--boomi-blue)] tracking-[0.3em] uppercase mb-8 font-mono">
                      {pillar.tag}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold text-black mb-5 tracking-tighter leading-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-black/50 text-lg leading-relaxed font-medium mb-8">
                      {pillar.body}
                    </p>
                    <button className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-black/30 group-hover:text-[var(--color-primary)] transition-all">
                      Explore Capacity
                      <div className="w-5 h-px bg-current opacity-20 group-hover:w-10 transition-all" />
                    </button>
                  </div>

                  {/* Right Side: High-Impact Stats/Visual (60%) */}
                  <div className={`lg:w-[60%] p-10 lg:p-14 flex items-center justify-center bg-zinc-50/20 relative overflow-hidden`}>
                    <div className="relative z-10 text-center">
                      <div className={`text-7xl md:text-8xl font-black mb-3 bg-gradient-to-r ${pillar.color} bg-clip-text text-transparent tracking-tighter leading-none`}>
                        {pillar.stat}
                      </div>
                      <div className="text-[11px] font-bold text-black/20 uppercase tracking-[0.3em] font-mono">
                        {pillar.statLabel}
                      </div>
                    </div>
                    
                    {/* Decorative Background for the Stat Side */}
                    <div className="absolute inset-0 opacity-[0.02]">
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-[15px] border-black rounded-full" />
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[15px] border-black rounded-full" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section - The Synaptic Stack (Circular Diagram) */}
      <section ref={sectionRefs.Architecture} className="py-40 bg-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            
            {/* Diagram Side */}
            <div className="relative aspect-square flex items-center justify-center">
              {/* Concentric Circles */}
              {[320, 480, 640, 800].map((size, i) => (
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
              
              {/* Center Core */}
              <motion.div 
                className="w-40 h-40 rounded-full bg-[var(--color-navy)] flex items-center justify-center text-white font-bold text-xl shadow-2xl relative z-10"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
              >
                NXπ
                <div className="absolute inset-0 rounded-full animate-ping bg-white/20" />
              </motion.div>

              {/* Layer Nodes */}
              {c.architecture.layers.map((layer, i) => {
                const angle = (i * 90) * (Math.PI / 180)
                const radius = 240 + (i * 0) // Stay on outer rings
                const x = Math.cos(angle) * 180
                const y = Math.sin(angle) * 180
                
                return (
                  <motion.div
                    key={layer.name}
                    className="absolute z-20 flex flex-col items-center gap-3"
                    style={{ x, y }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + (i * 0.2) }}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-white border border-black/10 shadow-2xl flex items-center justify-center text-[var(--color-primary)] group-hover:scale-110 transition-transform duration-500">
                      <Zap size={24} />
                    </div>
                    <span className="text-[11px] font-bold text-black uppercase tracking-[0.2em] bg-white px-4 py-2 rounded-xl border border-black/5 shadow-lg whitespace-nowrap group-hover:border-[var(--color-primary)]/20 transition-all">
                      {layer.name}
                    </span>
                  </motion.div>
                )
              })}
            </div>

            {/* Content Side */}
            <div>
              <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-8 block font-mono">
                ARCHITECTURAL DNA
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-black mb-10 tracking-tighter leading-[0.9]">
                {c.architecture.title}
              </h2>
              <p className="text-xl text-black/50 font-medium leading-relaxed mb-16">
                {c.architecture.subtitle} Our stack is designed to process chaotic enterprise signals through a structured reasoning protocol.
              </p>
              
              <div className="space-y-6">
                {c.architecture.layers.map((layer, i) => (
                  <motion.div 
                    key={layer.name}
                    className="relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-pink-500/50 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 transition-all duration-500 group"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="bg-white px-8 py-6 rounded-[15px] flex gap-8 items-center h-full">
                      <div className="text-4xl font-black text-black/5 font-mono group-hover:text-[var(--color-primary)] transition-colors shrink-0">
                        0{i + 1}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-black mb-1 tracking-tight">{layer.name}</h4>
                        <p className="text-sm text-black/50 font-medium leading-relaxed">{layer.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section ref={sectionRefs.Integrations} className="py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          {c.detailedFeatures.map((feature, idx) => (
            <div key={idx} className={`flex flex-col lg:flex-row items-center gap-20 mb-40 last:mb-0 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div 
                className="flex-1"
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-[10px] font-bold text-[var(--color-primary)] tracking-[0.3em] uppercase mb-8 block font-mono">
                  {feature.tag}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-black mb-8 tracking-tighter leading-tight">
                  {feature.title}
                </h2>
                <p className="text-lg text-black/50 font-medium leading-relaxed mb-10">
                  {feature.body}
                </p>
                <div className="grid grid-cols-1 gap-4">
                  {feature.bullets.map((bullet, i) => (
                    <motion.div 
                      key={i} 
                      className="relative p-[1px] rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:scale-[1.02] transition-transform duration-300"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="bg-white px-5 py-3 rounded-[11px] flex items-center gap-4">
                        <CheckCircle2 size={16} className="text-blue-500 shrink-0" />
                        <span className="text-[13px] font-bold text-black/80 tracking-tight leading-tight">{bullet}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <motion.div 
                className="flex-1 relative aspect-video rounded-[3rem] overflow-hidden border border-black/5 shadow-2xl"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Security & Compliance Section */}
      <section ref={sectionRefs.Security} className="py-40 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="text-center mb-32">
            <span className="text-[10px] font-bold text-[var(--color-primary)] tracking-[0.3em] uppercase mb-6 block font-mono">
              {c.security.eyebrow}
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tighter leading-[0.9]">
              {c.security.heading}
            </h2>
          </div>

          <div className="bg-white border border-black/5 rounded-[3rem] overflow-hidden shadow-[0_40px_120px_-20px_rgba(0,0,0,0.12)] max-w-5xl mx-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-black/5 border-b border-black/5">
                  <th className="px-12 py-8 text-[11px] font-bold text-black/40 uppercase tracking-[0.2em] font-mono">Capabilities</th>
                  <th className="px-12 py-8 text-[11px] font-bold text-black uppercase tracking-[0.2em] font-mono bg-white">NXπ Protocol</th>
                  <th className="px-12 py-8 text-[11px] font-bold text-black/40 uppercase tracking-[0.2em] font-mono">Legacy AI</th>
                </tr>
              </thead>
              <tbody>
                {c.security.comparison.map((row, i) => (
                  <tr key={i} className="border-b border-black/5 last:border-0 hover:bg-black/[0.01] transition-colors">
                    <td className="px-12 py-8 text-sm font-bold text-black/60 tracking-tight">{row.feature}</td>
                    <td className="px-12 py-8 font-black text-[var(--color-primary)] text-sm bg-white/50">
                      {typeof row.nxpi === 'boolean' ? (row.nxpi ? <CheckCircle2 size={20} /> : '—') : row.nxpi}
                    </td>
                    <td className="px-12 py-8 text-black/30 text-sm font-medium">
                      {typeof row.legacy === 'boolean' ? (row.legacy ? <CheckCircle2 size={20} /> : '—') : row.legacy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-20 flex justify-center gap-10">
             <div className="flex items-center gap-4 px-8 py-4 rounded-2xl bg-white border border-black/5 shadow-sm">
                <Shield size={20} className="text-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-widest text-black/60 font-mono">SOC 2 Type II</span>
             </div>
             <div className="flex items-center gap-4 px-8 py-4 rounded-2xl bg-white border border-black/5 shadow-sm">
                <Globe size={20} className="text-blue-500" />
                <span className="text-xs font-bold uppercase tracking-widest text-black/60 font-mono">GDPR Compliant</span>
             </div>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  )
}
