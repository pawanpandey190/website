import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { cta } from '../lib/content'

export default function CTA() {
  const [email, setEmail] = useState('')

  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-navy2" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="absolute"
        style={{
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(109,40,217,0.15) 0%, transparent 65%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div
        className="absolute"
        style={{
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 65%)',
          top: '50%',
          right: '10%',
          transform: 'translateY(-50%)',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{
              background: 'var(--glass-bg)',
              backdropFilter: 'var(--glass-blur)',
              WebkitBackdropFilter: 'var(--glass-blur)',
              border: '1px solid rgba(245,158,11,0.30)',
              boxShadow: '0 0 16px rgba(245,158,11,0.10)',
            }}
          >
            <Zap size={12} className="text-gold" />
            <span className="text-xs font-bold text-gold tracking-widest uppercase">
              {cta.eyebrow}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-4">
            {cta.heading}
          </h2>

          <p className="text-g400 text-lg leading-relaxed mb-10">{cta.subtext}</p>

          {/* Email form */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={cta.placeholder}
              className="flex-1 bg-navy3 border border-white/12 rounded-xl px-5 py-3.5 text-white text-sm placeholder-g500 focus:outline-none focus:border-gold/50 transition-colors"
            />
            <button className="btn-primary-glow flex items-center justify-center gap-2 whitespace-nowrap">
              {cta.button}
              <ArrowRight size={15} />
            </button>
          </div>

          <p className="text-g500 text-xs">{cta.note}</p>
        </motion.div>
      </div>
    </section>
  )
}
