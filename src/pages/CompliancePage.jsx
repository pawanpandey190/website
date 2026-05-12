import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle2, Shield, Globe, Database, Eye, Cpu, FileText, ArrowRight } from 'lucide-react'
import { complianceContent as c } from '../lib/pages-content'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
})

const aiGovIcons = [Shield, Eye, Cpu, Database, FileText, Globe]

function StatusBadge({ status }) {
  return (
    <span className="text-[10px] font-bold px-4 py-1.5 rounded-full inline-flex border border-black/10 bg-black/5 text-black/50 uppercase tracking-[0.2em] font-mono">
      {status}
    </span>
  )
}

export default function CompliancePage() {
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
          <motion.div {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.2em] uppercase mb-6 block">{c.hero.eyebrow}</span>
            <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tighter mb-12 leading-[0.9]">{c.hero.headline}</h1>
            <p className="text-lg text-white/60 font-medium max-w-2xl mx-auto leading-relaxed mb-12">{c.hero.subtext}</p>
          </motion.div>
        </div>
      </section>

      {/* Status Grid */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-32" {...fadeUp()}>
            <span className="section-eyebrow">{c.statusGrid.eyebrow}</span>
            <h2 className="section-heading mb-8 leading-[0.9]">{c.statusGrid.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.statusGrid.frameworks.map((fw, i) => (
              <motion.div key={i} className="bg-white border border-black/5 rounded-[2rem] p-10 hover:border-black/10 transition-all group shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(i * 0.1)}>
                <div className="text-4xl font-bold text-black mb-3 tracking-tighter">{fw.name}</div>
                <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-10 pb-6 border-b border-black/5 font-mono">{fw.fullName}</div>
                <StatusBadge status={fw.status} />
                <p className="text-zinc-500 text-xs leading-relaxed mt-10 font-medium">{fw.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GDPR */}
      <section className="py-24 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start max-w-6xl mx-auto">
            <motion.div {...fadeUp(0)}>
              <span className="section-eyebrow text-left mb-6">{c.gdpr.eyebrow}</span>
              <h2 className="text-3xl font-bold text-black mb-8 tracking-tight leading-[1]">{c.gdpr.heading}</h2>
              <p className="text-zinc-500 text-base leading-relaxed font-medium">{c.gdpr.subtext}</p>
            </motion.div>
            <motion.div className="bg-white border border-black/5 rounded-[3rem] p-12 shadow-[0_40px_100px_rgba(0,0,0,0.05)]" {...fadeUp(0.1)}>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/30 mb-10 font-mono">Compliance Checklist</div>
              <ul className="space-y-6">
                {c.gdpr.checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-6">
                    <CheckCircle2 size={24} className="text-black mt-1 shrink-0" />
                    <span className="text-zinc-500 text-base font-medium leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* India DPDP */}
      <section className="py-24 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-16" {...fadeUp()}>
            <span className="section-eyebrow">{c.dpdp.eyebrow}</span>
            <h2 className="section-heading">{c.dpdp.heading}</h2>
            <p className="section-subtext max-w-2xl mx-auto">{c.dpdp.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
            {c.dpdp.items.map((item, i) => (
              <motion.div key={i} className="bg-white border border-black/5 rounded-[2rem] p-10 hover:border-black/10 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(i * 0.1)}>
                <div className="text-[10px] font-bold text-black/40 uppercase tracking-[0.2em] mb-4 font-mono">{item.title}</div>
                <p className="text-zinc-500 text-base leading-relaxed font-medium">{item.body}</p>
              </motion.div>
            ))}
          </div>
          <motion.div className="bg-black text-white rounded-3xl p-8 flex gap-6 max-w-4xl mx-auto shadow-2xl" {...fadeUp(0.2)}>
            <div className="w-2 h-2 rounded-full bg-white mt-2 shrink-0 opacity-40" />
            <p className="text-white/60 text-sm leading-relaxed font-medium font-mono uppercase tracking-wide">{c.dpdp.note}</p>
          </motion.div>
        </div>
      </section>

      {/* SOC 2 */}
      <section className="py-32 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-16" {...fadeUp()}>
            <span className="section-eyebrow">{c.soc2.eyebrow}</span>
            <h2 className="section-heading mb-8 leading-[0.9]">{c.soc2.heading}</h2>
          </motion.div>
          <motion.div className="bg-black text-white rounded-[2.5rem] p-12 max-w-4xl mx-auto mb-24 flex flex-col items-center text-center shadow-2xl" {...fadeUp(0.1)}>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 mb-8 font-mono">Current Status</div>
            <p className="text-2xl font-bold leading-tight tracking-tight max-w-2xl">{c.soc2.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.soc2.criteria.map((cr, i) => (
              <motion.div key={i} className="bg-white border border-black/5 rounded-[2rem] p-10 hover:border-black/10 transition-all group shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(i * 0.08)}>
                <div className="flex items-start justify-between mb-10">
                  <div>
                    <div className="text-[10px] font-bold text-black/30 uppercase tracking-widest mb-3 font-mono">{cr.code}</div>
                    <div className="text-xl font-bold text-black tracking-tight leading-none">{cr.name}</div>
                  </div>
                  <StatusBadge status={cr.status} />
                </div>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">{cr.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ISO 27001 */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-16" {...fadeUp()}>
            <span className="section-eyebrow">{c.iso27001.eyebrow}</span>
            <h2 className="section-heading mb-8 leading-[0.9]">{c.iso27001.heading}</h2>
          </motion.div>
          <motion.div className="bg-white border border-black/5 rounded-[2.5rem] p-12 max-w-4xl mx-auto mb-24 flex flex-col items-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(0.1)}>
            <StatusBadge status="Roadmap 2026" />
            <p className="text-zinc-500 text-xl font-medium leading-relaxed mt-10 tracking-tight">{c.iso27001.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {c.iso27001.items.map((item, i) => (
              <motion.div key={i} className="bg-white border border-black/5 rounded-[2.5rem] p-10 hover:border-black/10 transition-all group shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(i * 0.1)}>
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest font-mono">{item.code}</span>
                  <span className="text-xl font-bold text-black tracking-tight leading-none">{item.title}</span>
                </div>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Governance */}
      <section className="py-32 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-32" {...fadeUp()}>
            <span className="section-eyebrow">{c.aiGovernance.eyebrow}</span>
            <h2 className="section-heading mb-8 leading-[0.9]">{c.aiGovernance.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {c.aiGovernance.items.map((item, i) => {
              const Icon = aiGovIcons[i]
              return (
                <motion.div key={i} className="bg-white border border-black/5 rounded-[2.5rem] p-10 hover:border-black/10 transition-all group shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(i * 0.08)}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-10 bg-black text-white shadow-xl group-hover:scale-110 transition-transform duration-500">
                    <Icon size={24} />
                  </div>
                  <div className="text-xl font-bold text-black mb-4 tracking-tight leading-none">{item.title}</div>
                  <p className="text-zinc-500 text-sm leading-relaxed font-medium">{item.body}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Agreements */}
      <section className="py-24 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-16" {...fadeUp()}>
            <span className="section-eyebrow">{c.enterprise.eyebrow}</span>
            <h2 className="section-heading">{c.enterprise.heading}</h2>
            <p className="section-subtext max-w-2xl mx-auto">{c.enterprise.subtext}</p>
          </motion.div>
          <motion.div className="bg-white border border-black/5 rounded-[3rem] p-16 mb-24 max-w-5xl mx-auto shadow-[0_40px_100px_rgba(0,0,0,0.05)]" {...fadeUp(0.1)}>
            <ul className="space-y-12">
              {c.enterprise.items.map((item, i) => (
                <li key={i} className="flex items-start gap-8 last:border-0 border-b border-black/5 pb-10 last:pb-0">
                  <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center shrink-0 shadow-lg">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-black mb-3 tracking-tight leading-none">{item.label}</div>
                    <p className="text-zinc-500 text-base leading-relaxed font-medium">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div className="text-center" {...fadeUp(0.2)}>
            <Link to={c.enterprise.ctaRoute} className="btn-primary inline-flex items-center gap-4 text-[12px] px-12 py-5 shadow-xl">
              {c.enterprise.cta} <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 bg-zinc-50 border-t border-black/5 pb-48">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div className="mb-16" {...fadeUp()}>
            <span className="section-eyebrow">{c.contact.eyebrow}</span>
            <h2 className="text-5xl font-bold text-black tracking-tight leading-[0.9]">{c.contact.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.contact.emails.map(({ label, address }, i) => (
              <motion.div key={i} className="bg-white border border-black/5 rounded-[2.5rem] p-10 hover:border-black/10 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.02)]" {...fadeUp(i * 0.1)}>
                <div className="text-[10px] font-bold uppercase tracking-widest text-black/30 mb-6 font-mono">{label}</div>
                <a href={`mailto:${address}`} className="text-black text-sm font-bold hover:underline break-all tracking-tight decoration-black/20 underline-offset-4">{address}</a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
