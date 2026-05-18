import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Database, 
  Search, 
  Cpu, 
  Zap, 
  ArrowRight, 
  Layers, 
  Activity,
  FileText,
  Settings,
  Sparkles,
  ShieldCheck,
  Globe,
  ZapOff
} from 'lucide-react'
import CTA from '../components/CTA'

const flowSteps = [
  {
    id: 1,
    title: "Ingestion",
    icon: Database,
    description: "Multi-source signal acquisition from ERP, CRM, and unstructured silos. We connect the disconnected.",
    status: "Live Stream",
    color: "from-blue-600 to-cyan-500",
    shadow: "shadow-blue-500/20",
    telemetry: { latency: "12ms", throughput: "1.2GB/s", node: "Edge-01" }
  },
  {
    id: 2,
    title: "Normalization",
    icon: Settings,
    description: "Standardizing disparate schemas into a unified synaptic format for cross-silo reasoning.",
    status: "Standardized",
    color: "from-cyan-500 to-teal-500",
    shadow: "shadow-cyan-500/20",
    telemetry: { latency: "8ms", throughput: "980MB/s", node: "Logic-V" }
  },
  {
    id: 3,
    title: "Semantic Chunking",
    icon: Layers,
    description: "Context-aware partitioning that preserves document hierarchy and semantic meaning.",
    status: "Fragmented",
    color: "from-teal-500 to-emerald-500",
    shadow: "shadow-teal-500/20",
    telemetry: { latency: "45ms", throughput: "450MB/s", node: "Context-7" }
  },
  {
    id: 4,
    title: "Vector Embedding",
    icon: Activity,
    description: "High-dimensional mapping using zero-latency private models. Your data never leaves your VPC.",
    status: "Embedded",
    color: "from-emerald-500 to-green-500",
    shadow: "shadow-green-500/20",
    telemetry: { latency: "110ms", throughput: "12k Dim", node: "Vector-X" }
  },
  {
    id: 5,
    title: "Hybrid Retrieval",
    icon: Search,
    description: "Combining vector similarity with keyword precision to eliminate noise and hallucinations.",
    status: "Retrieved",
    color: "from-green-500 to-yellow-500",
    shadow: "shadow-green-500/20",
    telemetry: { latency: "32ms", throughput: "Top-K: 50", node: "Search-09" }
  },
  {
    id: 6,
    title: "Reranking",
    icon: FileText,
    description: "Cross-encoder filtering that re-evaluates retrieved chunks for absolute truth and relevance.",
    status: "Validated",
    color: "from-yellow-500 to-orange-500",
    shadow: "shadow-yellow-500/20",
    telemetry: { latency: "180ms", throughput: "Precision: 0.99", node: "Filter-3" }
  },
  {
    id: 7,
    title: "Reasoning",
    icon: Cpu,
    description: "Synaptic synthesis across all context windows. Multi-model consensus for enterprise-grade logic.",
    status: "Synthesized",
    color: "from-orange-500 to-red-500",
    shadow: "shadow-orange-500/20",
    telemetry: { latency: "1.2s", throughput: "40+ Models", node: "Synapse-Z" }
  },
  {
    id: 8,
    title: "Execution",
    icon: Zap,
    description: "Grounded action via secure tool calls. Transforming intelligence into measurable business outcomes.",
    status: "Action Taken",
    color: "from-red-500 to-purple-600",
    shadow: "shadow-red-500/20",
    telemetry: { latency: "50ms", throughput: "Success: 100%", node: "Action-01" }
  }
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay }
})

