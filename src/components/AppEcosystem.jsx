import { motion } from 'framer-motion'
import { appEcosystem } from '../lib/content'

export default function AppEcosystem() {
  // Duplicate the apps for the infinite marquee effect
  const marqueeApps = [...appEcosystem.apps, ...appEcosystem.apps]

  return (
    <section className="py-24 bg-zinc-50 overflow-hidden border-y border-black/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-20">
        <div className="text-center mb-16">
          <span className="text-[11px] font-bold text-[var(--color-primary)] tracking-[0.2em] uppercase mb-4 block">
            {appEcosystem.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-black leading-tight mb-6">
            {appEcosystem.heading}
          </h2>
          <p className="text-[15px] text-black/60 max-w-2xl mx-auto font-medium leading-relaxed">
            {appEcosystem.subtext}
          </p>
        </div>

        {/* Infinite Marquee */}
        <div className="relative mt-20">
          {/* Faders */}
          <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-zinc-50 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-zinc-50 to-transparent z-10" />

          <motion.div 
            className="flex gap-12 md:gap-24 items-center whitespace-nowrap"
            animate={{ x: [0, -2000] }}
            transition={{ 
              duration: 40, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {marqueeApps.map((app, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl border border-black/5 shadow-sm flex items-center justify-center p-4 group-hover:shadow-xl group-hover:border-[var(--color-primary)]/20 transition-all duration-500">
                  <img 
                    src={app.logo} 
                    alt={app.name} 
                    className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <span className="text-sm font-bold text-black/20 group-hover:text-black transition-colors uppercase tracking-[0.2em] font-mono">
                  {app.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
        
        {/* Secondary Marquee (Reverse) */}
        <div className="relative mt-12 opacity-50">
          <motion.div 
            className="flex gap-12 md:gap-24 items-center whitespace-nowrap"
            animate={{ x: [-2000, 0] }}
            transition={{ 
              duration: 50, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {[...appEcosystem.apps].reverse().concat([...appEcosystem.apps].reverse()).map((app, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-4 grayscale"
              >
                <div className="w-12 h-12 bg-white rounded-xl border border-black/5 shadow-sm flex items-center justify-center p-3 opacity-50">
                  <img 
                    src={app.logo} 
                    alt={app.name} 
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-[10px] font-bold text-black/10 uppercase tracking-[0.2em] font-mono">
                  {app.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
