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
    <div className="bg-navy min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute" style={{ width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 65%)', top: '0', left: '50%', transform: 'translateX(-50%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.hero.eyebrow}</span>
            <h1 className="section-heading max-w-xl mx-auto mb-6">{c.hero.headline}</h1>
            <p className="section-subtext max-w-lg mx-auto">{c.hero.subtext}</p>
          </motion.div>
        </div>
      </section>

      {/* Main grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            {/* Contact form — wider */}
            <motion.div
              className="lg:col-span-3 bg-navy2 border border-white/8 rounded-2xl p-8"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-lg font-bold text-white mb-1">{c.form.heading}</h2>
              <p className="text-g500 text-sm mb-7">{c.form.subtext}</p>

              {submitted ? (
                <div className="bg-teal/10 border border-teal/30 rounded-xl px-6 py-6 text-center">
                  <div className="text-2xl mb-3">✓</div>
                  <p className="text-teal font-bold text-sm">Message sent — we'll be in touch within one business day.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-g500 mb-1.5 block">{c.form.fields.name}</label>
                      <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full bg-navy3 border border-white/8 rounded-xl px-4 py-3 text-white text-sm placeholder-g500 focus:outline-none focus:border-gold/40 transition-colors" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-g500 mb-1.5 block">{c.form.fields.company}</label>
                      <input type="text" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="w-full bg-navy3 border border-white/8 rounded-xl px-4 py-3 text-white text-sm placeholder-g500 focus:outline-none focus:border-gold/40 transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-g500 mb-1.5 block">{c.form.fields.email}</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full bg-navy3 border border-white/8 rounded-xl px-4 py-3 text-white text-sm placeholder-g500 focus:outline-none focus:border-gold/40 transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-g500 mb-1.5 block">{c.form.fields.message}</label>
                    <textarea rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full bg-navy3 border border-white/8 rounded-xl px-4 py-3 text-white text-sm placeholder-g500 focus:outline-none focus:border-gold/40 transition-colors resize-none" />
                  </div>
                  <button onClick={handleSubmit} className="btn-primary w-full flex items-center justify-center gap-2">
                    {c.form.cta}
                    <ArrowRight size={14} />
                  </button>
                  <p className="text-xs text-g500 text-center">{c.form.note}</p>
                </div>
              )}
            </motion.div>

            {/* Sidebar */}
            <div className="lg:col-span-2 flex flex-col gap-5">

              {/* Office */}
              <motion.div
                className="bg-navy2 border border-white/8 rounded-2xl p-6"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center">
                    <MapPin size={14} className="text-gold" />
                  </div>
                  <span className="text-sm font-bold text-white">{c.office.title}</span>
                </div>
                {/* Styled map placeholder */}
                <div className="rounded-xl mb-4 overflow-hidden border border-white/10 h-[200px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.880937684985!2d77.4081404758006!3d28.513229689487794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce91f76dd889d%3A0xb438d4ada18e5e4a!2sETHEREA%20-%20Managed%20and%20COWORKING%20SPACES!5e0!3m2!1sen!2sin!4v1775556819268!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(0.5) contrast(1.1) brightness(1.0)' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <address className="not-italic text-g400 text-sm leading-relaxed whitespace-pre-line">
                  {c.office.address}
                </address>
              </motion.div>

              {/* Social links */}
              <motion.div
                className="bg-navy2 border border-white/8 rounded-2xl p-6"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <p className="text-sm font-bold text-white mb-4">{c.social.heading}</p>
                <div className="space-y-2.5">
                  {c.social.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-g400 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-navy3 border border-white/8 flex items-center justify-center group-hover:border-white/20 transition-colors">
                        <SocialIcon icon={link.icon} />
                      </div>
                      <span className="text-sm font-medium">{link.label}</span>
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
