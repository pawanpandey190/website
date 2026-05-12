import { motion } from 'framer-motion'
import { Send, Zap, GitBranch, BarChart2 } from 'lucide-react'

const chatMessages = [
  { role: 'user', text: 'Summarize the Q3 operational anomalies from our incident log and suggest root cause hypotheses.' },
  { role: 'assistant', text: 'Based on 847 incidents ingested from your Jira and PagerDuty integrations, I\'ve identified 3 anomaly clusters with 94% confidence:\n\n**Cluster A — Database timeouts (312 incidents):** Correlated with deploy window 2024-09-14. Root cause: connection pool exhaustion under new query pattern.\n\n**Cluster B — API gateway 5xx spikes (189 incidents):** Coincides with traffic surge at 14:00–16:00 UTC daily. Hypothesis: downstream service rate limiting.\n\n**Cluster C — Auth failures (156 incidents):** Geographic pattern — 78% from APAC region. Hypothesis: token refresh latency from US-East auth service.', cited: true },
]

const workflowNodes = [
  { label: 'Webhook Trigger', color: '#000000', x: 20, y: 60 },
  { label: 'LLM Classify', color: '#000000', x: 160, y: 30 },
  { label: 'Condition', color: '#000000', x: 160, y: 90 },
  { label: 'HTTP Notify', color: '#000000', x: 300, y: 20 },
  { label: 'Agent Draft', color: '#000000', x: 300, y: 100 },
]

export default function DemoPreview() {
  return (
    <section className="py-40 bg-white border-b border-black/5 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          className="text-center mb-32"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Platform Preview</span>
          <h2 className="section-heading mb-10 leading-[0.9]">
            Intelligence that reads like an expert — builds like a workflow
          </h2>
          <p className="section-subtext max-w-3xl mx-auto">
            The NXπ interface combines a grounded AI chat with a visual workflow canvas — two surfaces, one intelligence layer.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Chat interface mock */}
          <motion.div
            className="bg-white border border-black/5 rounded-[3rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.05)] hover:border-black/10 transition-all"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Window chrome */}
            <div className="flex items-center justify-between px-10 py-8 border-b border-black/5 bg-black/[0.01]">
              <div className="flex items-center gap-6">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-black/10" />
                  <div className="w-3 h-3 rounded-full bg-black/10" />
                  <div className="w-3 h-3 rounded-full bg-black/10" />
                </div>
                <span className="text-[11px] font-bold text-black/40 uppercase tracking-[0.2em] ml-2 font-mono">NXπ Chat · Claude 3.5 Sonnet</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-black text-white shadow-xl">
                <Zap size={14} className="text-white" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-mono">RAG Active</span>
              </div>
            </div>

            {/* Messages */}
            <div className="p-12 space-y-10 min-h-[480px]">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex gap-8 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-12 h-12 rounded-[1rem] bg-black text-white flex items-center justify-center flex-shrink-0 mt-1 font-black text-sm shadow-2xl">
                      NX
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] rounded-[1.8rem] px-8 py-6 text-base leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-black text-white font-bold shadow-xl'
                        : 'bg-black/[0.02] border border-black/5 text-zinc-600 font-medium'
                    }`}
                  >
                    <div className="whitespace-pre-wrap font-sans leading-relaxed">
                      {msg.text}
                    </div>
                    {msg.cited && (
                      <div className="mt-8 flex items-center gap-4 text-[10px] font-bold text-black/20 border-t border-black/5 pt-6 uppercase tracking-[0.3em] font-mono">
                        <BarChart2 size={16} />
                        <span>Sources: Jira, PagerDuty · Confidence: 94%</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-12 pt-0">
              <div className="flex items-center gap-6 bg-black/[0.02] border border-black/5 rounded-[1.5rem] px-8 py-6 group-hover:border-black/10 transition-all shadow-inner">
                <span className="text-black/30 text-base font-medium flex-1">Ask anything about your data...</span>
                <Send size={20} className="text-black/20" />
              </div>
            </div>
          </motion.div>

          {/* Workflow builder mock */}
          <motion.div
            className="bg-white border border-black/5 rounded-[3rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.05)] hover:border-black/10 transition-all"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Window chrome */}
            <div className="flex items-center justify-between px-10 py-8 border-b border-black/5 bg-black/[0.01]">
              <div className="flex items-center gap-6">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-black/10" />
                  <div className="w-3 h-3 rounded-full bg-black/10" />
                  <div className="w-3 h-3 rounded-full bg-black/10" />
                </div>
                <span className="text-[11px] font-bold text-black/40 uppercase tracking-[0.2em] ml-2 font-mono">Visual Workflow Builder</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white border border-black/10 shadow-sm">
                <GitBranch size={14} className="text-black" />
                <span className="text-[10px] font-bold text-black uppercase tracking-[0.2em] font-mono">5 Nodes</span>
              </div>
            </div>

            {/* Canvas */}
            <div
              className="relative min-h-[550px] overflow-hidden"
              style={{
                backgroundImage: 'radial-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            >
              {/* SVG edges */}
              <svg className="absolute inset-0 w-full h-full opacity-10" style={{ zIndex: 0 }}>
                <line x1="90" y1="70" x2="155" y2="40" stroke="black" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="90" y1="70" x2="155" y2="100" stroke="black" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="240" y1="40" x2="295" y2="30" stroke="black" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="240" y1="100" x2="295" y2="110" stroke="black" strokeWidth="1.5" strokeDasharray="4 4" />
              </svg>

              {/* Nodes */}
              {workflowNodes.map((node, i) => (
                <div
                  key={i}
                  className="absolute flex items-center gap-6 px-6 py-5 rounded-[1.2rem] text-[11px] font-bold uppercase tracking-[0.2em] border bg-white border-black/5 text-black font-mono shadow-xl hover:border-black/20 hover:scale-105 transition-all cursor-move"
                  style={{
                    left: node.x,
                    top: node.y,
                    zIndex: 1,
                    minWidth: '180px',
                  }}
                >
                  <div className="w-3 h-3 rounded-full bg-black shadow-lg" />
                  {node.label}
                </div>
              ))}

              {/* Bottom info */}
              <div className="absolute bottom-10 left-10 right-10">
                <div className="bg-black text-white rounded-[2rem] p-8 shadow-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.3em] font-mono text-white/50">Last run: 2m ago</span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.3em] font-mono flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400 shadow-[0_0_15px_rgba(74,222,128,0.5)] animate-pulse" />
                      Success
                    </span>
                  </div>
                  <div className="flex gap-10 text-[10px] font-bold uppercase tracking-[0.4em] font-mono text-white/30">
                    <span>1.4s</span>
                    <span>2,847 tokens</span>
                    <span>5/5 nodes</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
