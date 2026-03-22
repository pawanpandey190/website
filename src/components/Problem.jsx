import { motion } from 'framer-motion'
import { AlertTriangle, Clock, Layers } from 'lucide-react'
import { problem } from '../lib/content'

const icons = [AlertTriangle, Clock, Layers]
const colors = {
  red:    { border: '#EF4444', bg: 'rgba(239,68,68,0.08)', text: '#EF4444' },
  orange: { border: '#F97316', bg: 'rgba(249,115,22,0.08)', text: '#F97316' },
  yellow: { border: '#F59E0B', bg: 'rgba(245,158,11,0.08)', text: '#F59E0B' },
}

export default function Problem() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">{problem.eyebrow}</span>
          <h2 className="section-heading max-w-3xl mx-auto mb-4">{problem.heading}</h2>
          <p className="section-subtext max-w-xl mx-auto">{problem.subtext}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problem.pains.map((pain, i) => {
            const Icon = icons[i]
            const c = colors[pain.color]
            return (
              <motion.div
                key={i}
                className="rounded-xl p-6 border relative overflow-hidden"
                style={{
                  borderColor: `${c.border}33`,
                  background: c.bg,
                  boxShadow: `0 4px 24px rgba(0,0,0,0.3), 0 0 40px ${c.border}12`,
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: c.border }} />

                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: `${c.border}20` }}
                >
                  <Icon size={20} style={{ color: c.border }} />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{pain.title}</h3>
                <p className="text-g400 text-sm leading-relaxed mb-6">{pain.body}</p>

                {/* Stat */}
                <div className="border-t border-white/8 pt-4">
                  <div className="text-3xl font-black mb-1" style={{ color: c.text }}>
                    {pain.stat}
                  </div>
                  <div className="text-xs text-g500 leading-snug">{pain.statLabel}</div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
