import { motion } from 'framer-motion'
import { AlertTriangle, Clock, Layers } from 'lucide-react'
import { problem } from '../lib/content'

const icons = [AlertTriangle, Clock, Layers]

export default function Problem() {
  return (
    <section id="problem" className="py-40 relative bg-zinc-50 border-b border-black/5">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          className="mb-32 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6">{problem.eyebrow}</div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-black tracking-tight mb-10 max-w-5xl mx-auto leading-[0.9]">{problem.heading}</h2>
          <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto">{problem.subtext}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problem.pains.map((pain, i) => {
            const Icon = icons[i] || AlertTriangle
            return (
              <motion.div
                key={i}
                className="group p-12 rounded-[2.5rem] bg-white border border-black/5 hover:border-black/10 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-16 h-16 rounded-[1.5rem] bg-black/[0.03] border border-black/5 flex items-center justify-center mb-12 group-hover:bg-black group-hover:text-white transition-all">
                  <Icon size={24} />
                </div>

                <h3 className="text-2xl font-bold text-black mb-4 tracking-tight">{pain.title}</h3>
                <p className="text-zinc-500 text-base leading-relaxed font-medium mb-12">
                  {pain.body}
                </p>

                <div className="pt-12 border-t border-black/5">
                  <div className="text-5xl font-bold text-black mb-3 tracking-tighter">
                    {pain.stat}
                  </div>
                  <div className="text-[10px] font-bold text-black/20 tracking-[0.2em] uppercase font-mono">
                    {pain.statLabel}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
