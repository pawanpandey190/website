import { useState } from 'react'
import { motion } from 'framer-motion'
import { Rss, ArrowRight } from 'lucide-react'
import { blogContent as c } from '../lib/pages-content'

export default function BlogPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="bg-navy min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute" style={{ width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(8,145,178,0.12) 0%, transparent 65%)', top: '0', left: '50%', transform: 'translateX(-50%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 border border-cyan/30 rounded-full px-4 py-1.5 mb-6">
              <Rss size={12} className="text-cyan" />
              <span className="text-xs font-bold text-cyan tracking-widest uppercase">{c.hero.eyebrow}</span>
            </div>
            <h1 className="section-heading max-w-2xl mx-auto mb-6">{c.hero.headline}</h1>
            <p className="section-subtext max-w-xl mx-auto">{c.hero.subtext}</p>
          </motion.div>
        </div>
      </section>

      {/* Topic tags */}
      <section className="py-12 bg-navy2">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-bold text-g500 uppercase tracking-widest mb-5 text-center">Topics we cover</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {c.tags.map((tag, i) => (
              <motion.span
                key={i}
                className="text-sm font-medium text-g400 bg-navy3 border border-white/8 rounded-full px-4 py-1.5 hover:text-white hover:border-white/20 transition-colors cursor-default"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Empty state */}
      <section className="py-24">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            className="bg-navy2 border border-white/8 rounded-2xl p-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-14 h-14 rounded-xl bg-navy3 border border-white/8 flex items-center justify-center mx-auto mb-6">
              <Rss size={24} className="text-g500" />
            </div>
            <h2 className="text-xl font-bold text-white mb-3">{c.emptyState.title}</h2>
            <p className="text-g400 text-sm leading-relaxed mb-8">{c.emptyState.body}</p>

            {/* Subscribe form */}
            <div className="border-t border-white/8 pt-8">
              <p className="text-sm font-semibold text-white mb-1">{c.subscribe.heading}</p>
              <p className="text-xs text-g500 mb-5">{c.subscribe.subtext}</p>
              {submitted ? (
                <div className="bg-teal/10 border border-teal/30 rounded-xl px-5 py-3 text-sm text-teal font-medium">
                  You're on the list. We'll reach out when we publish.
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={c.subscribe.placeholder}
                    className="flex-1 bg-navy3 border border-white/12 rounded-xl px-4 py-3 text-white text-sm placeholder-g500 focus:outline-none focus:border-cyan/50 transition-colors"
                  />
                  <button
                    onClick={() => email && setSubmitted(true)}
                    className="bg-cyan text-white font-bold px-5 py-3 rounded-xl text-sm hover:bg-cyanL transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    {c.subscribe.cta}
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
