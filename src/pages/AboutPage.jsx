import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { aboutContent as c } from '../lib/pages-content'

export default function AboutPage() {
  return (
    <div className="bg-navy min-h-screen">

      {/* Hero */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute" style={{ width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(109,40,217,0.15) 0%, transparent 65%)', top: '0', left: '50%', transform: 'translateX(-50%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.hero.eyebrow}</span>
            <h1 className="section-heading max-w-3xl mx-auto mb-6 whitespace-pre-line">{c.hero.headline}</h1>
            <p className="section-subtext max-w-2xl mx-auto whitespace-pre-line">{c.hero.subtext}</p>
          </motion.div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-10 md:py-16 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[c.mission, c.vision, c.values].map((card, i) => {
              const colors = ['#6D28D9', '#0891B2', '#F59E0B']
              return (
                <motion.div
                  key={i}
                  className="bg-navy3 border border-white/8 rounded-xl p-7 relative overflow-hidden"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: colors[i] }} />
                  <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: colors[i] }}>
                    {card.title}
                  </div>
                  <p className="text-g400 text-sm leading-relaxed whitespace-pre-line">{card.body}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-14 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.services.eyebrow}</span>
            <h2 className="section-heading max-w-2xl mx-auto mb-4">{c.services.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {c.services.items.map((svc, i) => (
              <motion.div
                key={i}
                className="bg-navy2 border border-white/8 rounded-xl p-6 hover:border-white/20 transition-colors"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="text-3xl mb-4">{svc.icon}</div>
                <h3 className="text-base font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-g400 text-sm leading-relaxed">{svc.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Pillars */}
      <section className="py-14 md:py-24 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="section-eyebrow">{c.pillars.eyebrow}</span>
            <h2 className="section-heading max-w-2xl mx-auto mb-4">{c.pillars.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {c.pillars.items.map((p, i) => (
              <motion.div
                key={i}
                className="bg-navy3 border border-white/8 rounded-xl p-7"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div className="text-4xl font-black mb-4 opacity-20" style={{ color: p.color }}>{p.num}</div>
                <h3 className="text-base font-bold text-white mb-2">{p.title}</h3>
                <p className="text-g400 text-sm leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product callout */}
      <section className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            className="bg-navy2 border border-purple/30 rounded-2xl p-6 md:p-10 text-center relative overflow-hidden"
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
