import { motion } from 'framer-motion'
import { Play, CheckCircle2 } from 'lucide-react'
import { universalConnector } from '../lib/content'

export default function UniversalConnector() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[11px] font-bold text-[var(--color-primary)] tracking-[0.2em] uppercase mb-6 block">
              {universalConnector.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-8">
              {universalConnector.heading}
            </h2>
            <p className="text-lg text-black/60 leading-relaxed mb-10">
              {universalConnector.subtext}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {universalConnector.features.map((feature, idx) => (
                <div 
                  key={idx} 
                  className="relative p-[1px] rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="bg-white px-5 py-3 rounded-[11px] flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-blue-500" />
                    <span className="text-[13px] font-bold text-black/80 tracking-tight whitespace-nowrap">{feature}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Video Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            {/* Decorative Background Elements */}
            <div className="absolute -inset-4 bg-[var(--boomi-blue)]/5 rounded-[2.5rem] blur-2xl group-hover:bg-[var(--boomi-blue)]/10 transition-all duration-700" />
            
            {/* Video Container */}
            <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-black/5 bg-zinc-100 shadow-2xl">
              <img 
                src={universalConnector.videoPlaceholder.thumbnail} 
                alt="Universal Connector Demo" 
                className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              
              {/* Overlay Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all flex items-center justify-center">
                <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl scale-100 hover:scale-110 active:scale-95 transition-all duration-300 group/btn">
                  <Play size={24} className="text-[var(--color-primary)] ml-1 fill-[var(--color-primary)]" />
                </button>
              </div>
              
              {/* Info Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur-md rounded-xl border border-white/20 flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-bold text-black">{universalConnector.videoPlaceholder.title}</div>
                  <div className="text-[11px] font-medium text-black/40 uppercase tracking-wider mt-0.5">Platform Demo</div>
                </div>
                <div className="text-[12px] font-bold text-[var(--color-primary)] bg-[var(--boomi-blue-light)] px-3 py-1 rounded-full">
                  {universalConnector.videoPlaceholder.duration}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
