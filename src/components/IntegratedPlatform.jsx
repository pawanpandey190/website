import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { integratedPlatform } from '../lib/content'

export default function IntegratedPlatform() {
  const containerRef = useRef(null)
  const { scrollXProgress } = useScroll({
    target: containerRef,
    axis: 'x'
  })

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-20">
        <div className="mb-16">
          <span className="text-[11px] font-bold text-[var(--color-primary)] tracking-[0.2em] uppercase mb-4 block">
            {integratedPlatform.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-black leading-tight mb-6">
            {integratedPlatform.heading}
          </h2>
          <p className="text-[15px] text-black/60 max-w-2xl font-medium leading-relaxed">
            {integratedPlatform.subtext}
          </p>
        </div>

        {/* Horizontal Carousel */}
        <div className="relative group">
          <div 
            ref={containerRef}
            className="flex gap-6 overflow-x-auto pb-12 hide-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {integratedPlatform.tiles.map((tile, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex-shrink-0 w-[85vw] md:w-[800px] h-[500px] md:h-[320px] bg-white border border-black/5 rounded-[2rem] overflow-hidden flex flex-col md:flex-row snap-center hover:shadow-2xl transition-all duration-500 group/tile"
              >
                {/* 40% Text Section */}
                <div className="h-[40%] md:h-auto md:w-[40%] p-8 md:p-10 flex flex-col justify-center border-b md:border-b-0 md:border-r border-black/5">
                  <span className="text-[9px] font-black text-[var(--color-primary)] uppercase tracking-[0.3em] mb-4 bg-[var(--boomi-blue-light)] px-3 py-1.5 rounded-lg inline-block w-fit">
                    {tile.tag}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-black mb-4 leading-tight group-hover/tile:text-[var(--color-primary)] transition-colors line-clamp-2">
                    {tile.title}
                  </h3>
                  <p className="text-[12px] md:text-[13px] text-black/50 font-medium leading-relaxed line-clamp-3">
                    {tile.body}
                  </p>
                </div>

                {/* 60% Image Section */}
                <div className="h-[60%] md:h-auto md:w-[60%] relative overflow-hidden bg-[var(--color-navy)]">
                  <img 
                    src={tile.image} 
                    alt={tile.title} 
                    className="w-full h-full object-cover group-hover/tile:scale-110 transition-all duration-700 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent" />
                  
                  {/* Glass Play Button Placeholder (if video section) */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/tile:opacity-100 transition-opacity duration-500">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-2xl">
                      <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Progress Indicator */}
          <div className="flex gap-2 mt-4">
            {integratedPlatform.tiles.map((_, i) => (
              <div 
                key={i} 
                className="h-1 rounded-full bg-black/5 flex-1 max-w-[40px] relative overflow-hidden"
              >
                <motion.div 
                  className="absolute inset-y-0 left-0 bg-[var(--color-primary)] w-full"
                  initial={{ x: '-100%' }}
                  whileInView={{ x: '0%' }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
