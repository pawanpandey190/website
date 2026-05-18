import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Network, Users, Brain, Zap, Database, Shield, 
  ArrowRight, Play, CheckCircle2 
} from 'lucide-react'
import { pillarsContent } from '../lib/pages-content'
import CTA from '../components/CTA'

export default function PillarsPage() {
  const pc = pillarsContent

  const iconMap = {
    'pillar-1': Network,
    'pillar-2': Users,
    'pillar-3': Brain,
    'pillar-4': Zap,
    'pillar-5': Database,
    'pillar-6': Shield
  }

  // Handle initial scroll if hash is present
  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      const id = hash.replace('#', '')
      const element = document.getElementById(id)
      if (element) {
        setTimeout(() => {
          const offset = 120
          const elementPosition = element.getBoundingClientRect().top + window.scrollY
          window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
          })
        }, 300)
      }
    }
  }, [])

  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-[var(--boomi-blue)]/30">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)] text-center">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(var(--boomi-blue) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[1400px] pointer-events-none opacity-20">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
              style={{ width: i * 300, height: i * 300 }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">
              Platform Foundations
            </span>
            <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-12 leading-[0.85]">
              Platform Pillars
            </h1>
            <p className="text-xl text-white/50 font-medium max-w-3xl mx-auto leading-relaxed mb-16">
              {pc.hero.subtext}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pillars Content Section */}
      <div className="bg-zinc-50 pt-40 pb-64">
        {pc.pillars.map((pillar, i) => {
          const PillarIcon = iconMap[pillar.id] || Network
          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className="mb-48 last:mb-0 scroll-mt-32"
            >
              {/* Pillar Intro Header */}
              <div className="max-w-[1400px] mx-auto px-6 md:px-20 mb-24 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="max-w-4xl mx-auto"
                >
                  <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-8 block font-mono">PILLAR 0{i + 1}</span>
                  <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tighter leading-[0.9] mb-8">
                    {pillar.title}
                  </h2>
                  <p className="text-lg text-zinc-500 font-medium max-w-3xl mx-auto leading-relaxed">
                    {pillar.intro}
                  </p>
                </motion.div>
              </div>

              {/* Sticky Cards - REDUCED VERTICAL SIZE */}
              <div className="max-w-[1200px] mx-auto px-6 md:px-20 relative">
                {pillar.cards.map((card, cardIndex) => (
                  <motion.div
                    key={cardIndex}
                    className="sticky top-32 mb-10"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                    transition={{ duration: 0.6 }}
                    style={{ zIndex: i * 10 + cardIndex + 1 }}
                  >
                    {/* Reduced padding (p-12 instead of p-20) and min-h (40vh instead of 50vh) */}
                    <div className="bg-white rounded-[4rem] p-10 lg:p-14 shadow-[0_40px_100px_rgba(0,0,0,0.08)] border border-black/5 min-h-[40vh] flex flex-col justify-center relative overflow-hidden group">
                      
                      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-[0.02] group-hover:opacity-[0.05] group-hover:scale-110 transition-all duration-1000 pointer-events-none">
                        <PillarIcon size={600} strokeWidth={0.5} />
                      </div>

                      <div className="relative z-10 max-w-3xl">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center mb-8 shadow-2xl`}>
                          <PillarIcon size={26} />
                        </div>
                        
                        <h3 className="text-3xl md:text-4xl font-bold text-black mb-4 tracking-tighter leading-none">
                          {card.title}
                        </h3>

                        <p className="text-[10px] font-bold text-[var(--boomi-blue)] uppercase tracking-[0.4em] font-mono mb-6 opacity-60">
                           {card.tagline}
                        </p>
                        
                        <p className="text-zinc-500 text-base md:text-lg leading-relaxed font-medium mb-10">
                          {card.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
                          {card.stats.map((stat, si) => (
                            <div key={si} className="flex items-center gap-4 group/point">
                              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.color} shrink-0`} />
                              <span className="text-[10px] font-bold text-black/50 uppercase tracking-[0.2em] font-mono group-hover/point:text-black transition-colors">
                                {stat}
                              </span>
                            </div>
                          ))}
                        </div>
                        
                        <button className="mt-12 flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-[var(--boomi-blue)] hover:translate-x-2 transition-all">
                          Technical Specifications <ArrowRight size={14} />
                        </button>
                      </div>

                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      <CTA />
    </div>
  )
}
