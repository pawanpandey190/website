import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cta } from '../lib/content'

export default function CTA() {
  const [email, setEmail] = useState('')

  return (
    <section id="cta" className="py-32 relative overflow-hidden bg-zinc-50 border-t border-[var(--color-border)]">
      {/* Boomi-style subtle blue glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-[var(--boomi-blue)]/5 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-widest mb-6">{cta.eyebrow}</div>
          <h2 className="text-3xl md:text-5xl font-bold text-[var(--color-text)] mb-8 leading-tight">{cta.heading}</h2>
          <p className="text-base md:text-lg text-[var(--color-text-muted)] font-medium mb-12 leading-relaxed max-w-xl mx-auto">{cta.subtext}</p>

          {/* Email form */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-12">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={cta.placeholder}
              className="flex-1 bg-white border border-[var(--color-border)] rounded-full px-8 py-4 text-[var(--color-text)] text-sm placeholder-[var(--color-text-muted)]/50 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10 transition-all font-medium"
            />
            <button className="btn-primary flex items-center justify-center gap-3 group">
              {cta.button}
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="text-[11px] font-bold text-[var(--color-text-muted)]/40 tracking-widest uppercase">{cta.note}</div>
        </motion.div>
      </div>
    </section>
  )
}
