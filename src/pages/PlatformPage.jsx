import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Brain, 
  GitBranch, 
  Library, 
  Bot, 
  PlugZap, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Workflow, 
  BarChart3, 
  Zap, 
  Search, 
  FileText, 
  Database, 
  Layers, 
  ChevronRight,
  Monitor,
  Info,
  ChevronLeft
} from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay }
})

const capabilities = [
  {
    id: "llm-hub",
    title: "Universal LLM Hub",
    icon: Brain,
    description: "Switch between GPT-4.1, Claude Sonnet, Gemini 2.5 Pro, Grok-4, and 36+ other models mid-session. No lock-in — model selection follows the task, not the contract.",
    stats: ["10 Providers", "40+ Models", "Custom Endpoints", "Fallback Logic"],
    color: "from-blue-600 to-indigo-600"
  },
  {
    id: "workflow",
    title: "Visual Workflow Builder",
    icon: GitBranch,
    description: "Compose multi-step AI pipelines on a drag-and-drop canvas. 9 node types — LLM, Tool, Condition, HTTP, Agent — connected in a DAG with full version history and execution logs.",
    stats: ["No-Code", "9 Node Types", "DAG Execution", "Version History"],
    color: "from-indigo-600 to-purple-600"
  },
  {
    id: "rag",
    title: "Hybrid RAG Engine",
    icon: Library,
    description: "Ground every AI response in your organizational knowledge. Hybrid vector + full-text retrieval with optional Cohere reranking ensures precision — not hallucination.",
    stats: ["pgvector", "Full-Text Search", "Cohere Rerank", "Per-Thread Scoping"],
    color: "from-purple-600 to-pink-600"
  },
  {
    id: "agents",
    title: "Custom AI Agents",
    icon: Bot,
    description: "Package any LLM with a system prompt, tool set, and knowledge base. Publish to a shared marketplace. Invoke agents from workflows or as sub-tasks in multi-agent pipelines.",
    stats: ["Marketplace", "Multi-Agent", "AI-Assisted Creation", "Import/Export"],
    color: "from-pink-600 to-rose-600"
  },
  {
    id: "mcp",
    title: "MCP Ecosystem",
    icon: PlugZap,
    description: "NEOGEN is a first-class MCP host. Connect any MCP server via SSE, stdio, or WebSocket. OAuth support, health monitoring, and per-user access control included.",
    stats: ["Any MCP Server", "OAuth", "Health Monitor", "Per-User ACL"],
    color: "from-rose-600 to-orange-600"
  },
  {
    id: "governance",
    title: "Enterprise Governance",
    icon: ShieldCheck,
    description: "True multi-tenancy with RBAC (Admin/Editor/User), per-user model and tool access lists, token quotas, audit logs, compliance dashboard, and label-based policy groups.",
    stats: ["RBAC", "Audit Logs", "Token Quotas", "Compliance Dashboard"],
    color: "from-orange-600 to-amber-600"
  }
]

const useCases = [
  {
    id: "ops",
    title: "Operations Automation",
    subtitle: "Automate complex operational workflows without writing code",
    description: "Connect your ERP, ticketing system, and communication tools. AI-driven automation: classify incidents, route to teams, generate drafts.",
    outcomes: ["90% reduction in manual triage", "Consistent decision quality"],
    pipeline: ["Webhook", "Classification", "Routing"],
    visual: "/images/ops_automation_visual_1778671866008.png"
  },
  {
    id: "knowledge",
    title: "Knowledge Intelligence",
    subtitle: "Turn your document library into an intelligent Q&A system",
    description: "Ingest PDFs, Wikis, and data exports. Deploy custom agents that answer questions with precise source citations.",
    outcomes: ["Instant answers from 10k+ pages", "Eliminate hallucination risk"],
    pipeline: ["Ingest", "Embed", "Retrieve"],
    visual: "/images/knowledge_intelligence_visual_1778671879831.png"
  },
  {
    id: "pipelines",
    title: "Multi-Agent Pipelines",
    subtitle: "Delegate complex research tasks to specialized agent teams",
    description: "Compose pipelines where a coordinator agent breaks tasks and dispatches to specialists for structured output.",
    outcomes: ["Complex research in seconds", "Parallel agent execution"],
    pipeline: ["Orchestrator", "Research", "Synthesis"],
    visual: "/images/multi_agent_pipeline_visual_1778671907205.png"
  },
  {
    id: "analytics",
    title: "Real-Time Analytics",
    subtitle: "Surface insights from live data streams as they happen",
    description: "Use cron-scheduled AI jobs and triggers to continuously analyze data. Built-in visualization tools generate charts.",
    outcomes: ["Live anomaly detection", "AI-generated charts"],
    pipeline: ["Stream", "Analysis", "Delivery"],
    visual: "/images/real_time_analytics_visual_1778671924540.png"
  }
]

