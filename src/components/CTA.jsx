import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cta } from '../lib/content'

export default function CTA() {
  const [email, setEmail] = useState('')

  return (
    <section id="cta" className="py-40 relative overflow-hidden bg-[var(--color-navy)]">
      {/* Subtle blue glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-[var(--boomi-blue)]/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-[var(--boomi-blue)] font-bold text-sm uppercase tracking-[0.2em] mb-6">{cta.eyebrow}</div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-[0.9] tracking-tighter">{cta.heading}</h2>
          <p className="text-lg text-white/60 font-medium mb-16 leading-relaxed max-w-xl mx-auto">{cta.subtext}</p>

          {/* Email form */}
          <div className="flex flex-col sm:flex-row gap-6 max-w-2xl mx-auto mb-16">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={cta.placeholder}
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-10 py-6 text-white text-lg placeholder-white/20 focus:outline-none focus:border-[var(--boomi-blue)] transition-all font-medium"
            />
            <button className="bg-white text-black px-12 py-6 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all hover:bg-zinc-100 active:scale-95 flex items-center justify-center gap-4 group">
              {cta.button}
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="text-[10px] font-bold text-white/20 tracking-[0.3em] uppercase font-mono">{cta.note}</div>
        </motion.div>
      </div>
    </section>
  )
}
