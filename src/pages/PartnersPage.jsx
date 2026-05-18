import React from 'react'
import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'

export default function PartnersPage() {
  return (
    <div className="bg-white min-h-screen text-black">
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)]">
        {/* Concentric Circle Pattern */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] pointer-events-none opacity-20 z-0">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
              style={{ width: i * 250, height: i * 250 }}
            />
          ))}
        </div>

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-3 rounded-full px-5 py-2 mb-8 bg-white/5 border border-white/10">
              <Clock size={14} className="text-[var(--color-primary)]" />
              <span className="text-[11px] font-bold text-white/80 tracking-wider uppercase">
                NXπ Partner Ecosystem
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-8">
              Coming <span className="text-white/40">Soon</span>
            </h1>

            <p className="text-base md:text-xl text-white/60 leading-relaxed font-medium max-w-2xl mx-auto">
              We are currently building the world's most powerful synaptic ecosystem for our strategic partners. Stay tuned for announcements regarding our partner program.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
