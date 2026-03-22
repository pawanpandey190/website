import { motion } from 'framer-motion'
import { Shield, Database, Share2, UserCheck, Globe, Cookie, Mail, RefreshCw } from 'lucide-react'
import { privacyContent as c } from '../lib/pages-content'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
})

const useIcons = [Shield, Database, Shield, Globe, Mail, UserCheck]

export default function PrivacyPage() {
  return (
    <div className="bg-navy min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute" style={{ width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(5,150,105,0.12) 0%, transparent 65%)', top: '0', left: '50%', transform: 'translateX(-50%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeUp()}>
            <span className="section-eyebrow">{c.hero.eyebrow}</span>
            <h1 className="section-heading mb-6">{c.hero.headline}</h1>
            <p className="section-subtext mb-8">{c.hero.subtext}</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[c.hero.effectiveDate, c.hero.jurisdiction].map((chip, i) => (
                <span key={i} className="text-xs font-medium px-3 py-1.5 rounded-full bg-teal/10 text-teal border border-teal/30">{chip}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scope */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.scope.eyebrow}</span>
            <h2 className="section-heading">{c.scope.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.scope.items.map((item, i) => (
              <motion.div key={i} className="bg-navy3 border border-white/8 rounded-xl p-7 relative overflow-hidden" {...fadeUp(i * 0.1)}>
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: item.color }} />
                <div className="text-sm font-bold mb-3" style={{ color: item.color }}>{item.title}</div>
                <p className="text-g400 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data We Collect */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.dataTable.eyebrow}</span>
            <h2 className="section-heading">{c.dataTable.heading}</h2>
            <p className="section-subtext max-w-2xl mx-auto">{c.dataTable.subtext}</p>
          </motion.div>
          <motion.div className="overflow-x-auto rounded-xl border border-white/8" {...fadeUp(0.1)}>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy3 border-b border-white/8">
                  {['Category', 'Examples', 'Legal Basis', 'Retention'].map(h => (
                    <th key={h} className="text-xs font-bold uppercase tracking-wider text-g600 px-4 py-3 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.dataTable.rows.map((row, i) => (
                  <tr key={i} className={i % 2 === 1 ? 'bg-navy3/30' : ''}>
                    <td className="text-white font-medium px-4 py-3 border-b border-white/5">{row.category}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.examples}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.basis}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.retention}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* How We Use Data */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.uses.eyebrow}</span>
            <h2 className="section-heading">{c.uses.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {c.uses.items.map((item, i) => {
              const Icon = useIcons[i]
              return (
                <motion.div key={i} className="bg-navy3 border border-white/8 rounded-xl p-6 relative overflow-hidden" {...fadeUp(i * 0.08)}>
                  <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: item.color }} />
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-4" style={{ background: `${item.color}18` }}>
                    <Icon size={16} style={{ color: item.color }} />
                  </div>
                  <div className="text-sm font-bold text-white mb-2">{item.title}</div>
                  <p className="text-g400 text-sm leading-relaxed">{item.body}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Sub-processors */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="mb-8" {...fadeUp()}>
            <span className="section-eyebrow">{c.subprocessors.eyebrow}</span>
            <h2 className="section-heading">{c.subprocessors.heading}</h2>
            <p className="section-subtext">{c.subprocessors.subtext}</p>
          </motion.div>
          <motion.div className="overflow-x-auto rounded-xl border border-white/8" {...fadeUp(0.1)}>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy3 border-b border-white/8">
                  {['Sub-processor', 'Purpose', 'Location', 'Safeguard'].map(h => (
                    <th key={h} className="text-xs font-bold uppercase tracking-wider text-g600 px-4 py-3 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.subprocessors.rows.map((row, i) => (
                  <tr key={i} className={i % 2 === 1 ? 'bg-navy3/30' : ''}>
                    <td className="text-white font-medium px-4 py-3 border-b border-white/5">{row.name}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.purpose}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.location}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.safeguard}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Your Rights */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.rights.eyebrow}</span>
            <h2 className="section-heading">{c.rights.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {[c.rights.gdpr, c.rights.dpdp].map((col, ci) => (
              <motion.div key={ci} className="bg-navy3 border border-white/8 rounded-xl p-7" {...fadeUp(ci * 0.1)}>
                <div className="text-xs font-bold uppercase tracking-widest text-cyan mb-5">{col.label}</div>
                <ul className="space-y-3">
                  {col.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-cyan/10 border border-cyan/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                      </span>
                      <span className="text-g400 text-sm">{item.title} <span className="text-g600">({item.ref})</span></span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <motion.div className="bg-navy3 border border-teal/20 rounded-xl p-5 flex items-center gap-4" {...fadeUp(0.2)}>
            <Mail size={18} className="text-teal shrink-0" />
            <span className="text-g400 text-sm">To exercise your rights, email <a href={`mailto:${c.rights.contact}`} className="text-teal hover:underline">{c.rights.contact}</a>. {c.rights.responseTime}</span>
          </motion.div>
        </div>
      </section>

      {/* International Transfers */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-navy2 border border-white/8 rounded-xl p-8" {...fadeUp()}>
            <span className="section-eyebrow">{c.transfers.eyebrow}</span>
            <h2 className="text-xl font-bold text-white mb-4">{c.transfers.heading}</h2>
            <p className="text-g400 text-sm leading-relaxed">{c.transfers.body}</p>
          </motion.div>
        </div>
      </section>

      {/* Cookies */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="mb-8" {...fadeUp()}>
            <span className="section-eyebrow">{c.cookies.eyebrow}</span>
            <h2 className="section-heading">{c.cookies.heading}</h2>
          </motion.div>
          <motion.div className="overflow-x-auto rounded-xl border border-white/8 mb-4" {...fadeUp(0.1)}>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy3 border-b border-white/8">
                  {['Cookie', 'Type', 'Purpose', 'Duration'].map(h => (
                    <th key={h} className="text-xs font-bold uppercase tracking-wider text-g600 px-4 py-3 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.cookies.rows.map((row, i) => (
                  <tr key={i} className={i % 2 === 1 ? 'bg-navy3/30' : ''}>
                    <td className="text-white font-mono text-xs px-4 py-3 border-b border-white/5">{row.name}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.type}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.purpose}</td>
                    <td className="text-g400 px-4 py-3 border-b border-white/5">{row.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
          <p className="text-g600 text-xs">{c.cookies.optOut}</p>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-navy2 border border-white/8 rounded-xl p-8" {...fadeUp()}>
            <span className="section-eyebrow">{c.contact.eyebrow}</span>
            <h2 className="text-xl font-bold text-white mb-6">{c.contact.heading}</h2>
            <div className="space-y-3">
              {[
                { label: 'Privacy Officer', value: c.contact.privacyEmail, href: `mailto:${c.contact.privacyEmail}` },
                { label: 'Grievance (DPDP Act)', value: c.contact.grievanceOfficer },
                { label: 'Supervisory Authority', value: c.contact.dpa },
                { label: 'Registered Address', value: c.contact.address },
              ].map(({ label, value, href }) => (
                <div key={label} className="flex flex-col sm:flex-row sm:gap-4 border-b border-white/5 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-g600 sm:w-48 shrink-0">{label}</span>
                  {href ? (
                    <a href={href} className="text-teal text-sm hover:underline">{value}</a>
                  ) : (
                    <span className="text-g400 text-sm">{value}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Changes */}
      <section className="py-16 bg-navy2">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-navy3 border border-white/8 rounded-xl p-8 flex gap-5" {...fadeUp()}>
            <RefreshCw size={20} className="text-gold shrink-0 mt-0.5" />
            <div>
              <h3 className="text-white font-bold mb-2">{c.changes.heading}</h3>
              <p className="text-g400 text-sm leading-relaxed">{c.changes.body}</p>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
