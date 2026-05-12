import { motion } from 'framer-motion'
import { innovationPage } from '../lib/content'
import CTA from '../components/CTA'

export default function InnovationPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="pt-40 pb-24 bg-[var(--color-navy)] relative overflow-hidden">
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
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.2em] uppercase mb-6 block">
                {innovationPage.hero.eyebrow}
              </span>
              <h1 className="text-4xl md:text-7xl font-bold text-white leading-[0.9] tracking-tighter mb-8">
                {innovationPage.hero.heading}
              </h1>
              <p className="text-lg text-white/60 font-medium leading-relaxed max-w-xl">
                {innovationPage.hero.subtext}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 bg-black/20"
            >
              <img 
                src={innovationPage.hero.image} 
                alt="Innovation Architecture" 
                className="w-full h-full object-cover grayscale-[0.5] opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy)] to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detail Sections */}
      {innovationPage.sections.map((section, idx) => (
        <section 
          key={idx} 
          className={`py-32 ${idx % 2 === 0 ? 'bg-white' : 'bg-zinc-50'}`}
        >
          <div className="max-w-[1400px] mx-auto px-6 md:px-20">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={idx % 2 !== 0 ? 'lg:order-2' : ''}
              >
                <span className="text-[10px] font-black text-[var(--color-primary)] uppercase tracking-[0.3em] mb-4 bg-[var(--boomi-blue-light)] px-3 py-1.5 rounded-lg inline-block w-fit">
                  {section.tag}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-black mb-8 leading-tight">
                  {section.title}
                </h2>
                <p className="text-lg text-black/50 font-medium leading-relaxed mb-10">
                  {section.body}
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`relative aspect-video rounded-[2.5rem] overflow-hidden border border-black/5 shadow-2xl ${idx % 2 !== 0 ? 'lg:order-1' : ''}`}
              >
                <img 
                  src={section.image} 
                  alt={section.title} 
                  className="w-full h-full object-cover grayscale-[0.2]"
                />
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      <CTA />
    </div>
  )
}
