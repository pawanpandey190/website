import { motion } from 'framer-motion'
import { Send, Zap, GitBranch, BarChart2 } from 'lucide-react'

const chatMessages = [
  { role: 'user', text: 'Summarize the Q3 operational anomalies from our incident log and suggest root cause hypotheses.' },
  { role: 'assistant', text: 'Based on 847 incidents ingested from your Jira and PagerDuty integrations, I\'ve identified 3 anomaly clusters with 94% confidence:\n\n**Cluster A — Database timeouts (312 incidents):** Correlated with deploy window 2024-09-14. Root cause: connection pool exhaustion under new query pattern.\n\n**Cluster B — API gateway 5xx spikes (189 incidents):** Coincides with traffic surge at 14:00–16:00 UTC daily. Hypothesis: downstream service rate limiting.\n\n**Cluster C — Auth failures (156 incidents):** Geographic pattern — 78% from APAC region. Hypothesis: token refresh latency from US-East auth service.', cited: true },
]

const workflowNodes = [
  { label: 'Webhook Trigger', color: '#6D28D9', x: 20, y: 60 },
  { label: 'LLM Classify', color: '#0891B2', x: 160, y: 30 },
  { label: 'Condition', color: '#F59E0B', x: 160, y: 90 },
  { label: 'HTTP Notify', color: '#059669', x: 300, y: 20 },
  { label: 'Agent Draft', color: '#8B5CF6', x: 300, y: 100 },
]

export default function DemoPreview() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Platform Preview</span>
          <h2 className="section-heading max-w-2xl mx-auto mb-4">
            Intelligence that reads like an expert — builds like a workflow
          </h2>
          <p className="section-subtext max-w-xl mx-auto">
            The NXπ interface combines a grounded AI chat with a visual workflow canvas — two surfaces, one intelligence layer.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Chat interface mock */}
          <motion.div
            className="bg-navy2 border border-white/10 rounded-2xl overflow-hidden"
            style={{ boxShadow: 'var(--shadow-elevated)' }}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Window chrome */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/8 bg-navy3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-gold/50" />
                  <div className="w-3 h-3 rounded-full bg-teal/50" />
                </div>
                <span className="text-xs font-medium text-g500 ml-2">NXπ Chat · Claude Sonnet</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-g500">
                <Zap size={10} className="text-gold" />
                <span>RAG Active</span>
              </div>
            </div>

            {/* Messages */}
            <div className="p-5 space-y-4 min-h-[320px]">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-lg bg-purple/20 border border-purple/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-black text-purL">NX</span>
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-purple/20 border border-purple/30 text-white'
                        : 'bg-navy3 border border-white/8 text-g400'
                    }`}
                  >
                    <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed">
                      {msg.text}
                    </pre>
                    {msg.cited && (
                      <div className="mt-3 flex items-center gap-1.5 text-xs text-teal border-t border-white/8 pt-2">
                        <BarChart2 size={10} />
                        <span>Sources: Jira (847), PagerDuty (312) · Confidence: 94%</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 pb-4">
              <div className="flex items-center gap-2 bg-navy3 border border-white/8 rounded-xl px-4 py-3">
                <span className="text-g500 text-sm flex-1">Ask anything about your data...</span>
                <Send size={16} className="text-gold" />
              </div>
            </div>
          </motion.div>

          {/* Workflow builder mock */}
          <motion.div
            className="bg-navy2 border border-white/10 rounded-2xl overflow-hidden"
            style={{ boxShadow: 'var(--shadow-elevated)' }}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Window chrome */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/8 bg-navy3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-gold/50" />
                  <div className="w-3 h-3 rounded-full bg-teal/50" />
                </div>
                <span className="text-xs font-medium text-g500 ml-2">Visual Workflow Builder</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <GitBranch size={10} className="text-purL" />
                <span className="text-g500">5 nodes · DAG</span>
              </div>
            </div>

            {/* Canvas */}
            <div
              className="relative min-h-[400px] overflow-hidden"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            >
              {/* SVG edges */}
              <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
                <line x1="90" y1="70" x2="155" y2="40" stroke="rgba(109,40,217,0.4)" strokeWidth="1.5" strokeDasharray="4 3" />
                <line x1="90" y1="70" x2="155" y2="100" stroke="rgba(109,40,217,0.4)" strokeWidth="1.5" strokeDasharray="4 3" />
                <line x1="240" y1="40" x2="295" y2="30" stroke="rgba(8,145,178,0.4)" strokeWidth="1.5" strokeDasharray="4 3" />
                <line x1="240" y1="100" x2="295" y2="110" stroke="rgba(245,158,11,0.4)" strokeWidth="1.5" strokeDasharray="4 3" />
              </svg>

              {/* Nodes */}
              {workflowNodes.map((node, i) => (
                <div
                  key={i}
                  className="absolute flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border"
                  style={{
                    left: node.x,
                    top: node.y,
                    background: `${node.color}15`,
                    borderColor: `${node.color}40`,
                    color: node.color,
                    zIndex: 1,
                    minWidth: '120px',
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: node.color }}
                  />
                  {node.label}
                </div>
              ))}

              {/* Bottom info */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-navy3/80 backdrop-blur border border-white/8 rounded-lg p-3 text-xs text-g400">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white">Last run: 2 minutes ago</span>
                    <span className="text-teal font-medium">✓ Success</span>
                  </div>
                  <div className="flex gap-4">
                    <span>Duration: 1.4s</span>
                    <span>Tokens: 2,847</span>
                    <span>Nodes executed: 5/5</span>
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
