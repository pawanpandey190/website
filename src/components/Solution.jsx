import { motion } from 'framer-motion'
import { solution } from '../lib/content'

export default function Solution() {
  return (
    <section id="solution" className="py-40 bg-white relative overflow-hidden border-b border-black/5">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.1) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <motion.div
          className="mb-32 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6">{solution.eyebrow}</div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-black tracking-tight mb-10 max-w-5xl mx-auto leading-[0.9]">{solution.heading}</h2>
          <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto">{solution.subtext}</p>
        </motion.div>

        {/* Pipeline steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solution.steps.map((step, i) => (
            <motion.div
              key={i}
              className="p-12 rounded-[2.5rem] bg-white border border-black/5 hover:border-black/10 transition-all duration-300 group shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-12">
                <div className="text-sm font-bold text-black/20 border border-black/10 rounded-lg w-12 h-12 flex items-center justify-center font-mono group-hover:text-black group-hover:border-black/30 transition-colors">
                  {step.id}
                </div>
                <div className="text-[10px] font-bold text-black/30 tracking-[0.2em] uppercase font-mono">
                  {step.label}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-black mb-4 tracking-tight">
                {step.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
