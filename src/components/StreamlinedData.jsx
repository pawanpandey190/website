import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { moreThanPlatform } from '../lib/content'

export default function StreamlinedData() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[11px] font-bold text-[var(--color-primary)] tracking-[0.2em] uppercase mb-4 block">
              {moreThanPlatform.eyebrow}
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-black leading-[0.9] tracking-tight mb-8">
              {moreThanPlatform.heading}
            </h2>
            <p className="text-lg text-black/60 font-medium leading-relaxed max-w-xl">
              {moreThanPlatform.subtext}
            </p>
          </motion.div>

          {/* Right: Bullets in Curved Boundaries */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {moreThanPlatform.points.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-[1.5px] rounded-[2.5rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 hover:scale-[1.03] transition-all duration-500"
              >
                <div className="bg-white p-8 rounded-[2.4rem] h-full flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-50 border border-black/5 flex items-center justify-center shadow-sm group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all duration-500">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="text-[17px] font-bold text-black leading-tight tracking-tight">
                      {point.text}
                    </span>
                  </div>
                  
                  <a 
                    href={point.link}
                    className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-black/30 group-hover:text-[var(--color-primary)] transition-colors"
                  >
                    Explore More
                    <div className="w-4 h-px bg-current opacity-20 group-hover:w-8 transition-all" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Background Element */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-primary)]/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  )
}
