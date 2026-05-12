import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { pricingPage } from '../lib/content'
import CTA from '../components/CTA'

export default function PricingPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="pt-48 pb-32 bg-[var(--color-navy)] relative overflow-hidden">
        {/* Concentric Circle Pattern (Boomi-style) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] pointer-events-none opacity-20">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
              style={{ width: i * 250, height: i * 250 }}
            />
          ))}
        </div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.2em] uppercase mb-6 block">
              {pricingPage.hero.eyebrow}
            </span>
            <h1 className="text-4xl md:text-7xl font-bold text-white leading-[0.9] tracking-tighter mb-8">
              {pricingPage.hero.heading}
            </h1>
            <p className="text-lg text-white/60 font-medium leading-relaxed max-w-2xl mx-auto">
              {pricingPage.hero.subtext}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pricingPage.plans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className={`p-12 rounded-[3rem] border ${
                  idx === 1 
                    ? 'bg-[var(--color-navy)] text-white border-white/10 shadow-2xl scale-105 z-10' 
                    : 'bg-zinc-50 text-black border-black/5'
                }`}
              >
                <div className="text-sm font-black uppercase tracking-[0.2em] mb-8 opacity-60">
                  {plan.name}
                </div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-5xl font-black tracking-tighter">{plan.price}</span>
                  <span className="text-lg opacity-40 font-bold">{plan.period}</span>
                </div>
                <p className="text-[15px] font-medium opacity-60 mb-10 leading-relaxed">
                  {plan.desc}
                </p>
                
                <div className="space-y-4 mb-12">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-4">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${idx === 1 ? 'bg-[var(--color-primary)]' : 'bg-black/10'}`}>
                        <Check size={12} className={idx === 1 ? 'text-white' : 'text-black'} />
                      </div>
                      <span className="text-[13px] font-bold tracking-tight opacity-80">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] transition-all ${
                  idx === 1 
                    ? 'bg-white text-black hover:bg-zinc-100' 
                    : 'bg-black text-white hover:bg-zinc-800'
                }`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  )
}
