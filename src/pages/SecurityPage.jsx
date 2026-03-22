import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Shield, Lock, Globe, AlertTriangle, Eye, Key, Server, Cpu, Network, FileText, Users, Code, ArrowRight } from 'lucide-react'
import { securityContent as c } from '../lib/pages-content'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
})

const infraIcons = [Server, Lock, Globe, Shield, Key, AlertTriangle]
const appSecIcons = [Code, Eye, Shield, Users]

export default function SecurityPage() {
  return (
    <div className="bg-navy min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute" style={{ width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(8,145,178,0.15) 0%, transparent 65%)', top: '0', left: '50%', transform: 'translateX(-50%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeUp()}>
            <span className="section-eyebrow">{c.hero.eyebrow}</span>
            <h1 className="section-heading mb-6">{c.hero.headline}</h1>
            <p className="section-subtext mb-8">{c.hero.subtext}</p>
            <div className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-cyan/10 text-cyan border border-cyan/30">
              <Shield size={12} />
              Security contact: <a href={`mailto:${c.hero.contactEmail}`} className="hover:underline ml-1">{c.hero.contactEmail}</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.principles.eyebrow}</span>
            <h2 className="section-heading">{c.principles.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.principles.items.map((item, i) => (
              <motion.div key={i} className="bg-navy3 border border-white/8 rounded-xl p-7 relative overflow-hidden" {...fadeUp(i * 0.1)}>
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: item.color }} />
                <div className="text-sm font-bold mb-3" style={{ color: item.color }}>{item.title}</div>
                <p className="text-g400 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.infrastructure.eyebrow}</span>
            <h2 className="section-heading">{c.infrastructure.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {c.infrastructure.items.map((item, i) => {
              const Icon = infraIcons[i]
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

      {/* Data Isolation */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.isolation.eyebrow}</span>
            <h2 className="section-heading">{c.isolation.heading}</h2>
            <p className="section-subtext max-w-2xl mx-auto">{c.isolation.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {c.isolation.items.map((item, i) => (
              <motion.div key={i} className="bg-navy3 border border-white/8 rounded-xl p-7 relative overflow-hidden" {...fadeUp(i * 0.1)}>
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: item.color }} />
                <div className="text-sm font-bold mb-3" style={{ color: item.color }}>{item.title}</div>
                <p className="text-g400 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Access Controls */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.access.eyebrow}</span>
            <h2 className="section-heading">{c.access.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[c.access.internal, c.access.customer].map((col, ci) => (
              <motion.div key={ci} className="bg-navy2 border border-white/8 rounded-xl p-7" {...fadeUp(ci * 0.1)}>
                <div className="text-xs font-bold uppercase tracking-widest text-cyan mb-5">{col.label}</div>
                <ul className="space-y-3">
                  {col.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Key size={14} className="text-cyan mt-0.5 shrink-0" />
                      <span className="text-g400 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Security */}
      <section className="py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.appSec.eyebrow}</span>
            <h2 className="section-heading">{c.appSec.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {c.appSec.items.map((item, i) => {
              const Icon = appSecIcons[i]
              return (
                <motion.div key={i} className="bg-navy3 border border-white/8 rounded-xl p-6 relative overflow-hidden" {...fadeUp(i * 0.1)}>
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

      {/* Incident Response */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" {...fadeUp()}>
            <span className="section-eyebrow">{c.incident.eyebrow}</span>
            <h2 className="section-heading">{c.incident.heading}</h2>
          </motion.div>
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-6 top-8 bottom-8 w-px bg-white/8 hidden md:block" />
            <div className="space-y-4">
              {c.incident.steps.map((step, i) => (
                <motion.div key={i} className="relative flex gap-6 bg-navy2 border border-white/8 rounded-xl p-6" {...fadeUp(i * 0.08)}>
                  <div className="w-10 h-10 rounded-full bg-navy3 border border-cyan/30 flex items-center justify-center shrink-0 z-10">
                    <span className="text-xs font-black text-cyan">{step.num}</span>
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm mb-1">{step.title}</div>
                    <p className="text-g400 text-sm leading-relaxed">{step.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vulnerability Disclosure */}
      <section className="py-16 bg-navy2">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-navy3 border border-teal/30 rounded-xl p-8" {...fadeUp()}>
            <span className="section-eyebrow">{c.disclosure.eyebrow}</span>
            <h2 className="text-xl font-bold text-white mb-2">{c.disclosure.heading}</h2>
            <p className="text-g400 text-sm mb-6">{c.disclosure.subtext}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-teal mb-3">Our Commitments</div>
                <ul className="space-y-2">
                  {c.disclosure.commitments.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0" />
                      <span className="text-g400 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">Out of Scope</div>
                <ul className="space-y-2">
                  {c.disclosure.outOfScope.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400/50 mt-2 shrink-0" />
                      <span className="text-g400 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-white/8 pt-5 flex items-center gap-3">
              <Shield size={16} className="text-teal shrink-0" />
              <span className="text-g400 text-sm">Report vulnerabilities to: <a href={`mailto:${c.disclosure.email}`} className="text-teal hover:underline font-medium">{c.disclosure.email}</a></span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Compliance Link */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div className="bg-navy2 border border-white/8 rounded-xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6" {...fadeUp()}>
            <div className="flex-1">
              <h3 className="text-white font-bold mb-2">{c.complianceLink.heading}</h3>
              <p className="text-g400 text-sm leading-relaxed">{c.complianceLink.body}</p>
            </div>
            <Link to={c.complianceLink.linkRoute} className="btn-ghost whitespace-nowrap flex items-center gap-2 shrink-0">
              {c.complianceLink.linkLabel} <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
