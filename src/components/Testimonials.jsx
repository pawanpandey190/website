import { motion } from 'framer-motion'
import { testimonials } from '../lib/content'

const stars = '★★★★★'

export default function Testimonials() {
  return (
    <section className="py-24 bg-navy2">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Customer Stories</span>
          <h2 className="section-heading max-w-2xl mx-auto mb-4">
            Deployed in production. Trusted by enterprise teams.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="bg-navy3 border border-white/8 rounded-xl p-6 flex flex-col relative overflow-hidden"
              style={{ boxShadow: 'var(--shadow-card)' }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              {/* Decorative quote mark */}
              <div
                className="absolute top-3 right-4 text-6xl font-black leading-none select-none"
                style={{ color: `${t.color}10`, fontFamily: 'Georgia, serif' }}
              >
                "
              </div>

              {/* Stars */}
              <div className="text-gold text-sm mb-4 tracking-wider">{stars}</div>

              {/* Quote */}
              <p className="text-g400 text-sm leading-relaxed italic flex-1 mb-6">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-white/8 pt-4">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{t.name}</div>
                  <div className="text-xs text-g500 mt-0.5">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Metrics strip */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {[
            { n: '< 500ms', l: 'Average RAG retrieval time' },
            { n: '99.9%', l: 'Platform uptime SLA' },
            { n: '10x', l: 'Faster than manual analysis' },
            { n: 'SOC 2', l: 'Compliance-ready architecture' },
          ].map((m, i) => (
            <div
              key={i}
              className="rounded-xl p-5 text-center"
              style={{
                background: 'var(--glass-bg)',
                backdropFilter: 'var(--glass-blur)',
                WebkitBackdropFilter: 'var(--glass-blur)',
                border: '1px solid var(--glass-border)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="text-2xl font-black text-gold mb-1">{m.n}</div>
              <div className="text-xs text-g500 font-medium">{m.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
