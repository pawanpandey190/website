import { motion } from 'framer-motion'
import { Globe, PieChart, Cpu, ArrowRight, Activity } from 'lucide-react'
import { decisionLatency as c } from '../lib/content'
import { useDemoModal } from '../context/DemoModalContext'

const iconMap = {
  Globe,
  PieChart,
  Cpu
}

export default function DecisionLatency() {
  const { openDemoModal } = useDemoModal()

  return (
    <section className="py-40 bg-zinc-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-20">
        
        <div className="flex flex-col lg:flex-row gap-24 items-center mb-32">
          <div className="lg:w-1/2">
            <span className="text-[10px] font-bold text-[var(--color-primary)] tracking-[0.3em] uppercase mb-8 block font-mono">
              {c.eyebrow}
            </span>
            <h2 className="text-4xl md:text-7xl font-bold text-black tracking-tighter leading-[0.9] mb-10">
              {c.heading}
            </h2>
            <p className="text-xl text-black/50 font-medium leading-relaxed max-w-xl">
              {c.subtext}
            </p>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <div className="bg-white rounded-[3rem] p-12 border border-black/5 relative overflow-hidden group shadow-xl">
              <div className="relative z-10 space-y-12">
                {c.stats.map((stat, i) => (
                  <div key={i}>
                    <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-3">{stat.label}</div>
                    <div className={`text-5xl md:text-6xl font-black ${stat.color} tracking-tighter`}>{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-12 lg:gap-24">
          {c.roles.map((role, i) => {
            const Icon = iconMap[role.icon]
            return (
              <motion.div
                key={i}
                className="sticky top-32 lg:top-40 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ zIndex: i + 1 }}
              >
                <div className="bg-white rounded-[2rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_20px_80px_-20px_rgba(0,0,0,0.12)] border border-black/5 hover:border-black/10 transition-all duration-500 h-[350px]">
                  {/* 70% Image Section */}
                  <div className="lg:w-[70%] relative overflow-hidden bg-black h-[220px] lg:h-auto">
                    <img 
                      src={role.image} 
                      alt={role.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
                    
                    <div className="absolute bottom-8 left-10 z-10">
                       <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.4em] font-mono block mb-3">
                        {role.role} STRATEGY
                      </span>
                      <h3 className="text-2xl md:text-4xl font-bold text-white tracking-tighter leading-tight max-w-lg">
                        {role.title}
                      </h3>
                    </div>
                  </div>

                  {/* 30% Text Section */}
                  <div className="lg:w-[30%] p-8 lg:p-10 flex flex-col justify-between bg-white relative">
                    <div>
                      <p className="text-black/50 text-sm leading-relaxed font-medium mb-6 line-clamp-3">
                        {role.desc}
                      </p>
                      
                      <div className="flex items-center gap-4 py-4 border-y border-black/5 mb-6">
                        <Activity size={16} className="text-[var(--color-primary)] animate-pulse" />
                        <div>
                          <div className="text-[8px] font-black text-black/20 uppercase tracking-widest font-mono">BUSINESS IMPACT</div>
                          <div className="text-lg font-black text-black tracking-tight">{role.impact}</div>
                        </div>
                      </div>
                    </div>

                    <button onClick={openDemoModal} className="btn-premium-blue !py-4 !px-8 self-start">
                      Request a Demo
                      <ArrowRight size={14} />
                    </button>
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
