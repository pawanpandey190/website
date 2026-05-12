import { motion } from 'framer-motion'
import { useParams } from 'react-router-dom'
import { solutions } from '../lib/content'
import CTA from '../components/CTA'

export default function SolutionDetailPage() {
  const { slug } = useParams()
  const solution = solutions[slug]

  if (!solution) return <div>Solution not found</div>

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
                {solution.eyebrow}
              </span>
              <h1 className="text-4xl md:text-7xl font-bold text-white leading-[0.9] tracking-tighter mb-8">
                {solution.heading}
              </h1>
              <p className="text-lg text-white/60 font-medium leading-relaxed max-w-xl">
                {solution.subtext}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10"
            >
              <img 
                src={solution.image} 
                alt={solution.heading} 
                className="w-full h-full object-cover grayscale-[0.5] opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy)] to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="max-w-3xl">
            <span className="text-[10px] font-black text-[var(--color-primary)] uppercase tracking-[0.3em] mb-4 bg-[var(--boomi-blue-light)] px-3 py-1.5 rounded-lg inline-block w-fit">
              {solution.tag} Deep Dive
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-black mb-10 leading-tight">
              Solving for the autonomous enterprise.
            </h2>
            <p className="text-xl text-black/50 font-medium leading-relaxed mb-12">
              In a world of fragmented data and siloed applications, NXπ acts as the unified reasoning layer. By delegating complex {solution.tag.toLowerCase()} tasks to our synaptic protocol, enterprises eliminate the friction between raw signal and business action.
            </p>
            <div className="h-px w-full bg-black/5" />
          </div>
        </div>
      </section>

      <CTA />
    </div>
  )
}
