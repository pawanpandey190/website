import { motion } from 'framer-motion'
import { Shield, Database, Share2, UserCheck, Globe, Cookie, Mail, RefreshCw } from 'lucide-react'
import { privacyContent as c } from '../lib/pages-content'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
})

const useIcons = [Shield, Database, Shield, Globe, Mail, UserCheck]

export default function PrivacyPage() {
  return (
    <div className="bg-white min-h-screen text-black">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)]">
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
              {[c.hero.effectiveDate, c.hero.jurisdiction].map((chip, i) => (
                <span key={i} className="text-[11px] font-bold px-8 py-3 rounded-full bg-white/5 text-white/50 border border-white/10 uppercase tracking-[0.2em] font-mono">{chip}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scope */}
      <section className="py-40 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-32" {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">{c.scope.eyebrow}</span>
            <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tighter mb-12 leading-[0.9]">{c.scope.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.scope.items.map((item, i) => (
              <motion.div key={i} className="bg-white border border-black/5 rounded-[2.5rem] p-12 hover:border-[var(--boomi-blue)]/20 transition-all group shadow-sm" {...fadeUp(i * 0.1)}>
                <div className="text-[11px] font-bold text-black/30 uppercase tracking-[0.3em] mb-10 pb-6 border-b border-black/5 font-mono group-hover:text-black/50 transition-colors">{item.title}</div>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data We Collect */}
      <section className="py-40 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-32" {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">{c.dataTable.eyebrow}</span>
            <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tighter mb-12 leading-[0.9]">{c.dataTable.heading}</h2>
            <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto leading-relaxed">{c.dataTable.subtext}</p>
          </motion.div>
          <motion.div className="bg-white border border-black/5 rounded-[3.5rem] overflow-hidden max-w-6xl mx-auto shadow-[0_40px_100px_rgba(0,0,0,0.05)]" {...fadeUp(0.1)}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-black/[0.02] border-b border-black/5">
                    {['Category', 'Examples', 'Legal Basis', 'Retention'].map(h => (
                      <th key={h} className="text-[11px] font-bold uppercase tracking-[0.3em] text-black/30 px-10 py-6 text-left font-mono">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.dataTable.rows.map((row, i) => (
                    <tr key={i} className="border-b border-black/5 last:border-0 hover:bg-black/[0.01] transition-colors">
                      <td className="text-black font-bold px-10 py-8 align-top whitespace-nowrap">{row.category}</td>
                      <td className="text-zinc-500 px-10 py-8 leading-relaxed align-top">{row.examples}</td>
                      <td className="text-zinc-500 px-10 py-8 leading-relaxed italic align-top">{row.basis}</td>
                      <td className="text-zinc-400 px-10 py-8 leading-relaxed align-top whitespace-nowrap">{row.retention}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How We Use Data */}
      <section className="py-40 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-16" {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">{c.uses.eyebrow}</span>
            <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tighter mb-12 leading-[0.9]">{c.uses.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.uses.items.map((item, i) => {
              const Icon = useIcons[i]
              return (
                <motion.div key={i} className="bg-white border border-black/5 rounded-[2.5rem] p-10 transition-all hover:border-[var(--boomi-blue)]/20 shadow-sm" {...fadeUp(i * 0.08)}>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-8 bg-black text-white shadow-lg">
                    <Icon size={20} />
                  </div>
                  <div className="text-xl font-bold text-black mb-4 tracking-tight leading-none">{item.title}</div>
                  <p className="text-zinc-500 text-sm leading-relaxed font-medium">{item.body}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Sub-processors */}
      <section className="py-40 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="mb-24 text-center" {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">{c.subprocessors.eyebrow}</span>
            <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tighter mb-12 leading-[0.9]">{c.subprocessors.heading}</h2>
            <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto leading-relaxed">{c.subprocessors.subtext}</p>
          </motion.div>
          <motion.div className="bg-white border border-black/5 rounded-[3.5rem] overflow-hidden max-w-6xl mx-auto shadow-[0_40px_100px_rgba(0,0,0,0.05)]" {...fadeUp(0.1)}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-black/[0.02] border-b border-black/5">
                    {['Sub-processor', 'Purpose', 'Location', 'Safeguard'].map(h => (
                      <th key={h} className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40 px-10 py-6 text-left font-mono">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.subprocessors.rows.map((row, i) => (
                    <tr key={i} className="border-b border-black/5 last:border-0 hover:bg-black/[0.01] transition-colors">
                      <td className="text-black font-bold px-10 py-8">{row.name}</td>
                      <td className="text-zinc-500 px-10 py-8">{row.purpose}</td>
                      <td className="text-zinc-400 px-10 py-8">{row.location}</td>
                      <td className="text-zinc-500 px-10 py-8 italic">{row.safeguard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Your Rights */}
      <section className="py-40 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-24" {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">{c.rights.eyebrow}</span>
            <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tighter mb-12 leading-[0.9]">{c.rights.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24 max-w-6xl mx-auto">
            {[c.rights.gdpr, c.rights.dpdp].map((col, ci) => (
              <motion.div key={ci} className="bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-sm" {...fadeUp(ci * 0.1)}>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/20 mb-10 font-mono">{col.label}</div>
                <ul className="space-y-8">
                  {col.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-6">
                      <div className="w-1.5 h-1.5 rounded-full bg-black mt-2.5 shrink-0 opacity-20" />
                      <span className="text-black/70 text-lg font-bold tracking-tight leading-snug">
                        {item.title} <span className="text-black/30 ml-2 font-mono text-xs font-normal">({item.ref})</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <motion.div className="bg-black text-white rounded-[3rem] p-16 flex items-center gap-12 max-w-4xl mx-auto shadow-2xl relative overflow-hidden" {...fadeUp(0.2)}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32" />
            <Mail size={40} className="text-[var(--boomi-blue)] shrink-0 opacity-40" />
            <span className="text-white/70 text-xl leading-relaxed font-medium">
              To exercise your rights, email <a href={`mailto:${c.rights.contact}`} className="text-white hover:underline font-bold decoration-white/30 underline-offset-8">{c.rights.contact}</a>. {c.rights.responseTime}
            </span>
          </motion.div>
        </div>
      </section>

      {/* International Transfers */}
      <section className="py-40 bg-zinc-50 border-y border-black/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-white border border-black/5 rounded-[3.5rem] p-16 shadow-[0_40px_100px_rgba(0,0,0,0.05)]" {...fadeUp()}>
            <div className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">{c.transfers.eyebrow}</div>
            <h2 className="text-5xl font-bold text-black mb-8 tracking-tighter leading-[1]">{c.transfers.heading}</h2>
            <p className="text-black/50 text-xl leading-relaxed font-medium">{c.transfers.body}</p>
          </motion.div>
        </div>
      </section>

      {/* Cookies */}
      <section className="py-40 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="mb-24 text-center" {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">{c.cookies.eyebrow}</span>
            <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tighter mb-12 leading-[0.9]">{c.cookies.heading}</h2>
          </motion.div>
          <motion.div className="bg-white border border-black/5 rounded-[3.5rem] overflow-hidden max-w-6xl mx-auto mb-16 shadow-[0_40px_100px_rgba(0,0,0,0.05)]" {...fadeUp(0.1)}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-black/[0.02] border-b border-black/5">
                    {['Cookie', 'Type', 'Purpose', 'Duration'].map(h => (
                      <th key={h} className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40 px-10 py-6 text-left font-mono">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.cookies.rows.map((row, i) => (
                    <tr key={i} className="border-b border-black/5 last:border-0 hover:bg-black/[0.01] transition-colors">
                      <td className="text-black font-mono text-xs px-10 py-8">{row.name}</td>
                      <td className="text-zinc-500 px-10 py-8">{row.type}</td>
                      <td className="text-zinc-500 px-10 py-8 leading-relaxed">{row.purpose}</td>
                      <td className="text-zinc-400 px-10 py-8 font-mono text-xs">{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
          <p className="text-zinc-400 text-[10px] text-center font-bold uppercase tracking-[0.2em] font-mono">{c.cookies.optOut}</p>
        </div>
      </section>

      {/* Contact */}
      <section className="py-40 bg-zinc-50 border-y border-black/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-white border border-black/5 rounded-[3.5rem] p-16 shadow-[0_40px_100px_rgba(0,0,0,0.05)]" {...fadeUp()}>
            <div className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">{c.contact.eyebrow}</div>
            <h2 className="text-4xl font-bold text-black mb-16 tracking-tighter leading-[1]">{c.contact.heading}</h2>
            <div className="space-y-10">
              {[
                { label: 'Privacy Officer', value: c.contact.privacyEmail, href: `mailto:${c.contact.privacyEmail}` },
                { label: 'Grievance', value: c.contact.grievanceOfficer },
                { label: 'Authority', value: c.contact.dpa },
                { label: 'Address', value: c.contact.address },
              ].map(({ label, value, href }) => (
                <div key={label} className="flex flex-col sm:flex-row sm:gap-16 border-b border-black/5 pb-10 last:border-0 last:pb-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-black/20 sm:w-64 shrink-0 font-mono">{label}</span>
                  {href ? (
                    <a href={href} className="text-black text-xl font-bold hover:underline decoration-black/20 underline-offset-8">{value}</a>
                  ) : (
                    <span className="text-black/70 text-lg font-bold tracking-tight leading-relaxed">{value}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Changes */}
      <section className="py-40 pb-64">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-black text-white rounded-[3.5rem] p-16 flex gap-12 items-center shadow-2xl relative overflow-hidden" {...fadeUp()}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32" />
            <RefreshCw size={48} className="text-white/20 shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tighter">{c.changes.heading}</h3>
              <p className="text-white/60 text-lg leading-relaxed font-medium">{c.changes.body}</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