export default function PlatformPage() {
  const [activeUCIndex, setActiveUCIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const nextUseCase = () => setActiveUCIndex((prev) => (prev + 1) % useCases.length);
  const prevUseCase = () => setActiveUCIndex((prev) => (prev - 1 + useCases.length) % useCases.length);

  useEffect(() => {
    let interval;
    if (!isPaused) {
      interval = setInterval(nextUseCase, 3000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPaused]);

  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-[var(--boomi-blue)]/30">
      
      {/* Hero */}
      <section className="relative pt-64 pb-32 overflow-hidden bg-[var(--color-navy)]">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(var(--boomi-blue) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[1400px] pointer-events-none opacity-20">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
              style={{ width: i * 300, height: i * 300 }}
            />
          ))}
        </div>
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-10 block font-mono">NEOGEN PLATFORM</span>
            <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-12 leading-[0.85]">
                Unified AI <br /> <span className="text-white/40">Enterprise Stack.</span>
            </h1>
            <p className="text-xl text-white/50 font-medium max-w-3xl mx-auto leading-relaxed mb-16">
              17 integrated feature modules built for production workloads. Each one enterprise-grade, each one interconnected.
            </p>
            <div className="flex justify-center gap-6">
              <a href="#capabilities" className="btn-premium-blue">Explore Capabilities <ArrowRight size={18} /></a>
              <Link to="/pricing" className="px-10 py-5 rounded-full border border-white/10 text-white font-bold text-xs tracking-widest uppercase hover:bg-white/5 transition-all">View Pricing</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sticky Capabilities Section */}
      <section id="capabilities" className="py-40 bg-zinc-50 relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 mb-32 text-center">
          <motion.div className="max-w-4xl mx-auto" {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-8 block font-mono">CAPABILITIES</span>
            <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tighter leading-[0.9] mb-12">
                Every tool your enterprise stack needs — unified.
            </h2>
          </motion.div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 md:px-20">
          <div className="relative">
            {capabilities.map((item, i) => (
              <motion.div 
                key={item.id} 
                className="sticky top-32 mb-10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-white rounded-[4rem] p-12 lg:p-20 shadow-[0_40px_100px_rgba(0,0,0,0.08)] border border-black/5 min-h-[50vh] flex flex-col justify-center relative overflow-hidden group">
                  <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-[0.02] group-hover:opacity-[0.05] group-hover:scale-110 transition-all duration-1000">
                    <item.icon size={600} />
                  </div>
                  <div className="relative z-10 max-w-3xl">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center mb-10 shadow-2xl`}>
                      <item.icon size={30} />
                    </div>
                    <h3 className="text-3xl md:text-5xl font-bold text-black mb-6 tracking-tighter leading-none">{item.title}</h3>
                    <p className="text-zinc-500 text-lg md:text-xl leading-relaxed font-medium mb-12">{item.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
                      {item.stats.map((stat, si) => (
                        <div key={si} className="flex items-center gap-5">
                          <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${item.color} shrink-0`} />
                          <span className="text-[11px] font-bold text-black/50 uppercase tracking-[0.2em] font-mono">{stat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Auto-Playing Use Case Carousel */}
      <section id="use-cases" className="py-40 bg-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 mb-32 text-center">
          <motion.div {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-8 block font-mono">USE CASES</span>
            <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tighter leading-[0.9] mb-8">
                Real applications. <br /><span className="text-black/30">Measurable outcomes.</span>
            </h2>
          </motion.div>
        </div>

        <div 
          className="relative px-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeUCIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6, ease: "circOut" }}
                className="bg-zinc-50 rounded-[3rem] overflow-hidden border border-black/5 shadow-[0_40px_100px_rgba(0,0,0,0.05)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Visual Side (40%) */}
                  <div className="lg:col-span-5 relative bg-zinc-900 overflow-hidden min-h-[350px]">
                    <img 
                      src={useCases[activeUCIndex].visual} 
                      alt={useCases[activeUCIndex].title} 
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/40 to-transparent" />
                  </div>

                  {/* Content Side (60%) */}
                  <div className="lg:col-span-7 p-10 lg:p-14 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <h3 className="text-3xl font-bold text-black mb-2 tracking-tighter">{useCases[activeUCIndex].title}</h3>
                        <p className="text-[10px] font-bold text-[var(--boomi-blue)] uppercase tracking-[0.3em] font-mono">{useCases[activeUCIndex].subtitle}</p>
                      </div>
                      <div className="flex gap-2">
                        {useCases.map((_, i) => (
                          <div 
                            key={i} 
                            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === activeUCIndex ? 'bg-[var(--boomi-blue)] w-6' : 'bg-black/10'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-zinc-500 text-lg leading-relaxed font-medium mb-10 max-w-xl">{useCases[activeUCIndex].description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                      <div>
                        <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-black/20 mb-5 font-mono">Outcomes</div>
                        <div className="space-y-4">
                          {useCases[activeUCIndex].outcomes.map((o, i) => (
                            <div key={i} className="flex items-center gap-4">
                              <CheckCircle2 size={14} className="text-[var(--boomi-blue)] shrink-0" />
                              <span className="text-black/80 font-bold text-sm tracking-tight">{o}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-black/20 mb-5 font-mono">Pipeline</div>
                        <div className="flex flex-wrap gap-2">
                          {useCases[activeUCIndex].pipeline.map((p, i) => (
                            <div key={i} className="px-3 py-1.5 rounded-lg bg-white border border-black/5 text-[9px] font-bold text-black/50 uppercase tracking-widest">{p}</div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button onClick={prevUseCase} className="p-4 rounded-full border border-black/5 text-black/40 hover:text-black hover:bg-white transition-all">
                        <ChevronLeft size={20} />
                      </button>
                      <button onClick={nextUseCase} className="p-4 rounded-full border border-black/5 text-black/40 hover:text-black hover:bg-white transition-all">
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Architecture Section - Constrained Size */}
      <section id="how-it-works" className="py-40 bg-zinc-50 border-t border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 text-center">
          <motion.div className="mb-24" {...fadeUp()}>
            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.4em] uppercase mb-8 block font-mono">ARCHITECTURE</span>
            <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tighter leading-[0.9] mb-8">
                From raw document to <br /><span className="text-black/30">grounded answer.</span>
            </h2>
            <p className="text-xl text-zinc-500 font-medium max-w-3xl mx-auto leading-relaxed">
              Every step of the NEOGEN RAG pipeline is traceable, auditable, and configurable.
            </p>
          </motion.div>

          <motion.div 
            className="max-w-5xl mx-auto rounded-[3.5rem] overflow-hidden shadow-[0_60px_120px_-20px_rgba(0,0,0,0.15)] border border-black/10 bg-zinc-900 group"
            {...fadeUp(0.2)}
          >
            <div className="relative aspect-[16/10]">
              <img 
                src="/images/rag_pipeline_architecture_1778671846934.png" 
                alt="8-Step RAG Pipeline Architecture" 
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              
              <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                <div className="text-left">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 rounded-full bg-[var(--boomi-blue)] animate-pulse" />
                    <span className="text-[9px] font-bold text-white/50 uppercase tracking-[0.3em] font-mono">Traceable Execution Protocol</span>
                  </div>
                  <h4 className="text-white font-bold text-xl tracking-tight">8-Step Synaptic Thread</h4>
                </div>
                <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white p-4 rounded-full hover:bg-white hover:text-black transition-all">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-40 bg-[var(--color-navy)] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--boomi-blue)] to-transparent opacity-30" />
        <div className="max-w-[1400px] mx-auto px-6 text-center md:px-20 relative z-10">
          <motion.div {...fadeUp()}>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-12 tracking-tighter leading-tight">
              Ready to modernize your <br /><span className="text-white/40">enterprise AI infrastructure?</span>
            </h2>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
              <Link to="/pricing" className="btn-premium-blue text-[12px] px-16 py-6 shadow-2xl">
                View Pricing & ROI Multiples <ArrowRight size={24} />
              </Link>
              <Link to="/contact" className="text-white/40 hover:text-white text-xs font-bold tracking-widest uppercase transition-colors flex items-center gap-3">
                Talk to Sales <ChevronRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
