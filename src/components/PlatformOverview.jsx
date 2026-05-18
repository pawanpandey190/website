import { motion } from 'framer-motion'
import { platform } from '../lib/content'
import { ArrowRight, Layers, Bot, GitMerge, Database, Cpu } from 'lucide-react'
import { useDemoModal } from '../context/DemoModalContext'

const icons = [Layers, Cpu, GitMerge, Bot, Database]

export default function PlatformOverview() {
  const { openDemoModal } = useDemoModal()

  return (
    <section id="platform" className="py-24 bg-zinc-50 border-b border-[var(--color-border)]">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-eyebrow">Platform Architecture</div>
          <h2 className="section-heading">One Unified AI Stack</h2>
          <p className="section-subtext">
            {platform.subtext}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platform.layers.map((layer, i) => {
            const Icon = icons[i % icons.length] || Layers
            return (
              <motion.div
                key={i}
                className="p-8 rounded-xl bg-white border border-[var(--color-border)] hover:border-[var(--color-primary)]/20 transition-all group shadow-sm hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-12 h-12 rounded-lg bg-[var(--boomi-blue-light)] flex items-center justify-center mb-8 group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all text-[var(--color-primary)]">
                  <Icon size={20} />
                </div>
                
                <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">{layer.name}</h3>
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-8">{layer.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-10">
                  {layer.tech.map((t) => (
                    <span key={t} className="text-[10px] font-bold px-3 py-1.5 rounded-lg bg-[var(--zinc-100)] border border-[var(--color-border)] text-[var(--color-text-muted)] uppercase tracking-widest font-mono">
                      {t}
                    </span>
                  ))}
                </div>

                <button onClick={openDemoModal} className="btn-premium-blue !py-3 !px-6 !text-[9px] self-start mt-6">
                  Request a Demo <ArrowRight size={12} />
                </button>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