export default function PlatformPage() {
  const [activeStep, setActiveStep] = useState(0)
  
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % flowSteps.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-[var(--boomi-blue)]/30">
      
      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)]">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(var(--boomi-blue) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">ARCHITECTURE & LOGIC</span>
            <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-12 leading-[0.85]">
                How NXπ <br /> <span className="text-white/40">Actually Works.</span>
            </h1>
            <p className="text-xl text-white/50 font-medium max-w-3xl mx-auto leading-relaxed mb-16">
              A deep dive into the 8-step synaptic execution thread. From raw signal ingestion to grounded, auditable enterprise action.
            </p>
            <div className="flex justify-center gap-6">
              <a href="#synaptic-flow" className="btn-premium-blue">Watch Live Flow <ArrowRight size={18} /></a>
              <Link to="/pillars" className="px-10 py-5 rounded-full border border-white/10 text-white font-bold text-xs tracking-widest uppercase hover:bg-white/5 transition-all">View Pillars</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SYNAPTIC THREAD: THE HORIZONTAL EXPERIENCE */}
      <section id="synaptic-flow" className="py-48 bg-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/graphy.png")' }} />
        
        {/* Animated Synaptic Glows */}
        <div className="absolute top-1/2 left-0 w-full h-[600px] -translate-y-1/2 opacity-20 pointer-events-none">
           <motion.div 
             animate={{ 
               x: ['-50%', '150%'],
               opacity: [0, 1, 0]
             }}
             transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
             className="absolute top-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-500/30 to-purple-500/30 blur-[120px] rounded-full"
           />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-20 relative z-10">
          
          <div className="text-center mb-40">
            <motion.div {...fadeUp()}>
              <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-8 block font-mono">LIVE ARCHITECTURE</span>
              <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tighter leading-none mb-10">
                The Synaptic <br /><span className="text-zinc-300">Execution Thread.</span>
              </h2>
            </motion.div>
          </div>

          {/* THE TRACK: Horizontal Line with Nodes */}
          <div className="relative mb-32 hidden lg:block px-12">
            
            {/* The Base Line */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-zinc-200 -translate-y-1/2" />
            
            {/* The Active Progress Line */}
            <motion.div 
              className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-blue-600 to-indigo-600 -translate-y-1/2 origin-left z-10"
              animate={{ width: `${(activeStep / (flowSteps.length - 1)) * 100}%` }}
              transition={{ duration: 1, ease: "circOut" }}
            />

            {/* Moving Intelligence Pulse */}
            <motion.div 
              className="absolute top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-blue-500/50 rounded-full shadow-[0_0_40px_rgba(59,130,246,0.5)] z-30 flex items-center justify-center"
              animate={{ left: `${(activeStep / (flowSteps.length - 1)) * 100}%` }}
              transition={{ duration: 1, ease: "circOut" }}
            >
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
            </motion.div>

            {/* Step Nodes */}
            <div className="flex justify-between relative z-20">
              {flowSteps.map((step, idx) => {
                const Icon = step.icon
                const isActive = activeStep === idx
                const isCompleted = activeStep > idx

                return (
                  <div key={step.id} className="flex flex-col items-center">
                    <button
                      onClick={() => setActiveStep(idx)}
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-700 relative group
                        ${isActive 
                          ? `bg-white border-2 border-blue-500 text-blue-600 scale-125 shadow-2xl z-40` 
                          : isCompleted ? 'bg-blue-600 text-white border-transparent' : 'bg-white border border-zinc-200 text-zinc-400 hover:border-zinc-400'}`}
                    >
                      <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                      
                      {/* Floating Indicator */}
                      {isActive && (
                        <motion.div 
                          layoutId="node-glow"
                          className="absolute inset-0 bg-blue-500/20 blur-xl rounded-2xl z-[-1]"
                        />
                      )}

                      {/* Tooltip */}
                      <div className={`absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 bg-black text-white text-[9px] font-bold uppercase tracking-widest rounded transition-all
                        ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
                        {step.title}
                      </div>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* REVEALING DETAIL CARD */}
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
                transition={{ duration: 0.6, ease: "circOut" }}
                className="bg-white rounded-[4rem] p-12 lg:p-24 shadow-[0_40px_100px_rgba(0,0,0,0.06)] border border-black/5 relative overflow-hidden group"
              >
                {/* Background Decor */}
                <div className={`absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-br ${flowSteps[activeStep].color} opacity-[0.05] rounded-full blur-[80px] pointer-events-none`} />
                
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
                  
                  {/* Text Content */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-6 mb-10">
                       <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Current State</span>
                          <div className={`flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r ${flowSteps[activeStep].color} font-black text-xs uppercase tracking-widest`}>
                             <Activity size={14} className="animate-pulse" /> {flowSteps[activeStep].status}
                          </div>
                       </div>
                       <div className="w-px h-8 bg-zinc-100" />
                       <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Index</span>
                          <span className="text-xs font-black text-black">STAGE 0{flowSteps[activeStep].id}</span>
                       </div>
                    </div>
                    
                    <h3 className="text-5xl md:text-7xl font-bold text-black mb-10 tracking-tighter leading-none">
                      {flowSteps[activeStep].title}
                    </h3>
                    
                    <p className="text-2xl text-zinc-500 font-medium leading-relaxed mb-16 max-w-2xl">
                      {flowSteps[activeStep].description}
                    </p>

                    {/* Telemetry Grid */}
                    <div className="grid grid-cols-3 gap-10">
                       {Object.entries(flowSteps[activeStep].telemetry).map(([key, value]) => (
                         <div key={key} className="flex flex-col">
                            <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest mb-2 font-mono">{key}</span>
                            <span className="text-lg font-black text-black tracking-tight">{value}</span>
                         </div>
                       ))}
                    </div>
                  </div>

                  {/* Visual Element */}
                  <div className="lg:col-span-5 relative">
                    <div className={`w-full aspect-square rounded-[3.5rem] bg-gradient-to-br ${flowSteps[activeStep].color} p-[1px] shadow-2xl relative`}>
                       <div className="w-full h-full bg-white rounded-[3.5rem] flex items-center justify-center overflow-hidden">
                          {/* Large Ghost Icon */}
                          <div className="absolute inset-0 opacity-[0.03] scale-[4] flex items-center justify-center">
                             {(() => {
                               const Icon = flowSteps[activeStep].icon
                               return <Icon size={120} strokeWidth={1} />
                             })()}
                          </div>
                          
                          {/* Animated Icon Container */}
                          <motion.div 
                            animate={{ 
                              scale: [1, 1.05, 1],
                              rotateY: [0, 10, 0]
                            }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className={`w-40 h-40 rounded-[2.5rem] bg-gradient-to-br ${flowSteps[activeStep].color} text-white flex items-center justify-center shadow-2xl z-10`}
                          >
                             {(() => {
                               const Icon = flowSteps[activeStep].icon
                               return <Icon size={64} strokeWidth={1.5} />
                             })()}
                          </motion.div>
                          
                          {/* Sparkle Overlay */}
                          <div className="absolute inset-0 pointer-events-none">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <motion.div
                                key={i}
                                className="absolute"
                                animate={{ 
                                  opacity: [0, 1, 0],
                                  scale: [0.5, 1, 0.5],
                                  y: [-20, 20],
                                  x: [-20, 20]
                                }}
                                transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }}
                                style={{ top: `${Math.random() * 80}%`, left: `${Math.random() * 80}%` }}
                              >
                                <Sparkles size={20} className="text-zinc-200" />
                              </motion.div>
                            ))}
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* TECHNICAL SCHEMA */}
      <section className="py-40 bg-zinc-50 border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 text-center">
          <motion.div className="mb-24" {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-8 block font-mono">TECHNICAL SCHEMA</span>
            <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tighter leading-[0.9] mb-8">
                8-Step Synaptic Thread.
            </h2>
          </motion.div>

          <motion.div 
            className="max-w-5xl mx-auto rounded-[3.5rem] overflow-hidden shadow-[0_60px_120px_-20px_rgba(0,0,0,0.15)] border border-black/10 bg-zinc-900 group"
            {...fadeUp(0.2)}
          >
            <div className="relative aspect-[16/10]">
              <img 
                src="/images/rag_pipeline_architecture_1778671846934.png" 
                alt="Architecture" 
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </section>

      <CTA />
    </div>
  )
}
