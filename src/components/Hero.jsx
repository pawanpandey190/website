import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { hero } from '../lib/content'

const nodePositions = [
  { x: '12%', y: '28%', label: 'Ingest', color: '#6D28D9' },
  { x: '32%', y: '18%', label: 'Embed', color: '#0891B2' },
  { x: '55%', y: '25%', label: 'Reason', color: '#F59E0B' },
  { x: '75%', y: '15%', label: 'Decide', color: '#059669' },
  { x: '88%', y: '30%', label: 'Act', color: '#22D3EE' },
  { x: '22%', y: '55%', label: 'RAG', color: '#8B5CF6' },
  { x: '48%', y: '60%', label: 'Agents', color: '#0891B2' },
  { x: '68%', y: '52%', label: 'Workflow', color: '#F59E0B' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16">
      {/* Dot grid background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'radial-gradient(var(--dot-grid) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Purple glow */}
      <div
        className="absolute z-0"
        style={{
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(109,40,217,0.18) 0%, rgba(109,40,217,0.04) 50%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -55%)',
        }}
      />

      {/* Concentric rings */}
      {[700, 500, 320].map((size, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: size,
            height: size,
            border: `1px solid ${i === 2 ? 'var(--color-border)' : 'var(--color-border-sub)'}`,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -60%)',
          }}
        />
      ))}

      {/* Gold accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1 z-10"
        style={{ background: 'linear-gradient(90deg, #6D28D9, #F59E0B, #0891B2)' }}
      />

      {/* Floating nodes visualization */}
      <div className="absolute inset-0 z-0 hidden lg:block">
        {nodePositions.map((node, i) => (
          <motion.div
            key={i}
            className="absolute flex items-center gap-1.5"
            style={{ left: node.x, top: node.y }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ delay: 0.8 + i * 0.12, duration: 0.6 }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: node.color, boxShadow: `0 0 8px ${node.color}` }}
            />
            <span className="text-xs font-semibold" style={{ color: node.color }}>
              {node.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Eyebrow badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8"
            style={{
              background: 'var(--glass-bg)',
              backdropFilter: 'var(--glass-blur)',
              WebkitBackdropFilter: 'var(--glass-blur)',
              border: '1px solid rgba(245,158,11,0.30)',
              boxShadow: '0 0 16px rgba(245,158,11,0.12)',
            }}
          >
            <Zap size={12} className="text-gold" />
            <span className="text-xs font-bold text-gold tracking-widest uppercase">
              {hero.eyebrow}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6">
            {hero.headline.split('\n').map((line, i) => (
              <span key={i} className={`block ${i === 1 ? 'gradient-text-gold' : ''}`}>
                {line}
              </span>
            ))}
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-g400 max-w-2xl mx-auto leading-relaxed mb-10">
            {hero.subtext}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="#cta" className="btn-primary-glow flex items-center justify-center gap-2">
              {hero.cta_primary}
              <ArrowRight size={16} />
            </a>
            <a href="#platform" className="btn-ghost flex items-center justify-center gap-2">
              {hero.cta_secondary}
            </a>
          </div>

          {/* Stats */}
          <div
            className="inline-grid grid-cols-2 sm:grid-cols-4 rounded-xl overflow-hidden"
            style={{
              background: 'var(--glass-bg)',
              backdropFilter: 'var(--glass-blur)',
              WebkitBackdropFilter: 'var(--glass-blur)',
              border: '1px solid var(--glass-border)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            {hero.stats.map((stat, i) => (
              <div
                key={i}
                className="px-8 py-4 text-center border-r border-white/8 last:border-r-0"
              >
                <div className="text-2xl font-black text-gold">{stat.number}</div>
                <div className="text-xs text-g400 font-medium mt-1 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Gradient fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent z-10" />
    </section>
  )
}
