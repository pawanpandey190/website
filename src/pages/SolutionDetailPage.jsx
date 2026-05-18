import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { solutionsData, personaMatrix, verticals } from '../lib/solutions-data'
import CTA from '../components/CTA'

export default function SolutionDetailPage() {
  const { slug } = useParams()
  const trackId = slug || 'insight'
  const data = solutionsData?.[trackId] || solutionsData?.insight || { title: 'Solutions', outcomes: [] }
  
  const [activePersona, setActivePersona] = useState(0)

  const getIcon = (iconNameOrComponent) => {
    return iconNameOrComponent || Icons.Zap
  }

  // Fallback structures for safety
  const safePersonaMatrix = personaMatrix || []
  const currentPersona = safePersonaMatrix[activePersona] || safePersonaMatrix[0] || {}
  const currentContent = currentPersona[trackId] || { 
    heading: "Insight Gap", 
    subtext: "Standardizing context across the enterprise.", 
    problem: { title: "Legacy Barrier", bullets: ["Manual processes", "Data silos"] }, 
    solution: { title: "NXπ Resolution", bullets: ["Autonomous execution", "Unified intelligence"] },
    comparison: []
  }

  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-[var(--boomi-blue)]/30 overflow-x-hidden">
      
      {/* 1. THEME-MATCHED HERO (Navy Background) */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)]">
        {/* Concentric Circle Pattern (Boomi-style) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] pointer-events-none opacity-20 z-0">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
              style={{ width: i * 250, height: i * 250 }}
            />
          ))}
        </div>

        {/* Boomi-style subtle gradient glow */}
        <div className="absolute inset-0 z-0 overflow-hidden flex justify-center items-center pointer-events-none">
          <div className="w-[1200px] h-[800px] bg-[var(--boomi-blue)]/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-3 rounded-full px-5 py-2 mb-8 bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
              <Icons.Box size={14} className="text-[var(--color-primary)]" />
              <span className="text-[11px] font-bold text-white/80 tracking-wider uppercase">
                {data.eyebrow || 'REASON ACROSS CONTEXT'}
              </span>
              <Icons.ArrowRight size={14} className="text-white/40 group-hover:translate-x-1 transition-transform" />
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8 max-w-4xl mx-auto tracking-tight">
              {data.title} <br /> 
              <span className="text-white/40">{data.valueStatement}</span>
            </h1>

            {/* Subtext */}
            <div className="max-w-2xl mx-auto mb-10">
              <p className="text-base md:text-xl text-white/60 leading-relaxed font-medium">
                {data.description}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <button className="btn-primary w-full sm:w-auto text-center flex items-center gap-2 justify-center">
                Request Analysis <Icons.ArrowRight size={16} />
              </button>
              <Link to="/platform" className="px-8 py-3.5 rounded-full border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition-all w-full sm:w-auto text-center">
                Explore Platform
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. OUTCOME TRACK (White Section) */}
      <section className="py-16 bg-white border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {data.outcomes && data.outcomes.map((outcome, idx) => {
               const Icon = getIcon(outcome.icon)
               return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-zinc-50 text-[var(--boomi-blue)] flex items-center justify-center mb-4 shadow-sm group-hover:bg-[var(--boomi-blue)] group-hover:text-white transition-all duration-500">
                    <Icon size={20} />
                  </div>
                  <div className="text-3xl lg:text-4xl font-black text-black tracking-tight mb-2 leading-none">{outcome.value}</div>
                  <div className="text-xs font-bold text-black/40 uppercase tracking-widest mb-2 font-mono">{outcome.title}</div>
                  <p className="text-xs text-zinc-500 font-medium leading-relaxed max-w-[280px]">{outcome.desc}</p>
                </motion.div>
               )
            })}
          </div>
        </div>
      </section>

      {/* 3. SYNAPTIC MATRIX (Persona Focus) */}
      <section className="py-20 bg-zinc-50 relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 md:px-20">
          
          <div className="text-center mb-16">
             <span className="text-[10px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-4 block font-mono">CROSS-FUNCTIONAL INTELLIGENCE</span>
             <h2 className="text-3xl md:text-4xl font-bold text-black tracking-tight leading-none mb-6">
                The Synaptic <span className="text-zinc-300">Hub.</span>
             </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Persona Sidebar */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              {safePersonaMatrix.map((persona, idx) => (
                <button
                  key={persona.role}
                  onClick={() => setActivePersona(idx)}
                  className={`w-full text-left p-6 rounded-[2rem] border transition-all duration-700 relative overflow-hidden group
                    ${activePersona === idx 
                      ? 'bg-[var(--color-navy)] border-transparent shadow-2xl translate-x-4' 
                      : 'bg-white border-black/5 hover:border-black/10 shadow-sm'}`}
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <div className={`text-[11px] font-black uppercase tracking-[0.3em] mb-2 font-mono transition-colors ${activePersona === idx ? 'text-[var(--boomi-blue)]' : 'text-zinc-400'}`}>
                        {persona.role}
                      </div>
                      <h4 className={`text-base font-bold transition-colors ${activePersona === idx ? 'text-white' : 'text-black'}`}>
                        {persona.name}
                      </h4>
                    </div>
                    {activePersona === idx && <Icons.ArrowRight size={16} className="text-[var(--boomi-blue)]" />}
                  </div>
                </button>
              ))}
            </div>

            {/* Content Logic Display */}
            <div className="lg:col-span-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activePersona}-${trackId}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6, ease: "circOut" }}
                  className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-[0_40px_80px_rgba(0,0,0,0.06)] border border-black/5 relative overflow-hidden flex flex-col"
                >
                  
                  {/* Top Heading Section */}
                  <div className="mb-10 text-center max-w-4xl mx-auto">
                    <h3 className="text-2xl lg:text-3xl font-bold text-black tracking-tight mb-4">
                      {currentContent.heading}
                    </h3>
                    <p className="text-base text-zinc-500 font-medium leading-relaxed">
                      {currentContent.subtext}
                    </p>
                  </div>

                  {/* Left vs Right Comparison Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-12">
                    
                    {/* LEFT: The Current Reality (Problem) */}
                    <div className="p-8 rounded-[2rem] bg-zinc-50 border border-black/5 group hover:bg-zinc-100 transition-all duration-700 h-full flex flex-col relative overflow-hidden">
                       <div className="flex items-center gap-3 mb-6 relative z-10">
                          <Icons.AlertCircle size={16} className="text-zinc-400" />
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">CURRENT REALITY</span>
                       </div>
                       
                       {/* Visual Diagram: Fragmented System */}
                       <div className="mb-6 relative h-32 w-full flex items-center justify-center bg-white/50 rounded-2xl border border-red-500/10 overflow-hidden">
                         {/* Disconnected Nodes */}
                         <div className="absolute top-1/4 left-1/4 w-10 h-10 bg-white shadow-lg rounded-xl border border-zinc-200 flex items-center justify-center animate-[bounce_3s_infinite_ease-in-out]">
                            <Icons.Database size={20} className="text-zinc-400" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse" />
                         </div>
                         <div className="absolute bottom-1/4 right-1/4 w-10 h-10 bg-white shadow-lg rounded-xl border border-zinc-200 flex items-center justify-center animate-[bounce_4s_infinite_ease-in-out]">
                            <Icons.Briefcase size={16} className="text-zinc-400" />
                            <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse" />
                         </div>
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-zinc-100 shadow-inner rounded-full border border-zinc-200 flex items-center justify-center">
                            <Icons.X size={18} className="text-red-400/50" />
                         </div>
                         {/* Broken Lines */}
                         <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                            <line x1="30%" y1="35%" x2="45%" y2="45%" stroke="red" strokeWidth="2" strokeDasharray="4 4" className="animate-[dash_1s_linear_infinite]" />
                            <line x1="70%" y1="65%" x2="55%" y2="55%" stroke="red" strokeWidth="2" strokeDasharray="4 4" className="animate-[dash_1s_linear_infinite]" />
                         </svg>
                       </div>

                       <h4 className="text-lg lg:text-xl font-bold text-black/40 leading-tight mb-6 relative z-10">
                          {currentContent.problem.title}
                       </h4>
                       <ul className="space-y-3 flex-grow relative z-10">
                         {currentContent.problem.bullets.map((bullet, i) => (
                           <li key={i} className="flex items-start gap-3">
                             <Icons.X size={14} className="text-red-400 mt-0.5 flex-shrink-0" />
                             <span className="text-sm text-zinc-500 font-medium">{bullet}</span>
                           </li>
                         ))}
                       </ul>
                    </div>

                    {/* RIGHT: The NXπ View (Solution) */}
                    <div className="p-8 rounded-[2rem] bg-[var(--color-navy)] text-white shadow-2xl relative overflow-hidden group h-full flex flex-col">
                       <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--boomi-blue)]/20 rounded-full blur-[80px]" />
                       
                       <div className="relative z-10 flex flex-col h-full">
                          <div className="flex items-center gap-3 mb-6 text-[var(--boomi-blue)]">
                             <Icons.Zap size={16} />
                             <span className="text-[10px] font-bold uppercase tracking-widest font-mono">NXπ VIEW</span>
                          </div>

                          {/* Visual Diagram: Unified Layer */}
                          <div className="mb-6 relative h-32 w-full flex items-center justify-center bg-black/20 rounded-2xl border border-[var(--boomi-blue)]/20 overflow-hidden">
                             {/* Connected Nodes */}
                             <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-[var(--color-navy)] shadow-lg rounded-xl border border-[var(--boomi-blue)]/50 flex items-center justify-center z-10">
                                <Icons.Database size={12} className="text-[var(--boomi-blue)]" />
                             </div>
                             <div className="absolute bottom-1/4 left-1/4 w-8 h-8 bg-[var(--color-navy)] shadow-lg rounded-xl border border-[var(--boomi-blue)]/50 flex items-center justify-center z-10">
                                <Icons.Globe size={12} className="text-[var(--boomi-blue)]" />
                             </div>
                             <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-8 h-8 bg-[var(--color-navy)] shadow-lg rounded-xl border border-[var(--boomi-blue)]/50 flex items-center justify-center z-10">
                                <Icons.Briefcase size={12} className="text-[var(--boomi-blue)]" />
                             </div>
                             
                             {/* Central Core */}
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[var(--boomi-blue)] shadow-[0_0_30px_rgba(75,79,226,0.6)] rounded-full flex items-center justify-center z-20">
                                <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-50" />
                                <span className="font-black text-white text-base tracking-tight">NXπ</span>
                             </div>

                             {/* Flowing Lines */}
                             <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                                {/* Defs for animated gradient */}
                                <defs>
                                  <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="transparent" />
                                    <stop offset="50%" stopColor="#4B4FE2" />
                                    <stop offset="100%" stopColor="transparent" />
                                  </linearGradient>
                                </defs>
                                {/* Connection paths */}
                                <path d="M 30% 30% L 50% 50%" stroke="rgba(75,79,226,0.3)" strokeWidth="2" />
                                <path d="M 30% 70% L 50% 50%" stroke="rgba(75,79,226,0.3)" strokeWidth="2" />
                                <path d="M 70% 50% L 50% 50%" stroke="rgba(75,79,226,0.3)" strokeWidth="2" />
                                
                                {/* Animated Particles */}
                                <circle cx="30%" cy="30%" r="2" fill="white">
                                  <animate attributeName="cx" values="30%;50%" dur="2s" repeatCount="indefinite" />
                                  <animate attributeName="cy" values="30%;50%" dur="2s" repeatCount="indefinite" />
                                  <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
                                </circle>
                                <circle cx="30%" cy="70%" r="2" fill="white">
                                  <animate attributeName="cx" values="30%;50%" dur="2s" begin="0.5s" repeatCount="indefinite" />
                                  <animate attributeName="cy" values="70%;50%" dur="2s" begin="0.5s" repeatCount="indefinite" />
                                  <animate attributeName="opacity" values="0;1;0" dur="2s" begin="0.5s" repeatCount="indefinite" />
                                </circle>
                                <circle cx="70%" cy="50%" r="2" fill="white">
                                  <animate attributeName="cx" values="70%;50%" dur="2s" begin="1s" repeatCount="indefinite" />
                                  <animate attributeName="cy" values="50%;50%" dur="2s" begin="1s" repeatCount="indefinite" />
                                  <animate attributeName="opacity" values="0;1;0" dur="2s" begin="1s" repeatCount="indefinite" />
                                </circle>
                             </svg>
                          </div>

                          <h4 className="text-lg lg:text-xl font-bold text-white leading-tight mb-6">
                             {currentContent.solution.title}
                          </h4>
                          <ul className="space-y-3 flex-grow">
                             {currentContent.solution.bullets.map((bullet, i) => (
                               <li key={i} className="flex items-start gap-3">
                                 <Icons.Check size={14} className="text-[var(--boomi-blue)] mt-0.5 flex-shrink-0" />
                                 <span className="text-sm text-white/80 font-medium">{bullet}</span>
                               </li>
                             ))}
                          </ul>
                       </div>
                    </div>
                  </div>

                  {/* BEFORE VS AFTER STRIP */}
                  <div className="bg-zinc-50 rounded-3xl border border-black/5 p-6 lg:p-8">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.3em] mb-6 block font-mono text-center">PERFORMANCE COMPARISON</span>
                    
                    <div className="flex flex-col gap-3">
                      {currentContent.comparison.map((item, i) => (
                        <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center bg-white p-4 rounded-xl border border-black/5 shadow-sm">
                          <div className="flex items-center gap-4">
                            <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest font-mono">TRADITIONAL</span>
                            <span className="text-zinc-500 font-medium text-xs lg:text-sm">{item.before}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-[10px] font-black text-[var(--boomi-blue)] uppercase tracking-widest font-mono">NXπ</span>
                            <span className="text-black font-bold text-xs lg:text-sm">{item.after}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  )
}
