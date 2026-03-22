import { motion } from 'framer-motion'
import { CheckCircle2, XCircle, FileText, Database, CreditCard, AlertTriangle, XSquare, Scale } from 'lucide-react'
import { termsContent as c } from '../lib/pages-content'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
})

export default function TermsPage() {
  return (
    <div className="bg-navy min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute" style={{ width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(109,40,217,0.15) 0%, transparent 65%)', top: '0', left: '50%', transform: 'translateX(-50%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeUp()}>
            <span className="section-eyebrow">{c.hero.eyebrow}</span>
            <h1 className="section-heading mb-6">{c.hero.headline}</h1>
            <p className="section-subtext mb-8">{c.hero.subtext}</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[c.hero.version, c.hero.jurisdiction].map((chip, i) => (
                <span key={i} className="text-xs font-medium px-3 py-1.5 rounded-full bg-purple/10 text-purL border border-purple/30">{chip}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.overview.eyebrow}</span>
            <h2 className="section-heading">{c.overview.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.overview.items.map((item, i) => (
              <motion.div key={i} className="bg-navy3 border border-white/8 rounded-xl p-7 relative overflow-hidden" {...fadeUp(i * 0.1)}>
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: item.color }} />
                <div className="text-sm font-bold mb-3" style={{ color: item.color }}>{item.title}</div>
                <p className="text-g400 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* License Grant */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-navy2 border border-purple/20 rounded-xl p-8" {...fadeUp()}>
            <div className="flex items-center gap-3 mb-4">
              <FileText size={18} className="text-purple" />
              <span className="section-eyebrow m-0">{c.license.eyebrow}</span>
            </div>
            <h2 className="text-xl font-bold text-white mb-4">{c.license.heading}</h2>
            <p className="text-g400 text-sm leading-relaxed">{c.license.body}</p>
          </motion.div>
        </div>
      </section>

      {/* Acceptable Use */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.acceptableUse.eyebrow}</span>
            <h2 className="section-heading">{c.acceptableUse.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Permitted */}
            <motion.div className="bg-navy3 border border-teal/20 rounded-xl p-7" {...fadeUp(0)}>
              <div className="text-xs font-bold uppercase tracking-widest text-teal mb-5">Permitted Uses</div>
              <ul className="space-y-3">
                {c.acceptableUse.permitted.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-teal mt-0.5 shrink-0" />
                    <span className="text-g400 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            {/* Prohibited */}
            <motion.div className="bg-navy3 border border-amber-500/20 rounded-xl p-7" {...fadeUp(0.1)}>
              <div className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-5">Prohibited Uses</div>
              <ul className="space-y-3">
                {c.acceptableUse.prohibited.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <XCircle size={16} className="text-amber-400 mt-0.5 shrink-0" />
                    <span className="text-g400 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Data & IP Ownership */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.dataOwnership.eyebrow}</span>
            <h2 className="section-heading">{c.dataOwnership.heading}</h2>
          </motion.div>
          <div className="space-y-4">
            {c.dataOwnership.statements.map((s, i) => (
              <motion.div key={i} className="border-l-4 rounded-r-xl p-6" style={{ borderColor: `${s.color}80`, background: `${s.color}08` }} {...fadeUp(i * 0.1)}>
                <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: s.color }}>{s.label}</div>
                <p className="text-g400 text-sm leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="mb-8" {...fadeUp()}>
            <div className="flex items-center gap-3 mb-2">
              <CreditCard size={18} className="text-gold" />
              <span className="section-eyebrow m-0">{c.payment.eyebrow}</span>
            </div>
            <h2 className="section-heading">{c.payment.heading}</h2>
          </motion.div>
          <motion.div className="overflow-x-auto rounded-xl border border-white/8" {...fadeUp(0.1)}>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy3 border-b border-white/8">
                  {['Item', 'Detail'].map(h => (
                    <th key={h} className="text-xs font-bold uppercase tracking-wider text-g500 px-4 py-3 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.payment.rows.map((row, i) => (
                  <tr key={i} className={i % 2 === 1 ? 'bg-navy3/30' : ''}>
                    <td className="text-white font-medium px-4 py-3 border-b border-white/5 w-48">{row.item}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Warranties */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-navy2 border border-white/8 rounded-xl p-8" {...fadeUp()}>
            <span className="section-eyebrow">{c.warranties.eyebrow}</span>
            <h2 className="text-xl font-bold text-white mb-4">{c.warranties.heading}</h2>
            <p className="text-g400 text-sm leading-relaxed mb-5">{c.warranties.warranty}</p>
            <div className="border-t border-white/8 pt-5 space-y-3">
              {c.warranties.disclaimers.map((d, i) => (
                <div key={i} className="flex items-start gap-3">
                  <AlertTriangle size={14} className="text-amber-400 mt-0.5 shrink-0" />
                  <p className="text-g500 text-sm leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Limitation of Liability */}
      <section className="py-16 bg-navy2">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div {...fadeUp()}>
            <span className="section-eyebrow">{c.liability.eyebrow}</span>
            <h2 className="section-heading">{c.liability.heading}</h2>
          </motion.div>
          <div className="space-y-4 mt-6">
            <motion.div className="border-l-4 border-gold bg-gold/5 rounded-r-xl p-6" {...fadeUp(0.1)}>
              <div className="text-xs font-bold uppercase tracking-widest text-gold mb-2">Liability Cap</div>
              <p className="text-g400 text-sm leading-relaxed">{c.liability.cap}</p>
            </motion.div>
            <motion.div className="bg-navy3 border border-white/8 rounded-xl p-6" {...fadeUp(0.15)}>
              <div className="text-xs font-bold uppercase tracking-widest text-g500 mb-2">Excluded Damages</div>
              <p className="text-g400 text-sm leading-relaxed">{c.liability.exclusions}</p>
            </motion.div>
            <motion.div className="bg-navy3 border border-teal/20 rounded-xl p-6" {...fadeUp(0.2)}>
              <div className="text-xs font-bold uppercase tracking-widest text-teal mb-2">Carve-outs</div>
              <p className="text-g400 text-sm leading-relaxed">{c.liability.carveouts}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Termination */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="mb-8" {...fadeUp()}>
            <div className="flex items-center gap-3 mb-2">
              <XSquare size={18} className="text-amber-400" />
              <span className="section-eyebrow m-0">{c.termination.eyebrow}</span>
            </div>
            <h2 className="section-heading">{c.termination.heading}</h2>
          </motion.div>
          <motion.div className="overflow-x-auto rounded-xl border border-white/8" {...fadeUp(0.1)}>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy3 border-b border-white/8">
                  {['Scenario', 'Effect'].map(h => (
                    <th key={h} className="text-xs font-bold uppercase tracking-wider text-g500 px-4 py-3 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.termination.rows.map((row, i) => (
                  <tr key={i} className={i % 2 === 1 ? 'bg-navy3/30' : ''}>
                    <td className="text-white font-medium px-4 py-3 border-b border-white/5 w-64">{row.scenario}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.effect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Governing Law */}
      <section className="py-16 bg-navy2">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-navy3 border border-purple/20 rounded-xl p-8" {...fadeUp()}>
            <div className="flex items-center gap-3 mb-4">
              <Scale size={18} className="text-purple" />
              <span className="section-eyebrow m-0">{c.governing.eyebrow}</span>
            </div>
            <h2 className="text-xl font-bold text-white mb-4">{c.governing.heading}</h2>
            <p className="text-g400 text-sm leading-relaxed mb-4">{c.governing.body}</p>
            <div className="border-t border-white/8 pt-4">
              <span className="text-g500 text-xs">Legal correspondence: </span>
              <a href={`mailto:${c.governing.legalEmail}`} className="text-purple text-xs hover:underline">{c.governing.legalEmail}</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* General Provisions */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div {...fadeUp()}>
            <h2 className="text-xl font-bold text-white mb-6">{c.general.heading}</h2>
            <ul className="space-y-3">
              {c.general.items.map((item, i) => (
                <motion.li key={i} className="flex items-start gap-3 border-b border-white/5 pb-3" {...fadeUp(i * 0.05)}>
                  <span className="w-1.5 h-1.5 rounded-full bg-g600 mt-2 shrink-0" />
                  <span className="text-g400 text-sm leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
