import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight, Zap, Shield, Globe, Users, TrendingUp, BarChart3, Calculator, MessageSquare } from 'lucide-react'
import { pricingPage } from '../lib/content'
import CTA from '../components/CTA'

const ROICalculator = () => {
  const [employees, setEmployees] = useState(500)
  const [hoursSaved, setHoursSaved] = useState(5)
  const avgSalary = 80 // $80/hr

  const annualSavings = (employees * hoursSaved * 52 * avgSalary).toLocaleString()
  const efficiencyGain = (hoursSaved / 40 * 100).toFixed(1)

  return (
    <div className="bg-white rounded-[3rem] p-8 md:p-16 border border-black/5 shadow-[0_40px_100px_rgba(0,0,0,0.06)] overflow-hidden relative group">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--boomi-blue)]/5 rounded-full blur-[120px] -mr-64 -mt-64 group-hover:bg-[var(--boomi-blue)]/10 transition-all duration-1000" />
      
      {/* Gradient Border Accent */}
      <div className="absolute inset-0 rounded-[3rem] border border-transparent [background:linear-gradient(white,white)_padding-box,linear-gradient(135deg,rgba(75,79,226,0.2),rgba(75,79,226,0.05))_border-box] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.3em] uppercase mb-6 block font-mono">Value Engineering</span>
          <h2 className="text-4xl md:text-5xl font-bold text-black tracking-tighter mb-8 leading-[0.9]">Calculate your <br />Synaptic ROI</h2>
          <p className="text-black/50 text-lg mb-12 font-medium leading-relaxed">
            NXπ doesn't just save time; it eliminates the friction of enterprise intelligence. Estimate your annual productivity acceleration below.
          </p>

          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-bold text-black/80">
                <span className="font-mono uppercase tracking-widest text-[10px]">Knowledge Workers</span>
                <span className="text-[var(--boomi-blue)]">{employees}</span>
              </div>
              <input 
                type="range" min="50" max="5000" step="50" value={employees} 
                onChange={(e) => setEmployees(parseInt(e.target.value))}
                className="w-full h-1.5 bg-black/5 rounded-lg appearance-none cursor-pointer accent-[var(--boomi-blue)]"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-sm font-bold text-black/80">
                <span className="font-mono uppercase tracking-widest text-[10px]">Hours Saved / Week</span>
                <span className="text-[var(--boomi-blue)]">{hoursSaved}h</span>
              </div>
              <input 
                type="range" min="1" max="20" step="1" value={hoursSaved} 
                onChange={(e) => setHoursSaved(parseInt(e.target.value))}
                className="w-full h-1.5 bg-black/5 rounded-lg appearance-none cursor-pointer accent-[var(--boomi-blue)]"
              />
            </div>
          </div>
        </div>

        <div className="bg-zinc-50 border border-black/5 rounded-[2.5rem] p-12 text-center relative overflow-hidden shadow-inner">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--boomi-blue)] to-transparent" />
          <Calculator className="text-[var(--boomi-blue)] mx-auto mb-8" size={40} />
          <div className="text-[10px] font-bold text-black/40 uppercase tracking-[0.4em] mb-4 font-mono">Est. Annual Value</div>
          <div className="text-5xl md:text-7xl font-black text-black tracking-tighter mb-4">
            ${annualSavings}
          </div>
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[var(--boomi-blue)]/10 border border-[var(--boomi-blue)]/20 text-[var(--boomi-blue)] text-xs font-bold uppercase tracking-widest mb-10">
            <TrendingUp size={14} />
            {efficiencyGain}% Throughput Increase
          </div>
          <p className="text-black/30 text-[10px] font-bold uppercase tracking-widest max-w-[200px] mx-auto leading-relaxed">
            Based on average enterprise salary metrics.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function PricingPage() {
  return (
    <div className="bg-white min-h-screen text-black">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)]">
        {/* Animated Orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[var(--boomi-blue)]/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse delay-700" />
        
        {/* Concentric Circle Pattern */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[1400px] pointer-events-none opacity-20">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div 
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
              style={{ width: i * 250, height: i * 250 }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">
              {pricingPage.hero.eyebrow}
            </span>
            <h1 className="text-6xl md:text-9xl font-bold text-white tracking-tighter mb-12 leading-[0.85]">
              Intelligence <br />at Scale.
            </h1>
            <p className="text-xl md:text-2xl text-white/50 font-medium max-w-3xl mx-auto leading-relaxed mb-16">
              {pricingPage.hero.subtext}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="py-40 relative z-20 -mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            
            {pricingPage.plans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className={`lg:col-span-6 p-12 md:p-16 rounded-[3.5rem] border relative overflow-hidden group flex flex-col ${
                  idx === 1 
                    ? 'bg-white text-black border-black/5 shadow-[0_50px_100px_rgba(0,0,0,0.08)]' 
                    : 'bg-zinc-50 text-black border-black/5'
                }`}
              >
                {idx === 1 && (
                  <div className="absolute top-12 right-12 px-4 py-1.5 bg-[var(--boomi-blue)] text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-[var(--boomi-blue)]/20">
                    Recommended
                  </div>
                )}

                <div className="text-[11px] font-bold text-black/30 uppercase tracking-[0.3em] mb-12 font-mono">
                  {plan.name} Tier
                </div>

                <div className="mb-12">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-6xl md:text-7xl font-black tracking-tighter">{plan.price}</span>
                    <span className="text-xl opacity-30 font-bold">{plan.period}</span>
                  </div>
                  <p className="text-lg font-medium text-black/50 leading-relaxed">
                    {plan.desc}
                  </p>
                </div>

                <div className="h-px bg-black/5 w-full mb-12" />
                
                <div className="space-y-6 mb-16 flex-1">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[var(--boomi-blue)]/10 flex items-center justify-center mt-0.5 shrink-0">
                        <Check size={14} className="text-[var(--boomi-blue)]" />
                      </div>
                      <span className="text-sm font-bold tracking-tight text-black/70 leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`btn-premium-blue w-full py-6 group mt-auto`}>
                  Select {plan.name}
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-40 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <ROICalculator />
        </div>
      </section>

      {/* Trust & Proof */}
      <section className="py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.3em] uppercase mb-8 block font-mono">Enterprise Readiness</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Deployment that scales with trust.</h2>
            <p className="text-lg text-black/50 font-medium">Whether on-prem or VPC, NXπ ensures your intelligence stays within your perimeter.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: 'Soc2 Type II', desc: 'Continuous compliance monitoring across all agent operations.' },
              { icon: Globe, title: 'Multi-Region', desc: 'Deploy across diverse geographies with localized data residency.' },
              { icon: Users, title: 'RBAC Control', desc: 'Granular permissions for every tool and reasoning step.' }
            ].map((item, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-zinc-50 border border-black/5 hover:border-[var(--boomi-blue)]/20 transition-colors group">
                <div className="w-14 h-14 rounded-2xl bg-white border border-black/5 flex items-center justify-center mb-8 shadow-sm group-hover:bg-black group-hover:text-white transition-all">
                  <item.icon size={24} />
                </div>
                <h4 className="text-xl font-bold mb-4 tracking-tight">{item.title}</h4>
                <p className="text-sm text-black/50 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  )
}
