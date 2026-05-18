import { motion } from 'framer-motion'
import { Database, Bot, ShieldCheck, Cpu, ArrowRight } from 'lucide-react'
import { enterprisePlatform } from '../lib/content'
import { useDemoModal } from '../context/DemoModalContext'

const iconMap = {
  Database,
  Bot,
  ShieldCheck,
  Cpu
}

export default function EnterprisePlatform() {
  const { openDemoModal } = useDemoModal()

  return (
    <section className="py-24 bg-zinc-50 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-20">
        <div className="text-center mb-16">
          <span className="text-[11px] font-bold text-[var(--color-primary)] tracking-[0.2em] uppercase mb-4 block">
            {enterprisePlatform.eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-black leading-tight">
            {enterprisePlatform.heading}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {enterprisePlatform.tiles.map((tile, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col bg-white rounded-2xl border border-black/5 overflow-hidden hover:shadow-2xl transition-all duration-500 h-[420px]"
            >
              {/* 70% Image Section */}
              <div className="h-[70%] overflow-hidden relative">
                <img 
                  src={tile.image} 
                  alt={tile.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* 30% Text Section */}
              <div className="flex-1 p-6 flex flex-col bg-white group-hover:bg-[var(--boomi-blue-light)]/30 transition-colors duration-500">
                <div className="mb-4">
                  <h3 className="text-[15px] font-bold text-black mb-1 group-hover:text-[var(--color-primary)] transition-colors">
                    {tile.title}
                  </h3>
                  <p className="text-[11px] text-black/60 font-medium leading-tight line-clamp-2">
                    {tile.strongLine}
                  </p>
                </div>
                
                <button 
                  onClick={openDemoModal}
                  className="btn-premium-blue !py-1 !px-3 !text-[10px] self-start mt-auto"
                >
                  Request a Demo <ArrowRight size={8} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
