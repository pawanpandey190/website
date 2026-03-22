import { motion } from 'framer-motion'
import { AlertTriangle, Clock, Layers } from 'lucide-react'
import { problem } from '../lib/content'
import { useTheme } from '../context/ThemeContext'

const icons = [AlertTriangle, Clock, Layers]
const colors = {
  red:    { border: '#EF4444', darkBg: 'rgba(239,68,68,0.08)',  lightBg: 'rgba(239,68,68,0.07)',  text: '#EF4444' },
  orange: { border: '#F97316', darkBg: 'rgba(249,115,22,0.08)', lightBg: 'rgba(249,115,22,0.07)', text: '#F97316' },
  yellow: { border: '#F59E0B', darkBg: 'rgba(245,158,11,0.08)', lightBg: 'rgba(245,158,11,0.07)', text: '#B45309' },
}

export default function Problem() {
  const { isDark } = useTheme()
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
                  borderColor: isDark ? `${c.border}33` : `${c.border}55`,
                  background: isDark ? c.darkBg : c.lightBg,
                  boxShadow: isDark
                    ? `0 4px 24px rgba(0,0,0,0.3), 0 0 40px ${c.border}12`
                    : `0 2px 16px rgba(0,0,0,0.06), 0 0 24px ${c.border}18`,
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

                <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--color-text)' }}>{pain.title}</h3>
                <p className="text-g400 text-sm leading-relaxed mb-6">{pain.body}</p>

                {/* Stat */}
                <div className="border-t pt-4" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}>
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
