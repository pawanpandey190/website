import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { useCases } from '../lib/content'

const tabColors = ['#6D28D9', '#0891B2', '#059669', '#F59E0B']

export default function UseCases() {
  const [active, setActive] = useState(0)
  const uc = useCases[active]

  return (
    <section id="usecases" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Use Cases</span>
          <h2 className="section-heading max-w-2xl mx-auto mb-4">
            Real applications. Measurable outcomes.
          </h2>
          <p className="section-subtext max-w-xl mx-auto">
            Built from actual enterprise deployments — not theoretical scenarios.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {useCases.map((uc, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                active === i
                  ? 'text-navy font-bold'
                  : 'text-g400 bg-navy2 border border-white/8 hover:text-white'
              }`}
              style={
                active === i
                  ? { background: tabColors[i], color: '#fff' }
                  : {}
              }
            >
              {uc.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="bg-navy2 border border-white/8 rounded-2xl overflow-hidden"
            style={{ boxShadow: 'var(--shadow-elevated)' }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: info */}
              <div className="p-8 lg:p-10">
                <div
                  className="inline-block text-xs font-bold tracking-widest uppercase px-2.5 py-1 rounded mb-4"
                  style={{
                    color: tabColors[active],
                    background: `${tabColors[active]}15`,
                    border: `1px solid ${tabColors[active]}30`,
                  }}
                >
                  {uc.label}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-snug">{uc.title}</h3>
                <p className="text-g400 text-base leading-relaxed mb-8">{uc.body}</p>

                <div className="space-y-3">
                  <div className="text-xs font-bold text-g500 uppercase tracking-widest mb-3">Outcomes</div>
                  {uc.outcomes.map((o, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" style={{ color: tabColors[active] }} />
                      <span className="text-sm text-g400">{o}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: workflow visualization */}
              <div
                className="p-8 lg:p-10 flex flex-col justify-center"
                style={{ background: 'rgba(0,0,0,0.2)', borderLeft: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="text-xs font-bold text-g500 uppercase tracking-widest mb-6">Workflow Pipeline</div>
                <div className="space-y-3">
                  {uc.workflow.map((step, i) => (
                    <div key={i} className="flex items-center gap-3">
                      {/* Node */}
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0"
                        style={{
                          background: `${tabColors[active]}20`,
                          color: tabColors[active],
                          border: `1px solid ${tabColors[active]}40`,
                        }}
                      >
                        {i + 1}
                      </div>
                      <div className="flex-1 text-sm font-medium text-white">{step}</div>
                      {i < uc.workflow.length - 1 && (
                        <ArrowRight size={14} className="text-g600" />
                      )}
                    </div>
                  ))}
                </div>

                <div
                  className="mt-8 p-4 rounded-lg text-sm"
                  style={{
                    background: `${tabColors[active]}10`,
                    border: `1px solid ${tabColors[active]}25`,
                    color: tabColors[active],
                  }}
                >
                  <span className="font-bold">Fully configurable</span> in the Visual Workflow Builder — no code required.
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
