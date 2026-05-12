import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { useCases } from '../lib/content'

export default function UseCases() {
  const [active, setActive] = useState(0)
  const uc = useCases[active]

  return (
    <section id="usecases" className="py-40 bg-white border-b border-black/5">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Solutions</span>
          <h2 className="section-heading mb-8 leading-[0.9]">
            Built for your specific role.
          </h2>
          <p className="section-subtext">
            Discover how different departments leverage NXπ to eliminate decision latency.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-24">
          {useCases.map((ucItem, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-10 py-4 text-[11px] font-bold transition-all rounded-full border uppercase tracking-[0.2em] font-mono ${
                active === i
                  ? 'bg-black text-white border-black shadow-[0_10px_30px_rgba(0,0,0,0.1)]'
                  : 'text-black/30 border-black/5 hover:border-black/20 hover:text-black'
              }`}
            >
              {ucItem.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-[3rem] border border-black/5 overflow-hidden max-w-6xl mx-auto shadow-[0_20px_60px_rgba(0,0,0,0.03)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: info */}
              <div className="p-16 lg:p-24">
                <div className="text-[11px] font-bold text-black/30 uppercase tracking-[0.3em] mb-12 font-mono">
                  {uc.label}
                </div>
                <h3 className="text-5xl font-bold text-black mb-10 tracking-tight leading-[0.8]">{uc.title}</h3>
                <p className="text-zinc-500 text-lg leading-relaxed mb-20 font-medium">{uc.body}</p>

                <div className="space-y-10">
                  <div className="text-[11px] font-bold text-black/20 uppercase tracking-[0.3em] mb-8 font-mono">Measurable Outcomes</div>
                  {uc.outcomes.map((o, i) => (
                    <div key={i} className="flex items-start gap-8">
                      <CheckCircle2 size={24} className="text-black mt-1 shrink-0" />
                      <span className="text-lg font-medium text-zinc-500 leading-tight">{o}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: workflow visualization */}
              <div className="p-16 lg:p-24 bg-black/[0.01] border-l border-black/5 flex flex-col justify-center">
                <div className="text-[11px] font-bold text-black/20 uppercase tracking-[0.3em] mb-16 font-mono">Pipeline Architecture</div>
                <div className="space-y-10 relative">
                  {/* Connecting Line */}
                  <div className="absolute left-[31px] top-6 bottom-6 w-px bg-black/10 z-0" />
                  
                  {uc.workflow.map((step, i) => (
                    <div key={i} className="flex items-center gap-10 relative z-10">
                      {/* Node */}
                      <div className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0 bg-white border border-black/10 text-black shadow-lg">
                        {i + 1}
                      </div>
                      <div className="flex-1 text-lg font-bold text-black bg-white border border-black/5 p-6 rounded-2xl shadow-sm">
                        {step}
                      </div>
                    </div>
                  ))}
                </div>

                <a href="#learn-more" className="mt-20 flex items-center gap-4 text-[11px] font-bold text-black/40 uppercase tracking-[0.2em] hover:text-black hover:gap-6 transition-all font-mono">
                  Documentation <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
