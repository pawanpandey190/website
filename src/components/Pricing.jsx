import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { pricing } from '../lib/content'

export default function Pricing() {
  return (
    <section id="pricing" className="py-40 bg-white border-b border-black/5">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          className="text-center mb-32"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Pricing</span>
          <h2 className="section-heading mb-8 leading-[0.9]">
            Straightforward pricing for every scale
          </h2>
          <p className="section-subtext">
            From first proof-of-concept to full enterprise deployment. No hidden model fees — you pay for NXπ, you bring your own API keys.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricing.map((tier, i) => (
            <motion.div
              key={i}
              className={`p-1 rounded-[2.5rem] transition-all duration-500 ${tier.highlight ? 'bg-black shadow-[0_40px_80px_rgba(0,0,0,0.2)]' : 'bg-black/5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:bg-black/10'}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className={`rounded-[2.4rem] p-12 h-full flex flex-col group transition-all ${tier.highlight ? 'bg-black' : 'bg-white'}`}>
                <div className={`text-[11px] font-bold uppercase tracking-[0.3em] mb-8 font-mono ${tier.highlight ? 'text-white/40' : 'text-black/30'}`}>
                  {tier.tier}
                </div>
                
                <div className="flex items-baseline gap-3 mb-10">
                  <span className={`text-6xl font-bold tracking-tighter ${tier.highlight ? 'text-white' : 'text-black'}`}>
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className={`text-base font-medium ${tier.highlight ? 'text-white/40' : 'text-black/30'}`}>{tier.period}</span>
                  )}
                </div>
                
                <p className={`text-base leading-relaxed mb-16 flex-1 font-medium ${tier.highlight ? 'text-white/60' : 'text-zinc-500'}`}>
                  {tier.desc}
                </p>

                <div className="space-y-8 mb-20">
                  {tier.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-6">
                      <CheckCircle2 size={20} className={`mt-1 shrink-0 ${tier.highlight ? 'text-white' : 'text-black'}`} />
                      <span className={`text-base leading-relaxed font-medium ${tier.highlight ? 'text-white/60' : 'text-zinc-500'}`}>{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="#cta"
                  className={tier.highlight ? 'bg-white text-black py-5 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 transition-all text-center shadow-[0_10px_20px_rgba(255,255,255,0.1)]' : 'bg-black text-white py-5 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-zinc-800 transition-all text-center shadow-[0_10px_20px_rgba(0,0,0,0.1)]'}
                >
                  {tier.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-black/20 text-[11px] font-bold mt-20 tracking-[0.2em] uppercase font-mono"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          All plans include self-hostable deployment option. You own your data — always.
        </motion.p>
      </div>
    </section>
  )
}
