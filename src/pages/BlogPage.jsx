import { useState } from 'react'
import { motion } from 'framer-motion'
import { Rss, Clock, ArrowRight, Tag } from 'lucide-react'
import { blogContent as c } from '../lib/pages-content'

export default function BlogPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="bg-navy min-h-screen">

      {/* Hero */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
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
      <section className="py-8 md:py-12 bg-navy2">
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

      {/* Posts grid */}
      <section className="py-14 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {c.posts.map((post, i) => (
              <motion.article
                key={i}
                className="bg-navy2 border border-white/8 rounded-xl p-6 flex flex-col gap-4 hover:border-white/20 transition-colors group cursor-pointer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                {/* Top accent bar */}
                <div className="h-0.5 w-12 rounded-full" style={{ background: post.color }} />

                {/* Tag + read time */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border"
                    style={{ color: post.color, borderColor: post.color + '40', background: post.color + '12' }}
                  >
                    <Tag size={10} />
                    {post.tag}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-g500">
                    <Clock size={11} />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-white font-bold text-base leading-snug group-hover:text-white/90 transition-colors flex-1">
                  {post.title}
                </h2>

                {/* Teaser */}
                <p className="text-g400 text-sm leading-relaxed">{post.teaser}</p>

                {/* Read more */}
                <div className="flex items-center gap-1.5 text-xs font-semibold mt-auto pt-2 border-t border-white/6" style={{ color: post.color }}>
                  <span>Coming soon</span>
                  <ArrowRight size={12} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section className="py-12 md:py-20 bg-navy2">
        <div className="max-w-xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-base font-bold text-white mb-1">{c.subscribe.heading}</p>
            <p className="text-sm text-g500 mb-6">{c.subscribe.subtext}</p>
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
          </motion.div>
        </div>
      </section>

    </div>
  )
}
