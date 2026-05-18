import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, ArrowRight, Github, Twitter, Linkedin, Globe, Mail, Phone, Clock, ShieldCheck } from 'lucide-react'
import { contactContent as c } from '../lib/pages-content'

const SocialIcon = ({ icon }) => {
  const icons = { github: Github, twitter: Twitter, linkedin: Linkedin, globe: Globe }
  const Icon = icons[icon]
  return <Icon size={18} />
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (form.name && form.email && form.message) setSubmitted(true)
  }

  return (
    <div className="bg-white min-h-screen text-black selection:bg-[var(--boomi-blue)] selection:text-white">
      
      {/* Hero Section - Premium Dark */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)]">
        {/* Abstract Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[1400px] pointer-events-none opacity-20">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
              style={{ width: i * 300, height: i * 300 }}
            />
          ))}
        </div>
        
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[var(--boomi-blue)] rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500 rounded-full blur-[100px] animate-pulse delay-700" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">
              {c.hero.eyebrow}
            </span>
            <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-12 leading-[0.85]">
              {c.hero.headline}
            </h1>
            <p className="text-xl md:text-2xl text-white/50 font-medium max-w-3xl mx-auto leading-relaxed">
              {c.hero.subtext}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Interaction Section */}
      <section className="py-40 relative -mt-20 z-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Sidebar Information - Left side (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white border border-black/5 rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)]"
              >
                <div className="flex items-center gap-6 mb-12">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--boomi-blue)] text-white flex items-center justify-center shadow-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-1 font-mono">Direct Channel</div>
                    <div className="text-lg font-bold text-black tracking-tight">sales@nxpi.ai</div>
                  </div>
                </div>

                <div className="space-y-10">
                  <div className="flex gap-6">
                    <Clock className="text-[var(--boomi-blue)] shrink-0" size={20} />
                    <div>
                      <h4 className="text-sm font-bold text-black mb-1 tracking-tight">Response Time</h4>
                      <p className="text-xs text-black/50 font-medium leading-relaxed">Our synaptic routing ensures a human response within 4 enterprise hours.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <ShieldCheck className="text-[var(--boomi-blue)] shrink-0" size={20} />
                    <div>
                      <h4 className="text-sm font-bold text-black mb-1 tracking-tight">Data Sovereignty</h4>
                      <p className="text-xs text-black/50 font-medium leading-relaxed">All inquiry data is encrypted and handled within our secure VPC perimeter.</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Office Section */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-zinc-50 border border-black/5 rounded-[2.5rem] p-10"
              >
                <div className="flex items-center gap-6 mb-10">
                  <MapPin className="text-black/20" size={20} />
                  <span className="text-lg font-bold text-black tracking-tight">{c.office.title}</span>
                </div>
                <p className="text-sm text-black/60 font-medium leading-relaxed whitespace-pre-line mb-10">
                  {c.office.address}
                </p>
                <div className="h-48 rounded-2xl overflow-hidden border border-black/5 grayscale contrast-125 opacity-70">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.880937684985!2d77.4081404758006!3d28.513229689487794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce91f76dd889d%3A0xb438d4ada18e5e4a!2sETHEREA%20-%20Managed%20and%20COWORKING%20SPACES!5e0!3m2!1sen!2sin!4v1775556819268!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                  />
                </div>
              </motion.div>
            </div>

            {/* Compact Form - Center/Right (5 cols) */}
            <motion.div
              className="lg:col-span-5 bg-white border border-black/5 rounded-[3rem] p-12 lg:p-16 shadow-[0_40px_100px_rgba(0,0,0,0.06)] relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--boomi-blue)]/5 rounded-full blur-3xl -mr-16 -mt-16" />

              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-black mb-4 tracking-tighter">{c.form.heading}</h2>
                <p className="text-sm text-black/50 mb-12 font-medium">{c.form.subtext}</p>

                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-black text-white rounded-[2rem] p-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-[var(--boomi-blue)] flex items-center justify-center mx-auto mb-8 shadow-2xl">
                      <ShieldCheck size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-4 tracking-tight">Transmission Received</h3>
                    <p className="text-sm text-white/60 font-medium leading-relaxed">Our orchestration layer has routed your request to the relevant team.</p>
                  </motion.div>
                ) : (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] ml-2">Name</label>
                        <input type="text" placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full bg-zinc-50 border border-black/5 rounded-2xl px-6 py-4 text-sm text-black focus:outline-none focus:border-[var(--boomi-blue)] focus:ring-4 focus:ring-[var(--boomi-blue)]/5 transition-all font-medium" />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] ml-2">Company</label>
                        <input type="text" placeholder="Acme Corp" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="w-full bg-zinc-50 border border-black/5 rounded-2xl px-6 py-4 text-sm text-black focus:outline-none focus:border-[var(--boomi-blue)] focus:ring-4 focus:ring-[var(--boomi-blue)]/5 transition-all font-medium" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] ml-2">Work Email</label>
                      <input type="email" placeholder="john@acme.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full bg-zinc-50 border border-black/5 rounded-2xl px-6 py-4 text-sm text-black focus:outline-none focus:border-[var(--boomi-blue)] focus:ring-4 focus:ring-[var(--boomi-blue)]/5 transition-all font-medium" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] ml-2">Message</label>
                      <textarea rows={4} placeholder="How can we help?" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full bg-zinc-50 border border-black/5 rounded-2xl px-6 py-4 text-sm text-black focus:outline-none focus:border-[var(--boomi-blue)] focus:ring-4 focus:ring-[var(--boomi-blue)]/5 transition-all font-medium resize-none" />
                    </div>
                    <button onClick={handleSubmit} className="btn-premium-blue w-full py-5 group">
                      {c.form.cta}
                      <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                    <p className="text-[9px] text-zinc-400 text-center font-bold uppercase tracking-[0.2em] pt-4 font-mono">
                      By submitting, you agree to our privacy policy.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Social & Connect - Right side (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-8">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white border border-black/5 rounded-[2.5rem] p-10"
              >
                <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-10 font-mono">Networks</div>
                <div className="space-y-4">
                  {c.social.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-5 text-zinc-500 hover:text-black transition-all group p-4 rounded-2xl hover:bg-zinc-50 border border-transparent hover:border-black/5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all shadow-sm">
                        <SocialIcon icon={link.icon} />
                      </div>
                      <span className="text-sm font-bold tracking-tight">{link.label}</span>
                    </a>
                  ))}
                </div>
              </motion.div>

              <div className="p-10 rounded-[2.5rem] bg-black text-white overflow-hidden relative group">
                <div className="relative z-10">
                  <h4 className="text-lg font-bold mb-4 tracking-tight">Need Support?</h4>
                  <p className="text-xs text-white/40 leading-relaxed mb-8">Existing customers can access the diagnostic portal 24/7.</p>
                  <button className="text-[10px] font-black uppercase tracking-widest flex items-center gap-3 hover:text-[var(--boomi-blue)] transition-colors">
                    Access Portal <ArrowRight size={14} />
                  </button>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 border border-white/5 rounded-full group-hover:scale-150 transition-transform duration-1000" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Quote / Footer CTA */}
      <section className="py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-4xl font-bold tracking-tighter leading-[1.1] mb-12">
              "NXπ has transformed our response velocity. Their team understands enterprise complexity at a cellular level."
            </h3>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-zinc-200 mb-4" />
              <div className="text-[10px] font-black tracking-widest uppercase">Lead Architect</div>
              <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mt-1 font-mono">Global Financial Group</div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
