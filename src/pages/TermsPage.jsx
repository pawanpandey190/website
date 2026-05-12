import { motion } from 'framer-motion'
import { CheckCircle2, FileText, Database, CreditCard, AlertTriangle, XSquare, Scale } from 'lucide-react'
import { termsContent as c } from '../lib/pages-content'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
})

export default function TermsPage() {
  return (
    <div className="bg-white min-h-screen text-black">
      {/* Hero */}
      <section className="relative pt-48 pb-32 overflow-hidden bg-[var(--color-navy)]">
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
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-20 text-center">
          <motion.div {...fadeUp()} className="max-w-4xl mx-auto">
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.2em] uppercase mb-6 block">{c.hero.eyebrow}</span>
            <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tighter mb-12 leading-[0.9]">{c.hero.headline}</h1>
            <p className="text-lg text-white/60 font-medium max-w-2xl mx-auto leading-relaxed mb-12">{c.hero.subtext}</p>
            <div className="flex flex-wrap justify-center gap-6">
              {[c.hero.version, c.hero.jurisdiction].map((chip, i) => (
                <span key={i} className="text-[11px] font-bold px-8 py-3 rounded-full bg-white/5 text-white/50 border border-white/10 uppercase tracking-[0.2em] font-mono">{chip}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-32" {...fadeUp()}>
            <span className="section-eyebrow">{c.overview.eyebrow}</span>
            <h2 className="section-heading mb-8 leading-[0.9]">{c.overview.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.overview.items.map((item, i) => (
              <motion.div key={i} className="bg-white border border-black/5 rounded-[2.5rem] p-12 hover:border-black/10 transition-all group shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(i * 0.1)}>
                <div className="text-[11px] font-bold text-black/30 uppercase tracking-[0.3em] mb-10 pb-6 border-b border-black/5 font-mono group-hover:text-black/50 transition-colors">{item.title}</div>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* License Grant */}
      <section className="py-24 bg-zinc-50 border-y border-black/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-white border border-black/5 rounded-[3rem] p-12 shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp()}>
            <div className="flex items-center gap-6 mb-10">
              <div className="w-12 h-12 rounded-xl bg-black text-white flex items-center justify-center shadow-lg">
                <FileText size={24} />
              </div>
              <div className="text-[10px] font-bold text-black/40 uppercase tracking-[0.2em] font-mono">{c.license.eyebrow}</div>
            </div>
            <h2 className="text-2xl font-bold text-black mb-6 tracking-tight leading-[1]">{c.license.heading}</h2>
            <p className="text-zinc-500 text-sm leading-relaxed font-medium">{c.license.body}</p>
          </motion.div>
        </div>
      </section>

      {/* Acceptable Use */}
      <section className="py-24 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-16" {...fadeUp()}>
            <span className="section-eyebrow">{c.acceptableUse.eyebrow}</span>
            <h2 className="section-heading">{c.acceptableUse.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Permitted */}
            <motion.div className="bg-white border border-black/5 rounded-[2.5rem] p-12 shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(0)}>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/30 mb-10 font-mono">Permitted Uses</div>
              <ul className="space-y-6">
                {c.acceptableUse.permitted.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <CheckCircle2 size={20} className="text-black mt-1 shrink-0" />
                    <span className="text-zinc-500 text-sm leading-relaxed font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            {/* Prohibited */}
            <motion.div className="bg-white border border-black/5 rounded-[2.5rem] p-12 shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(0.1)}>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/30 mb-10 font-mono">Prohibited Uses</div>
              <ul className="space-y-6">
                {c.acceptableUse.prohibited.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-black mt-2.5 shrink-0 opacity-20" />
                    <span className="text-zinc-500 text-sm leading-relaxed font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Data & IP Ownership */}
      <section className="py-24 bg-zinc-50 border-y border-black/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="text-center mb-16" {...fadeUp()}>
            <span className="section-eyebrow">{c.dataOwnership.eyebrow}</span>
            <h2 className="section-heading">{c.dataOwnership.heading}</h2>
          </motion.div>
          <div className="space-y-8">
            {c.dataOwnership.statements.map((s, i) => (
              <motion.div key={i} className="bg-white border border-black/5 rounded-[2rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(i * 0.1)}>
                <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4 font-mono">{s.label}</div>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment */}
      <section className="py-24 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="mb-12 text-center" {...fadeUp()}>
            <span className="section-eyebrow">{c.payment.eyebrow}</span>
            <h2 className="section-heading">{c.payment.heading}</h2>
          </motion.div>
          <motion.div className="bg-white border border-black/5 rounded-[3rem] overflow-hidden max-w-5xl mx-auto shadow-[0_40px_100px_rgba(0,0,0,0.05)]" {...fadeUp(0.1)}>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-black/[0.02] border-b border-black/5">
                  {['Item', 'Detail'].map(h => (
                    <th key={h} className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40 px-10 py-6 text-left font-mono">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.payment.rows.map((row, i) => (
                  <tr key={i} className="border-b border-black/5 last:border-0 hover:bg-black/[0.01] transition-colors">
                    <td className="text-black font-bold px-10 py-8 w-64">{row.item}</td>
                    <td className="text-zinc-500 px-10 py-8 leading-relaxed font-medium">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Warranties */}
      <section className="py-24 bg-zinc-50 border-y border-black/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-white border border-black/5 rounded-[2.5rem] p-12 shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp()}>
            <span className="section-eyebrow mb-8 inline-block">{c.warranties.eyebrow}</span>
            <h2 className="text-2xl font-bold text-black mb-6 tracking-tight leading-[1]">{c.warranties.heading}</h2>
            <p className="text-zinc-500 text-base leading-relaxed mb-10 font-medium">{c.warranties.warranty}</p>
            <div className="border-t border-black/5 pt-10 space-y-6">
              {c.warranties.disclaimers.map((d, i) => (
                <div key={i} className="flex items-start gap-6">
                  <AlertTriangle size={20} className="text-black/20 mt-1 shrink-0" />
                  <p className="text-zinc-400 text-sm leading-relaxed font-medium">{d}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Limitation of Liability */}
      <section className="py-24 border-b border-black/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="text-center mb-16" {...fadeUp()}>
            <span className="section-eyebrow">{c.liability.eyebrow}</span>
            <h2 className="section-heading">{c.liability.heading}</h2>
          </motion.div>
          <div className="space-y-8">
            <motion.div className="bg-black text-white rounded-[2rem] p-10 shadow-2xl" {...fadeUp(0.1)}>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 mb-4 font-mono">Liability Cap</div>
              <p className="text-xl font-bold leading-tight tracking-tight">{c.liability.cap}</p>
            </motion.div>
            <motion.div className="bg-white border border-black/5 rounded-[2rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(0.15)}>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/30 mb-4 font-mono">Excluded Damages</div>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">{c.liability.exclusions}</p>
            </motion.div>
            <motion.div className="bg-white border border-black/5 rounded-[2rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(0.2)}>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/30 mb-4 font-mono">Carve-outs</div>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">{c.liability.carveouts}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Governing Law */}
      <section className="py-24 bg-zinc-50 border-y border-black/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-white border border-black/5 rounded-[3rem] p-16 shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp()}>
            <div className="flex items-center gap-6 mb-12">
              <div className="w-14 h-14 rounded-2xl bg-black/5 border border-black/10 flex items-center justify-center text-black">
                <Scale size={28} />
              </div>
              <div className="text-[10px] font-bold text-black/40 uppercase tracking-[0.2em] font-mono">{c.governing.eyebrow}</div>
            </div>
            <h2 className="text-4xl font-bold text-black mb-8 tracking-tight leading-[0.9]">{c.governing.heading}</h2>
            <p className="text-zinc-500 text-xl leading-relaxed mb-12 font-medium">{c.governing.body}</p>
            <div className="border-t border-black/5 pt-10 flex items-center gap-4">
              <span className="text-black/30 text-[10px] font-bold uppercase tracking-widest font-mono">Legal correspondence: </span>
              <a href={`mailto:${c.governing.legalEmail}`} className="text-black text-sm font-bold hover:underline decoration-black/20 underline-offset-4">{c.governing.legalEmail}</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* General Provisions */}
      <section className="py-24 pb-48">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div {...fadeUp()}>
            <h2 className="text-4xl font-bold text-black mb-16 tracking-tight leading-[0.9]">{c.general.heading}</h2>
            <ul className="space-y-8">
              {c.general.items.map((item, i) => (
                <motion.li key={i} className="flex items-start gap-8 border-b border-black/5 pb-8 last:border-0" {...fadeUp(i * 0.05)}>
                  <div className="w-1.5 h-1.5 rounded-full bg-black mt-2.5 shrink-0 opacity-20" />
                  <span className="text-zinc-500 text-sm leading-relaxed font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
