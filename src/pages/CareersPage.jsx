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
    <div className="bg-white min-h-screen text-black pt-20">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden border-b border-black/5">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,0.1) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="section-eyebrow">{c.hero.eyebrow}</span>
            <h1 className="section-heading mb-12">{c.hero.headline}</h1>
            <p className="section-subtext whitespace-pre-line">{c.hero.subtext}</p>
          </motion.div>
        </div>
      </section>

      {/* Why Negentrophi */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-32" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.why.eyebrow}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-black tracking-tight leading-[0.9] max-w-2xl mx-auto">
              {c.why.heading.split('\n').map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.why.items.map((item, i) => (
              <motion.div
                key={i}
                className="bg-white border border-black/5 rounded-[2.5rem] p-12 relative overflow-hidden transition-all hover:border-black/10 group shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className="text-[11px] font-bold mb-12 opacity-30 leading-none text-black font-mono tracking-widest group-hover:text-black transition-colors">
                  {item.num}
                </div>
                <h3 className="text-2xl font-bold text-black mb-4 tracking-tight">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed whitespace-pre-line font-medium">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles (empty state) */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="text-center mb-24" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.roles.eyebrow}</span>
            <h2 className="section-heading mb-8">{c.roles.heading}</h2>
            <p className="section-subtext whitespace-pre-line">{c.roles.body}</p>
          </motion.div>

          {/* Expression of interest form */}
          <motion.div
            className="max-w-4xl mx-auto bg-white border border-black/5 rounded-[3rem] p-16 shadow-[0_40px_100px_rgba(0,0,0,0.05)]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-10 mb-16">
              <div className="w-20 h-20 rounded-[1.5rem] bg-black text-white flex items-center justify-center shadow-2xl">
                <Briefcase size={32} />
              </div>
              <div>
                <p className="text-3xl font-bold text-black tracking-tight leading-none mb-3">{c.interest.heading}</p>
                <p className="text-lg text-zinc-500 font-medium">{c.interest.subtext}</p>
              </div>
            </div>

            {submitted ? (
              <div className="bg-black text-white rounded-[2.5rem] p-16 text-center shadow-2xl">
                <div className="text-6xl mb-8 font-bold">✓</div>
                <p className="text-2xl font-bold leading-tight tracking-tight">Got it — we'll keep you in mind. Thank you for reaching out.</p>
              </div>
            ) : (
              <div className="space-y-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder={c.interest.namePlaceholder} className="bg-black/[0.02] border border-black/5 rounded-[1.2rem] px-8 py-6 text-black text-base placeholder-black/20 focus:outline-none focus:border-black/20 transition-all font-medium" />
                  <input type="text" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder={c.interest.rolePlaceholder} className="bg-black/[0.02] border border-black/5 rounded-[1.2rem] px-8 py-6 text-black text-base placeholder-black/20 focus:outline-none focus:border-black/20 transition-all font-medium" />
                </div>
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder={c.interest.emailPlaceholder} className="w-full bg-black/[0.02] border border-black/5 rounded-[1.2rem] px-8 py-6 text-black text-base placeholder-black/20 focus:outline-none focus:border-black/20 transition-all font-medium" />
                <textarea rows={6} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder={c.interest.messagePlaceholder} className="w-full bg-black/[0.02] border border-black/5 rounded-[1.2rem] px-8 py-6 text-black text-base placeholder-black/20 focus:outline-none focus:border-black/20 transition-all font-medium resize-none" />
                <button onClick={handleSubmit} className="btn-primary w-full py-6 flex items-center justify-center gap-6 text-[12px] shadow-xl">
                  {c.interest.cta}
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-32 pb-48">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] text-center mb-24 font-mono">How we work</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto">
            {c.values.map((v, i) => (
              <motion.div key={i} className="text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <h3 className="text-2xl font-bold text-black mb-6 tracking-tight leading-none">{v.title}</h3>
                <p className="text-zinc-500 text-lg leading-relaxed font-medium">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
