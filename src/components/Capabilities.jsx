import { motion } from 'framer-motion'
import { capabilities } from '../lib/content'

const gradients = [
  'linear-gradient(135deg, #4F46E5, #8B5CF6)',
  'linear-gradient(135deg, #8B5CF6, #22D3EE)',
  'linear-gradient(135deg, #0891B2, #059669)',
  'linear-gradient(135deg, #059669, #22D3EE)',
  'linear-gradient(135deg, #F59E0B, #F97316)',
  'linear-gradient(135deg, #DC2626, #F97316)',
]

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-24 bg-navy2 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Capabilities</span>
          <h2 className="section-heading max-w-2xl mx-auto mb-4">
            Every tool your enterprise AI stack needs — unified
          </h2>
          <p className="section-subtext max-w-xl mx-auto">
            17 integrated feature modules built for production workloads. Each one enterprise-grade, each one interconnected.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((cap, i) => (
            <motion.div
              key={i}
              className="bg-navy3 border border-white/8 rounded-xl overflow-hidden relative"
              style={{ boxShadow: 'var(--shadow-card)' }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              {/* Gradient top border */}
              <div className="h-0.5 w-full" style={{ background: gradients[i] }} />

              <div className="p-6">
                <div className="text-3xl mb-4">{cap.icon}</div>
                <h3 className="text-base font-bold text-white mb-2">{cap.title}</h3>
                <p className="text-g400 text-sm leading-relaxed mb-5">{cap.body}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-g400 bg-white/5 border border-white/8 rounded-full px-2.5 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
