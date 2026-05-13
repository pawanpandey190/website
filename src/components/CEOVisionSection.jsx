import { motion } from 'framer-motion'
import { ceoVision as c } from '../lib/content'

export default function CEOVisionSection() {
  return (
    <section className="py-40 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          
          {/* Left Side: Minimal Content */}
          <div className="lg:w-1/2 z-10">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold text-[var(--color-primary)] tracking-[0.4em] uppercase mb-8 block font-mono"
            >
              {c.eyebrow}
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-bold text-black tracking-tighter leading-[0.9] mb-12"
            >
              {c.heading}
            </motion.h2>
            
            <div className="flex flex-wrap gap-x-12 gap-y-6">
              {c.points.map((point, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="flex items-center gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
                  <span className="text-sm font-bold text-black uppercase tracking-widest">{point.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Right Side: Seamless Dual Vision Composite */}
          <div className="lg:w-1/2 relative h-[600px] flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="w-full h-full relative z-10"
              style={{
                maskImage: 'radial-gradient(circle at center, black 40%, transparent 85%)',
                WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 85%)'
              }}
            >
              <img 
                src={c.images.composite} 
                alt="Dual CEO Vision" 
                className="w-full h-full object-contain"
              />
            </motion.div>
            
            {/* Ambient Background Glows - Matching the split theme */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] -z-10 animate-pulse" />
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-zinc-200/20 rounded-full blur-[100px] -z-10 animate-pulse delay-700" />
          </div>
          
        </div>
      </div>
    </section>
  )
}
