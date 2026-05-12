import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, ArrowRight, Github, Twitter, Linkedin, Globe } from 'lucide-react'
import { contactContent as c } from '../lib/pages-content'

const SocialIcon = ({ icon }) => {
  const icons = { github: Github, twitter: Twitter, linkedin: Linkedin, globe: Globe }
  const Icon = icons[icon]
  return <Icon size={16} />
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (form.name && form.email && form.message) setSubmitted(true)
  }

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
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.2em] uppercase mb-6 block">{c.hero.eyebrow}</span>
            <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tighter mb-12 leading-[0.9]">{c.hero.headline}</h1>
            <p className="text-lg text-white/60 font-medium max-w-2xl mx-auto leading-relaxed">{c.hero.subtext}</p>
          </motion.div>
        </div>
      </section>

      {/* Main grid */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 max-w-7xl mx-auto">

            {/* Contact form — wider */}
            <motion.div
              className="lg:col-span-7 bg-white border border-black/5 rounded-[3rem] p-16 shadow-[0_40px_100px_rgba(0,0,0,0.05)]"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-black mb-6 tracking-tight leading-[0.9]">{c.form.heading}</h2>
              <p className="text-zinc-500 text-lg mb-16 font-medium">{c.form.subtext}</p>

              {submitted ? (
                <div className="bg-black text-white rounded-[2.5rem] p-16 text-center shadow-2xl">
                  <div className="text-6xl mb-8 font-bold">✓</div>
                  <p className="text-2xl font-bold leading-tight tracking-tight">Message sent. We'll be in touch within one business day.</p>
                </div>
              ) : (
                <div className="space-y-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    <div>
                      <label className="text-[11px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 block font-mono">{c.form.fields.name}</label>
                      <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full bg-black/[0.02] border border-black/5 rounded-[1.2rem] px-8 py-6 text-black text-base focus:outline-none focus:border-black/20 transition-all font-medium" />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 block font-mono">{c.form.fields.company}</label>
                      <input type="text" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="w-full bg-black/[0.02] border border-black/5 rounded-[1.2rem] px-8 py-6 text-black text-base focus:outline-none focus:border-black/20 transition-all font-medium" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 block font-mono">{c.form.fields.email}</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full bg-black/[0.02] border border-black/5 rounded-[1.2rem] px-8 py-6 text-black text-base focus:outline-none focus:border-black/20 transition-all font-medium" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 block font-mono">{c.form.fields.message}</label>
                    <textarea rows={6} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full bg-black/[0.02] border border-black/5 rounded-[1.2rem] px-8 py-6 text-black text-base focus:outline-none focus:border-black/20 transition-all font-medium resize-none" />
                  </div>
                  <button onClick={handleSubmit} className="btn-primary w-full py-6 flex items-center justify-center gap-6 text-[12px] shadow-xl">
                    {c.form.cta}
                    <ArrowRight size={20} />
                  </button>
                  <p className="text-[10px] text-zinc-400 text-center font-bold uppercase tracking-[0.3em] pt-6 font-mono">{c.form.note}</p>
                </div>
              )}
            </motion.div>

            {/* Sidebar */}
            <div className="lg:col-span-5 flex flex-col gap-10">

              {/* Office */}
              <motion.div
                className="bg-white border border-black/5 rounded-[3rem] p-12 shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-8 mb-12">
                  <div className="w-16 h-16 rounded-[1.2rem] bg-black text-white flex items-center justify-center shadow-lg">
                    <MapPin size={28} />
                  </div>
                  <span className="text-3xl font-bold text-black tracking-tight leading-none">{c.office.title}</span>
                </div>
                {/* Styled map placeholder */}
                <div className="rounded-[2.5rem] mb-12 overflow-hidden border border-black/5 h-[320px] shadow-inner">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.880937684985!2d77.4081404758006!3d28.513229689487794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce91f76dd889d%3A0xb438d4ada18e5e4a!2sETHEREA%20-%20Managed%20and%20COWORKING%20SPACES!5e0!3m2!1sen!2sin!4v1775556819268!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(1) contrast(1.1) brightness(1.1)' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <address className="not-italic text-zinc-500 text-xl leading-relaxed font-medium whitespace-pre-line">
                  {c.office.address}
                </address>
              </motion.div>

              {/* Social links */}
              <motion.div
                className="bg-white border border-black/5 rounded-[3rem] p-12 shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <p className="text-[11px] font-bold text-black/30 uppercase tracking-[0.3em] mb-12 font-mono">{c.social.heading}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {c.social.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-6 text-zinc-500 hover:text-black transition-all group p-5 rounded-[1.5rem] hover:bg-black/[0.02] border border-transparent hover:border-black/5"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all shadow-sm">
                        <SocialIcon icon={link.icon} />
                      </div>
                      <span className="text-lg font-bold tracking-tight">{link.label}</span>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
