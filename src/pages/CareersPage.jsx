import { useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, ArrowRight } from 'lucide-react'
import { careersContent as c } from '../lib/pages-content'

export default function CareersPage() {
  const [form, setForm] = useState({ name: '', role: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (form.name && form.email) setSubmitted(true)
  }

  return (
    <div className="bg-navy min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute" style={{ width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(5,150,105,0.12) 0%, transparent 65%)', top: '0', left: '50%', transform: 'translateX(-50%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.hero.eyebrow}</span>
            <h1 className="section-heading max-w-2xl mx-auto mb-6">{c.hero.headline}</h1>
            <p className="section-subtext max-w-xl mx-auto whitespace-pre-line">{c.hero.subtext}</p>
          </motion.div>
        </div>
      </section>

      {/* Why Negentrophi */}
      <section className="py-24 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.why.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-snug max-w-2xl mx-auto mb-4 text-center tracking-tight">
              {c.why.heading.split('\n').map((line, i) => (
                <span key={i} className="block font-extrabold">{line}</span>
              ))}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {c.why.items.map((item, i) => (
              <motion.div
                key={i}
                className="bg-navy3 border border-white/8 rounded-xl p-5 relative overflow-hidden"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                {/* Top colour bar */}
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: item.color }} />
                {/* Number badge */}
                <div className="text-2xl font-black mb-3 opacity-20 leading-none" style={{ color: item.color }}>
                  {item.num}
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                <p className="text-g400 text-xs leading-relaxed whitespace-pre-line">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles (empty state) */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.roles.eyebrow}</span>
            <h2 className="section-heading max-w-2xl mx-auto mb-4">{c.roles.heading}</h2>
            <p className="section-subtext max-w-xl mx-auto whitespace-pre-line">{c.roles.body}</p>
          </motion.div>

          {/* Expression of interest form */}
          <motion.div
            className="max-w-2xl mx-auto bg-navy2 border border-white/8 rounded-2xl p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-teal/10 border border-teal/30 flex items-center justify-center">
                <Briefcase size={16} className="text-teal" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{c.interest.heading}</p>
                <p className="text-xs text-g500">{c.interest.subtext}</p>
              </div>
            </div>

            {submitted ? (
              <div className="bg-teal/10 border border-teal/30 rounded-xl px-6 py-4 text-sm text-teal font-medium text-center">
                Got it — we'll keep you in mind. Thank you for reaching out.
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder={c.interest.namePlaceholder} className="bg-navy3 border border-white/8 rounded-xl px-4 py-3 text-white text-sm placeholder-g500 focus:outline-none focus:border-teal/40 transition-colors" />
                  <input type="text" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder={c.interest.rolePlaceholder} className="bg-navy3 border border-white/8 rounded-xl px-4 py-3 text-white text-sm placeholder-g500 focus:outline-none focus:border-teal/40 transition-colors" />
                </div>
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder={c.interest.emailPlaceholder} className="w-full bg-navy3 border border-white/8 rounded-xl px-4 py-3 text-white text-sm placeholder-g500 focus:outline-none focus:border-teal/40 transition-colors" />
                <textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder={c.interest.messagePlaceholder} className="w-full bg-navy3 border border-white/8 rounded-xl px-4 py-3 text-white text-sm placeholder-g500 focus:outline-none focus:border-teal/40 transition-colors resize-none" />
                <button onClick={handleSubmit} className="w-full bg-teal text-white font-bold py-3 rounded-xl text-sm hover:bg-tealL transition-colors flex items-center justify-center gap-2">
                  {c.interest.cta}
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-20 bg-navy2">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-bold text-g500 uppercase tracking-widest text-center mb-10">How we work</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.values.map((v, i) => (
              <motion.div key={i} className="text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <h3 className="text-sm font-bold text-gold mb-2">{v.title}</h3>
                <p className="text-g400 text-sm leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
