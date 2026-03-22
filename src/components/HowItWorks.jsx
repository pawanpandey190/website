import { motion } from 'framer-motion'
import { howItWorks } from '../lib/content'

const stepColors = [
  '#6D28D9', '#7C3AED', '#8B5CF6', '#0891B2',
  '#22D3EE', '#059669', '#34D399', '#F59E0B',
]

export default function HowItWorks() {
  return (
    <section id="howitworks" className="py-24 bg-navy2 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(rgba(109,40,217,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">{howItWorks.eyebrow}</span>
          <h2 className="section-heading max-w-3xl mx-auto mb-4">{howItWorks.heading}</h2>
          <p className="section-subtext max-w-xl mx-auto">{howItWorks.subtext}</p>
        </motion.div>

        {/* Steps grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {howItWorks.steps.map((step, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              {/* Circle */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-black mb-3 relative"
                style={{
                  background: `${stepColors[i]}20`,
                  border: `2px solid ${stepColors[i]}50`,
                  color: stepColors[i],
                  boxShadow: `0 0 16px ${stepColors[i]}20`,
                }}
              >
                {step.num}
              </div>

              {/* Connector line */}
              {i < howItWorks.steps.length - 1 && (
                <div
                  className="absolute hidden lg:block h-0.5 w-full"
                  style={{ background: `${stepColors[i]}30`, top: '24px', left: '50%' }}
                />
              )}

              <div className="text-sm font-bold text-white mb-1">{step.name}</div>
              <div className="text-xs text-g500 leading-snug">{step.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-5 py-2"
            style={{
              background: 'var(--glass-bg)',
              backdropFilter: 'var(--glass-blur)',
              WebkitBackdropFilter: 'var(--glass-blur)',
              border: '1px solid var(--glass-border)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            <span className="text-sm text-g400">
              Every step is tracked in real-time — ingest progress visible per document in the admin panel
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
