import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Shield, Lock, Globe, AlertTriangle, Eye, Key, Server, Code, ArrowRight, Tag } from 'lucide-react'
import { securityContent as c } from '../lib/pages-content'

const infraIcons = [Server, Lock, Globe, Shield, Key, AlertTriangle]
const appSecIcons = [Code, Eye, Shield, Tag]

export default function SecurityPage() {
  return (
    <div className="bg-white min-h-screen text-black">

      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)]">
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
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="text-[11px] font-bold text-[var(--color-primary)] tracking-[0.4em] uppercase mb-10 block font-mono">{c.hero.eyebrow}</span>
            <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-16 leading-[0.85]">
                Regulated <br /> <span className="text-white/40">Intelligence.</span>
            </h1>
            <p className="text-xl text-white/50 font-medium max-w-3xl mx-auto leading-relaxed mb-20">
              {c.hero.subtext}
            </p>
            <div className="inline-flex items-center gap-6 px-10 py-6 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold text-white/40 tracking-[0.3em] uppercase font-mono backdrop-blur-md">
              <Shield size={18} className="text-[var(--color-primary)]" />
              Security contact: <a href={`mailto:${c.hero.contactEmail}`} className="text-white hover:text-white/60 transition-colors underline decoration-white/10 underline-offset-4">{c.hero.contactEmail}</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div className="mb-24 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.principles.eyebrow}</div>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight leading-[0.9] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {c.principles.heading}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.principles.items.map((item, i) => (
              <motion.div 
                key={i} 
                className="relative p-[1px] rounded-[3rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-white p-12 rounded-[2.9rem] h-full flex flex-col group-hover:bg-zinc-50/50 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
                    <div className="text-[10px] font-bold text-black/20 uppercase tracking-[0.3em] mb-10 font-mono group-hover:text-black/40 transition-colors">{item.title}</div>
                    <p className="text-zinc-500 text-lg leading-relaxed font-medium">{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Security Controls - 4 Tiles */}
      <section className="py-32 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div className="mb-24 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.infrastructure.eyebrow}</div>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight leading-[0.9] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {c.infrastructure.heading}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {c.infrastructure.items.map((item, i) => {
              const Icon = infraIcons[i] || Shield
              return (
                <motion.div 
                  key={i} 
                  className="relative p-[1px] rounded-[3rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="bg-white p-12 rounded-[2.9rem] h-full flex gap-10 items-center shadow-[0_40px_120px_-20px_rgba(0,0,0,0.12)] group-hover:bg-zinc-50/50 transition-all">
                    <div className="flex-shrink-0 w-20 h-20 rounded-3xl bg-black text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                      <Icon size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-black mb-4 tracking-tight leading-tight">{item.title}</h3>
                      <p className="text-zinc-500 text-base leading-relaxed font-medium">{item.body}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Data Isolation */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div className="mb-24 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.isolation.eyebrow}</div>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight mb-10 leading-[0.9] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {c.isolation.heading}
            </h2>
            <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto">{c.isolation.subtext}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {c.isolation.items.map((item, i) => (
              <motion.div 
                key={i} 
                className="relative p-[1px] rounded-[3.5rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-white p-16 rounded-[3.4rem] h-full flex flex-col group-hover:bg-zinc-50/50 transition-all shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)]">
                    <div className="text-[10px] font-bold text-black/20 uppercase tracking-[0.3em] mb-10 font-mono group-hover:text-black/40 transition-colors">{item.title}</div>
                    <p className="text-zinc-500 text-xl leading-relaxed font-medium">{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Security */}
      <section className="py-32 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <motion.div className="mb-24 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{c.appSec.eyebrow}</div>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight leading-[0.9] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {c.appSec.heading}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {c.appSec.items.map((item, i) => {
              const Icon = appSecIcons[i] || Shield
              return (
                <motion.div 
                  key={i} 
                  className="relative p-[1px] rounded-[3rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="bg-white p-12 rounded-[2.9rem] h-full flex items-start gap-12 group-hover:bg-zinc-50/50 transition-all shadow-[0_40px_100px_rgba(0,0,0,0.05)]">
                    <div className="w-20 h-20 rounded-[1.5rem] bg-black text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-500">
                        <Icon size={32} />
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-black mb-4 tracking-tight">{item.title}</div>
                        <p className="text-zinc-500 text-base leading-relaxed font-medium">{item.body}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Vulnerability Disclosure */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1000px] mx-auto px-6">
          <motion.div 
            className="relative p-[1px] rounded-[3.5rem] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white p-20 rounded-[3.4rem] shadow-[0_80px_150px_-30px_rgba(0,0,0,0.15)] relative overflow-hidden">
                <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4 font-mono">{c.disclosure.eyebrow}</div>
                <h2 className="text-4xl font-bold text-black mb-10 tracking-tight leading-[0.9]">{c.disclosure.heading}</h2>
                <p className="text-zinc-500 text-lg mb-20 leading-relaxed font-medium max-w-2xl">{c.disclosure.subtext}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
                    <div>
                        <div className="text-[10px] font-bold text-black/20 uppercase tracking-[0.2em] mb-10 font-mono">Our Commitments</div>
                        <ul className="space-y-6">
                        {c.disclosure.commitments.map((item, i) => (
                            <li key={i} className="flex items-start gap-4">
                            <Shield size={18} className="text-[var(--color-primary)] mt-1 shrink-0" />
                            <span className="text-zinc-500 text-base font-medium">{item}</span>
                            </li>
                        ))}
                        </ul>
                    </div>
                    <div>
                        <div className="text-[10px] font-bold text-black/20 uppercase tracking-[0.2em] mb-10 font-mono">Out of Scope</div>
                        <ul className="space-y-6">
                        {c.disclosure.outOfScope.map((item, i) => (
                            <li key={i} className="flex items-start gap-4">
                            <AlertTriangle size={18} className="text-black/10 mt-1 shrink-0" />
                            <span className="text-zinc-400 text-sm font-medium italic">{item}</span>
                            </li>
                        ))}
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row items-center gap-8">
                    <span className="text-black/40 text-[10px] font-bold tracking-[0.3em] font-mono uppercase">Report vulnerabilities to:</span>
                    <a href={`mailto:${c.disclosure.email}`} className="text-black text-2xl font-bold hover:text-zinc-600 transition-colors underline underline-offset-8 decoration-black/20 hover:decoration-black tracking-tight">{c.disclosure.email}</a>
                </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Compliance Link */}
      <section className="py-48">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div 
            className="p-20 rounded-[3.5rem] bg-black text-white flex flex-col md:flex-row items-center gap-16 text-center md:text-left shadow-[0_80px_150px_-30px_rgba(0,0,0,0.4)]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex-1">
              <h3 className="text-4xl font-bold text-white mb-6 tracking-tight leading-[0.9]">{c.complianceLink.heading}</h3>
              <p className="text-white/50 text-xl leading-relaxed font-medium">{c.complianceLink.body}</p>
            </div>
            <Link to={c.complianceLink.linkRoute} className="bg-white text-black px-12 py-6 rounded-2xl font-bold text-xs tracking-[0.2em] uppercase hover:bg-zinc-200 transition-all whitespace-nowrap shadow-2xl flex items-center gap-4">
              {c.complianceLink.linkLabel} <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
