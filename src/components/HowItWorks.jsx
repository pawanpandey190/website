import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { solution } from '../lib/content'

// A reusable sub-component to draw the networking hub on the right side
function VisualizerNode({ label, active }) {
  return (
    <div className={`relative flex items-center justify-center p-8 rounded-[1.5rem] border transition-all duration-700
      ${active ? 'bg-black text-white border-black scale-105 shadow-[0_20px_40px_rgba(0,0,0,0.1)]' : 'bg-white border-black/5 opacity-30 shadow-sm'}`}>
      <span className="text-[10px] font-bold uppercase tracking-widest text-center">{label}</span>
    </div>
  )
}

function Card({ step, index, progress }) {
  // Each card occupies a "slot" of progress.
  const targetScale = 1 - ((solution.steps.length - index) * 0.05);
  
  const scale = useTransform(
    progress,
    [index * 0.25, 1],
    [1, targetScale]
  )
  
  return (
    <div className="h-screen w-full flex items-center justify-center sticky top-0 px-6">
      <motion.div 
        style={{ scale }}
        className="w-full max-w-[1200px] bg-white border border-black/5 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col lg:flex-row h-auto lg:h-[700px] transition-all hover:border-black/10"
      >
        {/* Left Content Column */}
        <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-black/5">
          <div className="flex items-center gap-4 mb-12">
            <div className="text-sm font-bold text-black/20 border border-black/10 rounded-lg w-12 h-12 flex items-center justify-center font-mono">
              {step.id}
            </div>
            <div className="text-[10px] font-bold text-black/30 tracking-[0.2em] uppercase">
              {step.label}
            </div>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-black mb-8 leading-[0.8] tracking-tighter">
            {step.title}
          </h3>
          <p className="text-lg text-zinc-500 leading-relaxed font-medium">
            {step.body}
          </p>
        </div>

        {/* Right Visualizer Column */}
        <div className="lg:w-1/2 bg-black/[0.01] p-12 lg:p-24 flex items-center justify-center relative overflow-hidden">
          {/* Subtle dot grid */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          
          {/* Animated Connections */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
             <div className="w-[80%] h-[80%] border border-black/10 rounded-full animate-[spin_20s_linear_infinite]" />
             <div className="absolute w-[60%] h-[60%] border border-black/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          </div>

          {/* Nodes representing the step */}
          <div className="relative z-10 w-full max-w-md aspect-square grid grid-cols-2 gap-10 place-content-center">
            <VisualizerNode label="Data Source" active={index === 0} />
            <VisualizerNode label="Vector DB" active={index === 1} />
            <VisualizerNode label="LLM Reasoning" active={index === 2} />
            <VisualizerNode label="Action Hook" active={index === 3} />
            
            {/* Center Hub */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-black rounded-3xl flex items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.2)] group transition-all duration-500 hover:scale-110">
              <span className="text-white font-black text-3xl tracking-tighter">NXπ</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function HowItWorks() {
  const containerRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  return (
    <section id="how-it-works" className="relative bg-zinc-50 pt-48 pb-40 border-b border-black/5">
      <div className="max-w-[1400px] mx-auto px-6 mb-40">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">{solution.eyebrow}</div>
          <h2 className="text-4xl md:text-5xl lg:text-[7rem] font-bold text-black tracking-tight mb-10 max-w-5xl mx-auto leading-[0.9]">{solution.heading}</h2>
          <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto">{solution.subtext}</p>
        </motion.div>
      </div>

      <div ref={containerRef} className="relative h-[400vh]">
        {solution.steps.map((step, i) => (
          <Card key={step.id} step={step} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
