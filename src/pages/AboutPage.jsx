import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Landmark, Zap, Globe, Target, Network, Activity, Terminal, Cpu, Brain } from 'lucide-react'
import { aboutContent as c } from '../lib/pages-content'

export default function AboutPage() {
  const serviceIcons = {
    network: <Network className="text-black" />,
    activity: <Activity className="text-black" />,
    terminal: <Terminal className="text-black" />,
    cpu: <Cpu className="text-black" />,
    brain: <Brain className="text-black" />,
    shield: <Shield className="text-black" />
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
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-20 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.2em] uppercase mb-6 block">{c.hero.eyebrow}</span>
            <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tighter mb-12 leading-[0.9]">
              {c.hero.headline}
            </h1>
            <p className="text-lg text-white/60 font-medium max-w-2xl mx-auto leading-relaxed">
              {c.hero.subtext}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Strategic Framework */}
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="mb-32 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6">{c.framework.eyebrow}</div>
            <h2 className="text-3xl md:text-5xl font-bold text-black tracking-tight leading-[1]">{c.framework.title}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(c.framework.items).map(([key, item], i) => {
              const icons = {
                name: <Landmark size={24} />,
                purpose: <Zap size={24} />,
                vision: <Globe size={24} />,
                mission: <Target size={24} />
              }
              return (
                <motion.div
                  key={key}
                  className="p-10 rounded-[2.5rem] bg-white border border-black/5 hover:border-black/10 transition-all group shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-black/5 border border-black/10 flex items-center justify-center mb-10 group-hover:bg-black group-hover:text-white transition-all">
                    {icons[key]}
                  </div>
                  <h3 className="text-lg font-bold text-black mb-3 tracking-tight">{item.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed font-medium">{item.body}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Founding Principles */}
      <section className="py-32 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="mb-32 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6">{c.principles.eyebrow}</div>
            <h2 className="text-3xl md:text-5xl font-bold text-black tracking-tight leading-[1]">{c.principles.title}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.principles.items.map((p, i) => (
              <motion.div
                key={i}
                className="p-10 rounded-[2.5rem] bg-white border border-black/5 hover:border-black/10 transition-all group shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="text-[11px] font-bold text-black/20 font-mono mb-10 tracking-widest group-hover:text-black/40 transition-colors">
                  {p.num}
                </div>
                <h3 className="text-xl font-bold text-black mb-4 tracking-tight">{p.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="mb-32 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6">{c.services.eyebrow}</div>
            <h2 className="text-3xl md:text-5xl font-bold text-black tracking-tight mb-8 leading-[1]">{c.services.heading}</h2>
            {c.services.subtext && <p className="text-base text-zinc-500 font-medium max-w-2xl mx-auto">{c.services.subtext}</p>}
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {c.services.items.map((svc, i) => (
              <motion.div
                key={i}
                className="p-10 rounded-[2.5rem] bg-white border border-black/5 hover:border-black/10 transition-all group shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-black/5 border border-black/10 flex items-center justify-center mb-10 group-hover:bg-black group-hover:text-white transition-all">
                  {serviceIcons[svc.icon]}
                </div>
                <h3 className="text-lg font-bold text-black mb-3 tracking-tight">{svc.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">{svc.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-32 bg-zinc-50 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div className="mb-24 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4">{c.leadership.founders.eyebrow}</div>
            <h2 className="text-3xl font-bold text-black tracking-tight mb-6">{c.leadership.founders.heading}</h2>
            <p className="text-base text-zinc-500 font-medium max-w-2xl mx-auto">{c.leadership.founders.story}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-40">
            {c.leadership.founders.items.map((f, i) => (
              <motion.div
                key={i}
                className="group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-8 border border-black/5 grayscale hover:grayscale-0 transition-all duration-700 bg-black/[0.02]">
                  <img src={f.image} alt={f.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-2 tracking-tight">{f.name}</h3>
                <p className="text-black/40 text-[10px] font-bold tracking-[0.3em] uppercase font-mono">{f.designation}</p>
              </motion.div>
            ))}
          </div>

          {/* Advisory Board */}
          <motion.div className="mb-20 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4">{c.leadership.advisors.eyebrow}</div>
            <h2 className="text-3xl font-bold text-black tracking-tight">{c.leadership.advisors.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-5xl mx-auto">
            {c.leadership.advisors.items.map((adv, i) => (
              <motion.div
                key={i}
                className="text-center group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 border border-black/5 grayscale group-hover:grayscale-0 transition-all duration-500 bg-black/[0.02]">
                  <img src={adv.image} alt={adv.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100" />
                </div>
                <h4 className="text-black font-bold text-base mb-2">{adv.name}</h4>
                <p className="text-black/40 text-[10px] font-bold tracking-[0.2em] uppercase font-mono">{adv.designation}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Callout */}
      <section className="py-40">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            className="p-24 rounded-[3rem] bg-white border border-black/5 text-center relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.05)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-8 font-mono">{c.product.eyebrow}</div>
              <h2 className="text-3xl md:text-5xl font-bold text-black tracking-tight mb-8 leading-[1]">{c.product.heading}</h2>
              <p className="text-base text-zinc-500 font-medium mb-12 leading-relaxed">{c.product.body}</p>
              <Link to={c.product.ctaHref} className="bg-black text-white px-12 py-6 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-zinc-800 transition-all inline-flex items-center gap-4 shadow-xl">
                {c.product.cta}
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
