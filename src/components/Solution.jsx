import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { solution } from '../lib/content'

const stepColors = ['#6D28D9', '#F59E0B', '#0891B2', '#059669']

export default function Solution() {
  return (
    <section className="py-24 bg-navy2 relative overflow-hidden">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(var(--dot-grid-color, rgba(255,255,255,0.025)) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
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
          <span className="section-eyebrow">{solution.eyebrow}</span>
          <h2 className="section-heading max-w-3xl mx-auto mb-4">{solution.heading}</h2>
          <p className="section-subtext max-w-xl mx-auto">{solution.subtext}</p>
        </motion.div>

        {/* Pipeline steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {/* Connecting line (desktop) */}
          <div className="absolute hidden lg:block top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-purple via-gold via-cyan to-teal opacity-30" />

          {solution.steps.map((step, i) => (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div
                className="rounded-xl p-6 h-full transition-all duration-300"
                style={{
                  background: 'var(--surface-1)',
                  border: '1px solid var(--glass-border)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {/* Step number + arrow */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-black"
                    style={{
                      background: `${stepColors[i]}20`,
                      color: stepColors[i],
                      border: `1px solid ${stepColors[i]}40`,
                    }}
                  >
                    {step.id}
                  </div>
                  {i < solution.steps.length - 1 && (
                    <ArrowRight size={16} className="text-g600 hidden lg:block" />
                  )}
                </div>

                {/* Label badge */}
                <div
                  className="inline-block text-xs font-bold tracking-widest uppercase px-2 py-0.5 rounded mb-3"
                  style={{
                    color: stepColors[i],
                    background: `${stepColors[i]}15`,
                  }}
                >
                  {step.label}
                </div>

                <h3 className="text-base font-bold mb-2" style={{ color: 'var(--color-text)' }}>{step.title}</h3>
                <p className="text-g400 text-sm leading-relaxed">{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
