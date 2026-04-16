import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Target, Shield, Landmark, Lightbulb, Users, Globe, History, Scale, ZapOff, Network, Activity, Terminal, Cpu, Brain } from 'lucide-react'
import { aboutContent as c } from '../lib/pages-content'

export default function AboutPage() {
  const serviceIcons = {
    network: <Network className="text-gold" />,
    activity: <Activity className="text-gold" />,
    terminal: <Terminal className="text-gold" />,
    cpu: <Cpu className="text-gold" />,
    brain: <Brain className="text-gold" />,
    shield: <Shield className="text-gold" />
  }

  return (
    <div className="bg-navy min-h-screen">

      {/* Hero */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute" style={{ width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(109,40,217,0.15) 0%, transparent 65%)', top: '0', left: '50%', transform: 'translateX(-50%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.hero.eyebrow}</span>
            <h1 className="section-heading max-w-5xl mx-auto mb-6 whitespace-pre-line">{c.hero.headline}</h1>
            <p className="section-subtext max-w-2xl mx-auto whitespace-pre-line">{c.hero.subtext}</p>
          </motion.div>
        </div>
      </section>

      {/* Strategic Framework (Deep Roots) */}
      <section className="py-24 bg-navy2 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-eyebrow">{c.framework.eyebrow}</span>
            <h2 className="section-heading">{c.framework.title}</h2>
          </motion.div>
          <div className={`grid grid-cols-1 ${Object.keys(c.framework.items).length > 1 ? 'md:grid-cols-2' : 'max-w-2xl mx-auto'} gap-8`}>
            {Object.entries(c.framework.items).map(([key, item], i) => {
              const icons = {
                name: <Landmark className="text-gold" />,
                purpose: <Zap className="text-gold" />,
                vision: <Globe className="text-gold" />,
                mission: <Target className="text-gold" />
              }
              return (
                <motion.div
                  key={key}
                  className="bg-navy3 border border-white/5 rounded-2xl p-8 hover:border-white/20 transition-all group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {icons[key]}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-g400 text-sm leading-relaxed">{item.body}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Founding Principles (Our Code) */}
      <section className="py-24 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-eyebrow">{c.principles.eyebrow}</span>
            <h2 className="section-heading">{c.principles.title}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.principles.items.map((p, i) => (
              <motion.div
                key={i}
                className="bg-navy3 border border-white/5 rounded-xl p-6 relative overflow-hidden group"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="text-4xl font-black mb-4 opacity-10 group-hover:opacity-30 transition-opacity" style={{ color: p.color }}>{p.num}</div>
                <h3 className="text-base font-bold text-white mb-3">{p.title}</h3>
                <p className="text-g400 text-xs leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services (What We Do) */}
      <section className="py-24 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.services.eyebrow}</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight max-w-3xl mx-auto mb-4 text-center">
              {c.services.heading.split('\n').map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </h2>
            {c.services.subtext && <p className="text-g400 text-lg max-w-3xl mx-auto whitespace-pre-line leading-relaxed pb-4 pt-2">{c.services.subtext}</p>}
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {c.services.items.map((svc, i) => (
              <motion.div
                key={i}
                className="bg-navy3 border border-white/8 rounded-xl p-6 hover:border-white/20 transition-colors"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {serviceIcons[svc.icon]}
                </div>
                <h3 className="text-base font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-g400 text-sm leading-relaxed whitespace-pre-line">{svc.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 bg-navy relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="mb-20 text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {c.leadership.founders.eyebrow && <span className="section-eyebrow">{c.leadership.founders.eyebrow}</span>}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 bg-gradient-to-r from-white via-gold to-white bg-clip-text text-transparent tracking-tight">
              {c.leadership.founders.heading}
            </h2>
            <p className="text-g400 text-lg max-w-3xl mx-auto leading-relaxed">{c.leadership.founders.story}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
            {c.leadership.founders.items.map((f, i) => (
              <motion.div
                key={i}
                className="group"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-6 border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
                  <img src={f.image} alt={f.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{f.name}</h3>
                <p className="text-gold text-sm font-medium uppercase tracking-wider">{f.designation}</p>
              </motion.div>
            ))}
          </div>

          {/* Advisory Board */}
          <motion.div className="mb-16 text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-eyebrow">{c.leadership.advisors.eyebrow}</span>
            <h2 className="section-heading">{c.leadership.advisors.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {c.leadership.advisors.items.map((adv, i) => (
              <motion.div
                key={i}
                className="text-center group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-2 border-white/5 grayscale group-hover:grayscale-0 group-hover:border-gold/30 transition-all duration-500">
                  <img src={adv.image} alt={adv.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-white font-bold text-sm mb-1">{adv.name}</h4>
                <p className="text-g500 text-[10px] uppercase tracking-widest">{adv.designation}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product callout */}
      <section className="py-24 bg-navy2">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            className="bg-navy3 border border-purple/30 rounded-2xl p-6 md:p-10 text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(109,40,217,0.12) 0%, transparent 60%)' }} />
            <div className="relative z-10">
              <span className="section-eyebrow">{c.product.eyebrow}</span>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-4 leading-tight">{c.product.heading}</h2>
              <p className="text-g400 text-base leading-relaxed mb-8 max-w-2xl mx-auto">{c.product.body}</p>
              <Link to={c.product.ctaHref} className="btn-primary inline-flex items-center gap-2">
                {c.product.cta}
                <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
