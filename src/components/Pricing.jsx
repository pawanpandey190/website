import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { pricing } from '../lib/content'

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Pricing</span>
          <h2 className="section-heading max-w-2xl mx-auto mb-4">
            Straightforward pricing for every scale
          </h2>
          <p className="section-subtext max-w-xl mx-auto">
            From first proof-of-concept to full enterprise deployment. No hidden model fees — you pay for NXπ, you bring your own API keys.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricing.map((tier, i) => (
            <motion.div
              key={i}
              className={`rounded-2xl overflow-hidden flex flex-col ${
                tier.highlight
                  ? 'border-2 border-gold relative'
                  : 'border border-white/8'
              }`}
              style={{
                background: tier.highlight ? 'var(--navy2)' : 'var(--navy)',
                boxShadow: tier.highlight ? 'var(--glow-gold)' : 'var(--shadow-card)',
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              {/* Popular badge */}
              {tier.highlight && (
                <div className="bg-gold text-navy text-xs font-black text-center py-1.5 tracking-widest uppercase">
                  Most Popular
                </div>
              )}

              <div className="p-7 flex flex-col flex-1">
                {/* Tier header */}
                <div className="mb-6">
                  <div className="text-xs font-bold text-g500 uppercase tracking-widest mb-2">
                    {tier.tier}
                  </div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className={`text-4xl font-black ${tier.highlight ? 'text-gold' : 'text-white'}`}>
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="text-g500 text-sm">{tier.period}</span>
                    )}
                  </div>
                  <p className="text-g400 text-sm leading-relaxed">{tier.desc}</p>
                </div>

                {/* Features */}
                <div className="space-y-3 flex-1 mb-8">
                  {tier.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={15}
                        className="flex-shrink-0 mt-0.5"
                        style={{ color: tier.highlight ? '#F59E0B' : '#059669' }}
                      />
                      <span className="text-sm text-g400">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#cta"
                  className={`w-full text-center py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                    tier.highlight
                      ? 'bg-gold text-navy hover:bg-goldL'
                      : 'border border-white/15 text-white hover:bg-white/5'
                  }`}
                  style={tier.highlight ? {
                    boxShadow: '0 0 18px rgba(245,158,11,0.30)',
                  } : {}}
                >
                  {tier.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-g500 text-sm mt-8"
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
