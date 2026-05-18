import { motion } from 'framer-motion'
import { ArrowRight, Box } from 'lucide-react'
import { hero } from '../lib/content'
import { useDemoModal } from '../context/DemoModalContext'

export default function Hero() {
  const { openDemoModal } = useDemoModal()

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)]">
      {/* Concentric Circle Pattern (Boomi-style) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] pointer-events-none opacity-20 z-0">
        {[1, 2, 3, 4, 5].map((i) => (
          <div 
            key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
            style={{ width: i * 250, height: i * 250 }}
          />
        ))}
      </div>

      {/* Boomi-style subtle gradient glow */}
      <div className="absolute inset-0 z-0 overflow-hidden flex justify-center items-center pointer-events-none">
        <div className="w-[1200px] h-[800px] bg-[var(--boomi-blue)]/20 rounded-full blur-[120px]" />
      </div>
      
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-3 rounded-full px-5 py-2 mb-8 bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
            <Box size={14} className="text-[var(--color-primary)]" />
            <span className="text-[11px] font-bold text-white/80 tracking-wider uppercase">
              {hero.eyebrow}
            </span>
            <ArrowRight size={14} className="text-white/40 group-hover:translate-x-1 transition-transform" />
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8 max-w-4xl mx-auto">
            {hero.headline}
          </h1>

          {/* Subtext */}
          <div className="max-w-2xl mx-auto mb-10">
            <p className="text-base md:text-lg text-white/60 leading-relaxed font-medium">
              {hero.subtext}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button onClick={openDemoModal} className="btn-primary w-full sm:w-auto text-center">
              {hero.cta_primary}
            </button>
            <a href="#platform" className="px-8 py-3.5 rounded-full border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition-all w-full sm:w-auto text-center">
              {hero.cta_secondary}
            </a>
          </div>
        </motion.div>
      </div>

    </section>
  )
}
