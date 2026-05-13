import { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  CheckCircle2, Shield, Zap, Globe, ArrowRight, Play, Activity, Settings, 
  Coins, CreditCard, UserCheck, Wrench, Target, BarChart3 
} from 'lucide-react'
import { solutions } from '../lib/content'
import CTA from '../components/CTA'

export default function SolutionDetailPage() {
  const { slug } = useParams()
  const c = solutions[slug] || solutions.nxpi
  const [activeTab, setActiveTab] = useState('Overview')
  const [isSticky, setIsSticky] = useState(false)
  const navRef = useRef(null)

  const sectionRefs = {
    Overview: useRef(null),
    Capabilities: useRef(null),
    Comparison: useRef(null),
    'Use Cases': useRef(null),
    'Get Started': useRef(null)
  }

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        setIsSticky(window.scrollY > navRef.current.offsetTop)
      }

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

  const iconMap = {
    zap: <Zap size={20} />,
    tool: <Settings size={20} />,
    activity: <Activity size={20} />,
    shield: <Shield size={20} />,
    currency: <Coins size={20} />,
    'credit-card': <CreditCard size={20} />,
    'user-focus': <UserCheck size={20} />,
    maintenance: <Wrench size={20} />,
    strategy: <Target size={20} />,
    reporting: <BarChart3 size={20} />
  }

  return (
    <div className="bg-white min-h-screen text-black">
      
      {/* Hero Section */}
      <section ref={sectionRefs.Overview} className="relative pt-64 pb-48 overflow-hidden bg-[var(--color-navy)] text-center">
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

      {/* Proof Points Strip */}
      <div className="bg-white border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {c.proofPoints.map((point, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="text-[var(--color-primary)] mb-3 opacity-40">
                  {iconMap[point.icon]}
                </div>
                <div className="text-4xl font-black text-black tracking-tighter mb-1">{point.number}</div>
                <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em]">{point.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Sub-Nav */}
      <div 
        ref={navRef}
        className={`z-40 w-full transition-all duration-300 ${isSticky ? 'fixed top-20 bg-white/80 backdrop-blur-xl border-b border-black/5 shadow-sm' : 'relative bg-white border-b border-black/5'}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 h-16 flex items-center">
          <div className="flex gap-10">
            {Object.keys(sectionRefs).map((tab) => (
              <button
                key={tab}
                onClick={() => scrollToSection(tab)}
                className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all relative py-5
                  ${activeTab === tab ? 'text-[var(--color-primary)]' : 'text-black/40 hover:text-black'}`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="subnav-solutions" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-primary)]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Capabilities Pillars */}
      <section ref={sectionRefs.Capabilities} className="py-40 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="flex flex-col gap-12 lg:gap-24">
            {c.capabilities.map((cap, i) => (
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
                  <div className="lg:w-[40%] p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-black/5 flex flex-col justify-center bg-white relative z-10">
                    <span className="text-[10px] font-bold text-[var(--boomi-blue)] tracking-[0.3em] uppercase mb-8 font-mono">
                      {cap.tag}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold text-black mb-5 tracking-tighter leading-tight">
                      {cap.title}
                    </h3>
                    <p className="text-black/50 text-lg leading-relaxed font-medium mb-8">
                      {cap.body}
                    </p>
                    <button className="btn-premium-blue !py-4 !px-8 self-start mt-6">
                      Request a Demo
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className={`lg:w-[60%] p-10 lg:p-14 flex items-center justify-center bg-zinc-50/20 relative overflow-hidden`}>
                    <div className="relative z-10 text-center">
                      <div className={`text-7xl md:text-8xl font-black mb-3 bg-gradient-to-r ${cap.color} bg-clip-text text-transparent tracking-tighter leading-none`}>
                        {cap.stat}
                      </div>
                      <div className="text-[11px] font-bold text-black/20 uppercase tracking-[0.3em] font-mono">
                        {cap.statLabel}
                      </div>
                    </div>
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

      {/* Comparison Table */}
      <section ref={sectionRefs.Comparison} className="py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="text-center mb-24">
            <span className="text-[10px] font-bold text-[var(--color-primary)] tracking-[0.3em] uppercase mb-6 block font-mono">
              {c.comparison.subtitle}
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tighter leading-[0.9]">
              {c.comparison.title}
            </h2>
          </div>

          <div className="bg-white border border-black/5 rounded-[3rem] overflow-hidden shadow-[0_40px_120px_-20px_rgba(0,0,0,0.12)] max-w-5xl mx-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-black/5 border-b border-black/5">
                  {c.comparison.headers.map((h, i) => (
                    <th key={i} className={`px-12 py-8 text-[11px] font-bold uppercase tracking-[0.2em] font-mono ${i === 3 ? 'text-black bg-white' : 'text-black/40'}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.comparison.rows.map((row, i) => (
                  <tr key={i} className="border-b border-black/5 last:border-0 hover:bg-black/[0.01] transition-colors">
                    <td className="px-12 py-8 text-sm font-bold text-black/60 tracking-tight">{row.feature}</td>
                    <td className="px-12 py-8 text-sm text-black/40 font-medium">{row.sap}</td>
                    <td className="px-12 py-8 text-sm text-black/40 font-medium">{row.sf}</td>
                    <td className="px-12 py-8 font-black text-[var(--color-primary)] text-sm bg-white/50">{row.nxpi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section ref={sectionRefs['Use Cases']} className="py-40 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
            <div className="max-w-4xl">
              <span className="text-[10px] font-bold text-[var(--color-primary)] tracking-[0.3em] uppercase mb-8 block font-mono">
                ENTERPRISE PROOF POINTS
              </span>
              <h2 className="text-4xl md:text-7xl font-bold text-black tracking-tighter leading-[0.9] mb-10">
                {c.useCaseSectionHeading || "Built for Organizations That Can't Afford to Get AI Wrong"}
              </h2>
            </div>
            <button className="px-10 py-5 rounded-full bg-black text-white font-bold text-[10px] tracking-[0.2em] uppercase hover:bg-zinc-800 transition-all flex items-center gap-3">
              Request Case Studies <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.useCases.map((useCase, i) => {
              const themeColors = {
                'Order-to-Cash': 'bg-blue-50/50 border-blue-500/10 text-blue-600',
                'Source-to-Pay': 'bg-emerald-50/50 border-emerald-500/10 text-emerald-600',
                'Shop Floor': 'bg-orange-50/50 border-orange-500/10 text-orange-600',
                'Maintenance': 'bg-indigo-50/50 border-indigo-500/10 text-indigo-600',
                'Quality': 'bg-purple-50/50 border-purple-500/10 text-purple-600',
                'ESG': 'bg-teal-50/50 border-teal-500/10 text-teal-600'
              }
              const currentTheme = themeColors[useCase.industry] || 'bg-white border-black/5 text-black'

              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`group relative overflow-hidden rounded-[2rem] border transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ${currentTheme}`}
                >
                  {/* Visual Header */}
                  {useCase.image && (
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={useCase.image} 
                        alt={useCase.title}
                        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-80 ${
                        useCase.industry === 'Order-to-Cash' ? 'from-blue-50' :
                        useCase.industry === 'Source-to-Pay' ? 'from-emerald-50' :
                        useCase.industry === 'Shop Floor' ? 'from-orange-50' :
                        useCase.industry === 'Maintenance' ? 'from-indigo-50' :
                        useCase.industry === 'Quality' ? 'from-purple-50' :
                        'from-teal-50'
                      }`} />
                    </div>
                  )}

                  <div className="relative z-10 flex flex-col h-full p-8 pt-6">
                    <div className="flex items-start justify-between mb-6">
                      <div className="p-3 rounded-xl bg-white shadow-sm ring-1 ring-black/5">
                        {iconMap[useCase.icon] || <Activity size={20} />}
                      </div>
                      <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-40">
                        {useCase.industry}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-4 tracking-tight">
                      {useCase.title}
                    </h3>
                    <p className="text-black/60 text-xs leading-relaxed font-medium line-clamp-3 mb-8">
                      {useCase.body}
                    </p>
                    
                    <div className="mt-auto flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.15em] opacity-0 group-hover:opacity-100 transition-all">
                      Analysis Report <ArrowRight size={10} />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section ref={sectionRefs['Get Started']} className="py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {c.getStarted.steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-12 rounded-[2.5rem] border border-black/5 hover:border-black/10 transition-all group"
              >
                <div className="text-6xl font-black text-black/[0.03] absolute top-8 right-12 group-hover:text-[var(--color-primary)]/10 transition-colors">0{i+1}</div>
                <h4 className="text-xl font-bold text-black mb-4 tracking-tight">{step.title}</h4>
                <p className="text-black/50 text-sm font-medium leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  )
}
