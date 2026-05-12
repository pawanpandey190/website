import { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, ArrowRight, Tag } from 'lucide-react'
import { blogContent as c } from '../lib/pages-content'

export default function BlogPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="bg-white min-h-screen text-black">

      {/* Hero */}
      <section className="relative pt-48 pb-32 overflow-hidden border-b border-black/5">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,0.1) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="section-eyebrow">{c.hero.eyebrow}</span>
            <h1 className="section-heading mb-12">
              {c.hero.headline}
            </h1>
            <p className="section-subtext">
              {c.hero.subtext}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Topic tags */}
      <section className="py-24 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-12 text-center font-mono">Featured Topics</div>
          <div className="flex flex-wrap gap-6 justify-center">
            {c.tags.map((tag, i) => (
              <motion.span
                key={i}
                className="text-[11px] font-bold text-black/50 bg-white border border-black/5 rounded-full px-10 py-4 hover:text-black hover:border-black/20 transition-all cursor-default tracking-widest uppercase font-mono shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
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
      <section className="py-32 border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {c.posts.map((post, i) => (
              <motion.article
                key={i}
                className="p-12 rounded-[2.5rem] bg-white border border-black/5 flex flex-col gap-10 hover:border-black/10 transition-all group cursor-pointer shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                {/* Tag + read time */}
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-3 text-[10px] font-bold text-black/40 uppercase tracking-[0.2em] font-mono">
                    <Tag size={16} />
                    {post.tag}
                  </span>
                  <span className="flex items-center gap-2 text-[10px] font-bold text-black/20 uppercase tracking-[0.1em] font-mono">
                    <Clock size={16} />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-3xl font-bold text-black leading-tight tracking-tight group-hover:text-black transition-colors decoration-black/10 group-hover:underline underline-offset-8">
                  {post.title}
                </h2>

                {/* Teaser */}
                <p className="text-zinc-500 text-lg leading-relaxed font-medium flex-1">
                  {post.teaser}
                </p>

                {/* Read more */}
                <div className="flex items-center gap-4 text-[10px] font-bold text-black/40 tracking-[0.3em] uppercase pt-10 border-t border-black/5 font-mono">
                  <span className="group-hover:text-black transition-colors">Coming soon</span>
                  <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section className="py-40 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            className="p-20 rounded-[3rem] border border-white/10 relative overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-8 tracking-tight leading-[0.9]">{c.subscribe.heading}</h2>
            <p className="text-white/50 text-xl mb-16 leading-relaxed font-medium max-w-2xl mx-auto">{c.subscribe.subtext}</p>
            
            {submitted ? (
              <div className="bg-white text-black font-bold rounded-[1.5rem] px-12 py-6 text-lg animate-in fade-in slide-in-from-bottom-4 shadow-2xl">
                You're on the list. We'll reach out when we publish.
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-6 max-w-2xl mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={c.subscribe.placeholder}
                  className="flex-1 bg-white/5 border border-white/10 rounded-[1.5rem] px-10 py-6 text-white text-lg placeholder-white/20 focus:outline-none focus:border-white/40 transition-all font-medium"
                />
                <button
                  onClick={() => email && setSubmitted(true)}
                  className="bg-white text-black px-12 py-6 rounded-[1.5rem] font-bold text-xs tracking-[0.2em] uppercase hover:bg-zinc-200 transition-all active:scale-95 shadow-xl"
                >
                  {c.subscribe.cta}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

    </div>
  )
}
