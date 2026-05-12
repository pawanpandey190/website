import { motion } from 'framer-motion'
import { testimonials } from '../lib/content'

export default function Testimonials() {
  return (
    <section className="py-40 bg-zinc-50 border-b border-black/5">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          className="text-center mb-32"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Customer Stories</span>
          <h2 className="section-heading mb-8 leading-[0.9]">
            Deployed in production. Trusted by enterprise teams.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="bg-white border border-black/5 rounded-[2.5rem] p-12 flex flex-col hover:border-black/10 transition-all group shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Quote */}
              <p className="text-black text-lg leading-relaxed font-medium flex-1 mb-12 italic opacity-70">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-6 border-t border-black/5 pt-10">
                <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm shadow-lg">
                  {t.initials}
                </div>
                <div>
                  <div className="text-lg font-bold text-black tracking-tight">{t.name}</div>
                  <div className="text-[11px] font-bold text-black/30 uppercase tracking-[0.2em] mt-1 font-mono">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Metrics strip */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {[
            { n: '< 500ms', l: 'RAG Retrieval' },
            { n: '99.9%', l: 'Uptime SLA' },
            { n: '10x', l: 'Efficiency' },
            { n: 'SOC 2', l: 'Compliance' },
          ].map((m, i) => (
            <div
              key={i}
              className="bg-white border border-black/5 rounded-3xl p-12 text-center hover:border-black/10 transition-all group shadow-sm hover:shadow-md"
            >
              <div className="text-5xl font-bold text-black mb-4 tracking-tighter group-hover:scale-110 transition-transform">{m.n}</div>
              <div className="text-[11px] font-bold text-black/30 uppercase tracking-[0.3em] font-mono">{m.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
