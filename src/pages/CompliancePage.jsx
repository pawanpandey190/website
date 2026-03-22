import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle2, Shield, Globe, Database, Eye, Cpu, FileText, ArrowRight } from 'lucide-react'
import { complianceContent as c } from '../lib/pages-content'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
})

const aiGovIcons = [Shield, Eye, Cpu, Database, FileText, Globe]

function StatusBadge({ status, color }) {
  const styles = {
    teal:   'bg-teal/10 text-teal border-teal/30',
    gold:   'bg-gold/10 text-gold border-gold/30',
    purple: 'bg-purple/10 text-purL border-purple/30',
  }
  return (
    <span className={`text-xs font-bold px-2.5 py-1 rounded-full inline-flex border ${styles[color] || styles.teal}`}>
      {status}
    </span>
  )
}

export default function CompliancePage() {
  return (
    <div className="bg-navy min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute" style={{ width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 65%)', top: '0', left: '50%', transform: 'translateX(-50%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeUp()}>
            <span className="section-eyebrow">{c.hero.eyebrow}</span>
            <h1 className="section-heading mb-6">{c.hero.headline}</h1>
            <p className="section-subtext">{c.hero.subtext}</p>
          </motion.div>
        </div>
      </section>

      {/* Status Grid */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.statusGrid.eyebrow}</span>
            <h2 className="section-heading">{c.statusGrid.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {c.statusGrid.frameworks.map((fw, i) => (
              <motion.div key={i} className="bg-navy3 border border-white/8 rounded-xl p-6 relative overflow-hidden" {...fadeUp(i * 0.1)}>
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: fw.accent }} />
                <div className="text-2xl font-black text-white mb-1">{fw.name}</div>
                <div className="text-xs text-g600 mb-4">{fw.fullName}</div>
                <StatusBadge status={fw.status} color={fw.statusColor} />
                <p className="text-g500 text-xs leading-relaxed mt-4">{fw.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GDPR */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <motion.div {...fadeUp(0)}>
              <span className="section-eyebrow">{c.gdpr.eyebrow}</span>
              <h2 className="section-heading">{c.gdpr.heading}</h2>
              <p className="text-g400 text-sm leading-relaxed">{c.gdpr.subtext}</p>
            </motion.div>
            <motion.div className="bg-navy2 border border-white/8 rounded-xl p-7" {...fadeUp(0.1)}>
              <div className="text-xs font-bold uppercase tracking-widest text-teal mb-5">Compliance Checklist</div>
              <ul className="space-y-3">
                {c.gdpr.checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-teal mt-0.5 shrink-0" />
                    <span className="text-g400 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* India DPDP */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.dpdp.eyebrow}</span>
            <h2 className="section-heading">{c.dpdp.heading}</h2>
            <p className="section-subtext max-w-2xl mx-auto">{c.dpdp.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            {c.dpdp.items.map((item, i) => (
              <motion.div key={i} className="bg-navy3 border border-white/8 rounded-xl p-6 relative overflow-hidden" {...fadeUp(i * 0.1)}>
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: item.color }} />
                <div className="text-sm font-bold mb-2" style={{ color: item.color }}>{item.title}</div>
                <p className="text-g400 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
          <motion.div className="bg-navy3 border border-gold/20 rounded-xl p-5 flex gap-4" {...fadeUp(0.2)}>
            <span className="text-gold text-lg shrink-0">ℹ</span>
            <p className="text-g500 text-xs leading-relaxed">{c.dpdp.note}</p>
          </motion.div>
        </div>
      </section>

      {/* SOC 2 */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-4" {...fadeUp()}>
            <span className="section-eyebrow">{c.soc2.eyebrow}</span>
            <h2 className="section-heading">{c.soc2.heading}</h2>
          </motion.div>
          <motion.div className="bg-navy2 border border-gold/20 rounded-xl p-5 max-w-3xl mx-auto mb-10 flex gap-3" {...fadeUp(0.1)}>
            <StatusBadge status="In Progress" color="gold" />
            <p className="text-g400 text-sm leading-relaxed">{c.soc2.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {c.soc2.criteria.map((cr, i) => (
              <motion.div key={i} className="bg-navy2 border border-white/8 rounded-xl p-6 relative overflow-hidden" {...fadeUp(i * 0.08)}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-xs font-black text-g600">{cr.code} —</span>
                    <span className="text-white font-bold text-sm ml-1">{cr.name}</span>
                  </div>
                  <StatusBadge status={cr.status} color={cr.statusColor} />
                </div>
                <p className="text-g400 text-xs leading-relaxed">{cr.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ISO 27001 */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-4" {...fadeUp()}>
            <span className="section-eyebrow">{c.iso27001.eyebrow}</span>
            <h2 className="section-heading">{c.iso27001.heading}</h2>
          </motion.div>
          <motion.div className="bg-navy3 border border-purple/20 rounded-xl p-5 max-w-3xl mx-auto mb-10 flex gap-3" {...fadeUp(0.1)}>
            <StatusBadge status="Roadmap 2026" color="purple" />
            <p className="text-g400 text-sm leading-relaxed">{c.iso27001.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {c.iso27001.items.map((item, i) => (
              <motion.div key={i} className="bg-navy3 border border-white/8 rounded-xl p-6 relative overflow-hidden" {...fadeUp(i * 0.1)}>
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: item.color }} />
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-xs font-black" style={{ color: item.color }}>{item.code}</span>
                  <span className="text-white font-bold text-sm">{item.title}</span>
                </div>
                <p className="text-g400 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Governance */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.aiGovernance.eyebrow}</span>
            <h2 className="section-heading">{c.aiGovernance.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {c.aiGovernance.items.map((item, i) => {
              const Icon = aiGovIcons[i]
              return (
                <motion.div key={i} className="bg-navy2 border border-white/8 rounded-xl p-6 relative overflow-hidden" {...fadeUp(i * 0.08)}>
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

      {/* Enterprise Agreements */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.enterprise.eyebrow}</span>
            <h2 className="section-heading">{c.enterprise.heading}</h2>
            <p className="section-subtext max-w-2xl mx-auto">{c.enterprise.subtext}</p>
          </motion.div>
          <motion.div className="bg-navy3 border border-white/8 rounded-xl p-8 mb-6" {...fadeUp(0.1)}>
            <ul className="space-y-5">
              {c.enterprise.items.map((item, i) => (
                <li key={i} className={`flex items-start gap-5 ${i < c.enterprise.items.length - 1 ? 'border-b border-white/5 pb-5' : ''}`}>
                  <CheckCircle2 size={16} className="text-gold mt-0.5 shrink-0" />
                  <div>
                    <div className="text-white font-semibold text-sm mb-1">{item.label}</div>
                    <p className="text-g400 text-sm leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div className="text-center" {...fadeUp(0.2)}>
            <Link to={c.enterprise.ctaRoute} className="btn-primary inline-flex items-center gap-2">
              {c.enterprise.cta} <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="text-center mb-8" {...fadeUp()}>
            <span className="section-eyebrow">{c.contact.eyebrow}</span>
            <h2 className="section-heading">{c.contact.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {c.contact.emails.map(({ label, address }, i) => (
              <motion.div key={i} className="bg-navy2 border border-white/8 rounded-xl p-6 text-center" {...fadeUp(i * 0.1)}>
                <div className="text-xs font-bold uppercase tracking-widest text-g600 mb-3">{label}</div>
                <a href={`mailto:${address}`} className="text-gold text-sm font-medium hover:underline break-all">{address}</a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
