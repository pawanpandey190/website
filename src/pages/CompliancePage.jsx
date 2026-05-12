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
      <section className="relative pt-64 pb-48 overflow-hidden bg-[var(--color-navy)]">
        {/* Concentric Circle Pattern */}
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
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="text-[11px] font-bold text-[var(--color-primary)] tracking-[0.4em] uppercase mb-10 block font-mono">{c.hero.eyebrow}</span>
            <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-16 leading-[0.85]">
                Governed <br /> <span className="text-white/40">Trust.</span>
            </h1>
            <p className="text-xl text-white/50 font-medium max-w-3xl mx-auto leading-relaxed mb-12">
              {c.hero.subtext}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Status Grid */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div className="text-center mb-32" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.statusGrid.eyebrow}</span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight leading-[0.9] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {c.statusGrid.heading}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.statusGrid.frameworks.map((fw, i) => (
              <motion.div 
                key={i} 
                className="relative p-[1px] rounded-[3rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-white p-12 rounded-[2.9rem] h-full flex flex-col group-hover:bg-zinc-50/50 transition-all shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)]">
                    <div className="text-4xl font-bold text-black mb-3 tracking-tighter">{fw.name}</div>
                    <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-10 pb-6 border-b border-black/5 font-mono">{fw.fullName}</div>
                    <StatusBadge status={fw.status} />
                    <p className="text-zinc-500 text-sm leading-relaxed mt-10 font-medium">{fw.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GDPR */}
      <section className="py-32 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 block font-mono">{c.gdpr.eyebrow}</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-8 tracking-tight leading-[1]">{c.gdpr.heading}</h2>
              <p className="text-zinc-500 text-lg leading-relaxed font-medium">{c.gdpr.subtext}</p>
            </motion.div>
            <motion.div 
                className="relative p-[1px] rounded-[3.5rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
              <div className="bg-white p-16 rounded-[3.4rem] shadow-[0_80px_150px_-30px_rgba(0,0,0,0.1)]">
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/30 mb-10 font-mono">Compliance Checklist</div>
                <ul className="space-y-6">
                    {c.gdpr.checklist.map((item, i) => (
                    <li key={i} className="flex items-start gap-6">
                        <CheckCircle2 size={24} className="text-[var(--color-primary)] mt-1 shrink-0" />
                        <span className="text-zinc-500 text-lg font-medium leading-relaxed">{item}</span>
                    </li>
                    ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* India DPDP */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div className="text-center mb-24" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.dpdp.eyebrow}</span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight mb-8 leading-[0.9] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {c.dpdp.heading}
            </h2>
            <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto">{c.dpdp.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-24">
            {c.dpdp.items.map((item, i) => (
              <motion.div 
                key={i} 
                className="relative p-[1px] rounded-[3rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-white p-12 rounded-[2.9rem] h-full group-hover:bg-zinc-50/50 transition-all shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)]">
                    <div className="text-[10px] font-bold text-black/40 uppercase tracking-[0.2em] mb-6 font-mono">{item.title}</div>
                    <p className="text-zinc-500 text-xl leading-relaxed font-medium">{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div 
            className="bg-black text-white rounded-[3rem] p-12 flex gap-10 max-w-5xl mx-auto shadow-[0_80px_150px_-30px_rgba(0,0,0,0.4)] items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-4 h-4 rounded-full bg-white shrink-0 animate-pulse opacity-40" />
            <p className="text-white/60 text-lg leading-relaxed font-medium font-mono uppercase tracking-widest">{c.dpdp.note}</p>
          </motion.div>
        </div>
      </section>

      {/* SOC 2 */}
      <section className="py-32 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div className="text-center mb-24" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.soc2.eyebrow}</span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight mb-8 leading-[0.9] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {c.soc2.heading}
            </h2>
          </motion.div>
          <motion.div 
            className="bg-black text-white rounded-[3.5rem] p-20 max-w-5xl mx-auto mb-32 flex flex-col items-center text-center shadow-[0_80px_150px_-30px_rgba(0,0,0,0.4)]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40 mb-10 font-mono">Current Status</div>
            <p className="text-3xl font-bold leading-tight tracking-tight max-w-3xl">{c.soc2.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.soc2.criteria.map((cr, i) => (
              <motion.div 
                key={i} 
                className="relative p-[1px] rounded-[3rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-white p-12 rounded-[2.9rem] h-full flex flex-col group-hover:bg-zinc-50/50 transition-all shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)]">
                    <div className="flex items-start justify-between mb-10">
                    <div>
                        <div className="text-[10px] font-bold text-black/30 uppercase tracking-widest mb-3 font-mono">{cr.code}</div>
                        <div className="text-2xl font-bold text-black tracking-tight leading-none">{cr.name}</div>
                    </div>
                    <StatusBadge status={cr.status} />
                    </div>
                    <p className="text-zinc-500 text-base leading-relaxed font-medium">{cr.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ISO 27001 */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div className="text-center mb-24" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.iso27001.eyebrow}</span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight mb-8 leading-[0.9] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {c.iso27001.heading}
            </h2>
          </motion.div>
          <motion.div 
            className="bg-white border border-black/5 rounded-[3.5rem] p-16 max-w-5xl mx-auto mb-32 flex flex-col items-center text-center shadow-[0_40px_100px_rgba(0,0,0,0.05)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <StatusBadge status="Roadmap 2026" />
            <p className="text-zinc-500 text-2xl font-medium leading-relaxed mt-10 tracking-tight">{c.iso27001.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {c.iso27001.items.map((item, i) => (
              <motion.div 
                key={i} 
                className="relative p-[1px] rounded-[3.5rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-white p-12 rounded-[3.4rem] h-full flex flex-col group-hover:bg-zinc-50/50 transition-all shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)]">
                    <div className="flex items-baseline gap-4 mb-8">
                    <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest font-mono">{item.code}</span>
                    <span className="text-2xl font-bold text-black tracking-tight leading-none">{item.title}</span>
                    </div>
                    <p className="text-zinc-500 text-base leading-relaxed font-medium">{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Governance */}
      <section className="py-32 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div className="text-center mb-32" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.aiGovernance.eyebrow}</span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight leading-[0.9] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {c.aiGovernance.heading}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {c.aiGovernance.items.map((item, i) => {
              const Icon = aiGovIcons[i]
              return (
                <motion.div 
                    key={i} 
                    className="relative p-[1px] rounded-[3rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                >
                  <div className="bg-white p-12 rounded-[2.9rem] h-full group-hover:bg-zinc-50/50 transition-all shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)]">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-10 bg-black text-white shadow-xl group-hover:scale-110 transition-transform duration-500">
                        <Icon size={28} />
                    </div>
                    <div className="text-2xl font-bold text-black mb-4 tracking-tight leading-none">{item.title}</div>
                    <p className="text-zinc-500 text-base leading-relaxed font-medium">{item.body}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Agreements */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div className="text-center mb-24" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.enterprise.eyebrow}</span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight leading-[0.9] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {c.enterprise.heading}
            </h2>
            <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto">{c.enterprise.subtext}</p>
          </motion.div>
          <motion.div 
            className="relative p-[1px] rounded-[3.5rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 mb-24 max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white p-16 rounded-[3.4rem] shadow-[0_80px_150px_-30px_rgba(0,0,0,0.1)]">
                <ul className="space-y-12">
                {c.enterprise.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-10 last:border-0 border-b border-black/5 pb-12 last:pb-0">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center shrink-0 shadow-lg">
                        <CheckCircle2 size={24} />
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-black mb-4 tracking-tight leading-none">{item.label}</div>
                        <p className="text-zinc-500 text-lg leading-relaxed font-medium">{item.body}</p>
                    </div>
                    </li>
                ))}
                </ul>
            </div>
          </motion.div>
          <motion.div className="text-center" {...fadeUp(0.2)}>
            <Link to={c.enterprise.ctaRoute} className="btn-primary inline-flex items-center gap-6 text-[12px] px-16 py-6 shadow-2xl">
              {c.enterprise.cta} <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-48 bg-zinc-50 border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 text-center md:px-20">
          <motion.div className="mb-24" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.contact.eyebrow}</span>
            <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tight leading-[0.9]">{c.contact.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.contact.emails.map(({ label, address }, i) => (
              <motion.div 
                key={i} 
                className="relative p-[1px] rounded-[3rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-white p-12 rounded-[2.9rem] h-full group-hover:bg-zinc-50/50 transition-all shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)]">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-black/30 mb-8 font-mono">{label}</div>
                    <a href={`mailto:${address}`} className="text-black text-lg font-bold hover:underline break-all tracking-tight decoration-black/20 underline-offset-8">{address}</a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
