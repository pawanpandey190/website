import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Server, Link as LinkIcon, Infinity, Shield, ChevronRight } from 'lucide-react'
import { categories, integrations } from '../lib/integrations-data'
import CTA from '../components/CTA'
import { useDemoModal } from '../context/DemoModalContext'

export default function IntegrationsPage() {
  const { openDemoModal } = useDemoModal()
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredIntegrations = integrations.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="bg-white min-h-screen text-black">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pb-20 pt-32 overflow-hidden bg-[var(--color-navy)] text-center">
        {/* Concentric Circle Pattern */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] pointer-events-none opacity-20">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
              style={{ width: i * 250, height: i * 250 }}
            />
          ))}
        </div>
        
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[var(--boomi-blue)] rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500 rounded-full blur-[100px] animate-pulse delay-700" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-8 leading-[0.9]">
              Every system.<br/>One protocol.
            </h1>
            <p className="text-lg md:text-xl text-white/60 font-medium max-w-2xl mx-auto leading-relaxed mb-16">
              NXπ connects to your existing stack through MCP — the open standard for agent-to-tool connectivity. ERP, CRM, databases, cloud, LLMs. Any system that speaks MCP connects in minutes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Strip */}
      <div className="bg-white border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-black/5">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center pt-8 md:pt-0"
            >
              <div className="text-[var(--color-primary)] mb-4 opacity-80 bg-[var(--boomi-blue-light)] p-4 rounded-2xl">
                <LinkIcon size={24} />
              </div>
              <div className="text-6xl font-black text-black tracking-tighter mb-2">20+</div>
              <div className="text-[11px] font-bold text-black/40 uppercase tracking-[0.2em]">Pre-built integrations</div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center text-center pt-8 md:pt-0"
            >
              <div className="text-[var(--color-primary)] mb-4 opacity-80 bg-[var(--boomi-blue-light)] p-4 rounded-2xl">
                <Server size={24} />
              </div>
              <div className="text-6xl font-black text-black tracking-tighter mb-2">4</div>
              <div className="text-[11px] font-bold text-black/40 uppercase tracking-[0.2em]">Native MCP servers</div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center text-center pt-8 md:pt-0"
            >
              <div className="text-[var(--color-primary)] mb-4 opacity-80 bg-[var(--boomi-blue-light)] p-4 rounded-2xl">
                <Infinity size={24} />
              </div>
              <div className="text-6xl font-black text-black tracking-tighter mb-2">∞</div>
              <div className="text-[11px] font-bold text-black/40 uppercase tracking-[0.2em]">Custom MCP servers</div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <section className="py-24 bg-zinc-50 min-h-[800px]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20">
          
          {/* Controls */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
            
            {/* Search */}
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search size={18} className="text-black/30" />
              </div>
              <input
                type="text"
                placeholder="Search integrations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-black/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all shadow-sm"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-end">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-3 rounded-full text-[11px] font-bold tracking-[0.15em] uppercase transition-all ${
                    activeCategory === cat 
                    ? 'bg-black text-white shadow-lg' 
                    : 'bg-white text-black/50 border border-black/5 hover:bg-zinc-100 hover:text-black'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredIntegrations.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={item.name}
                  className="bg-white rounded-3xl p-8 border border-black/5 hover:shadow-2xl hover:border-black/10 transition-all group flex flex-col h-[280px]"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-xl bg-zinc-50 border border-black/5 flex items-center justify-center">
                       {/* Placeholder for specific logos, defaulting to a generic icon */}
                       <div className="text-lg font-black text-black/20 group-hover:text-[var(--color-primary)] transition-colors">
                         {item.name.charAt(0)}
                       </div>
                    </div>
                    <span className="text-[10px] font-bold text-black/40 uppercase tracking-widest bg-zinc-50 px-3 py-1.5 rounded-lg border border-black/5">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-black mb-3 group-hover:text-[var(--color-primary)] transition-colors">
                    {item.name}
                  </h3>
                  
                  <p className="text-sm text-black/50 font-medium leading-relaxed line-clamp-3 mb-6">
                    {item.desc}
                  </p>

                  <div className="mt-auto">
                    {item.hasMcpServer && (
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-500/10 uppercase tracking-widest">
                        <Shield size={12} />
                        MCP Server
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {filteredIntegrations.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <p className="text-black/40 text-lg font-medium">No integrations found matching your criteria.</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Code Block Section */}
      <section className="py-32 bg-[var(--color-navy)] text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
           <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[var(--boomi-blue)]/10 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <span className="text-[10px] font-bold text-[var(--color-primary)] tracking-[0.3em] uppercase mb-6 block font-mono">
                EXTENSIBILITY
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8 leading-tight text-white">
                Connect any MCP server
              </h2>
              <p className="text-lg text-white/60 leading-relaxed font-medium mb-8">
                If your system exposes an MCP-compatible interface, NXπ connects to it immediately — no custom integration required. Point the config at your server and your agents gain access.
              </p>
              <div className="flex items-center gap-3 p-6 bg-white/5 border border-white/10 rounded-2xl">
                <Shield size={24} className="text-[var(--color-primary)]" />
                <p className="text-sm text-white/80 font-medium">
                  Access is scoped per-agent through RBAC policy. Agents can only invoke the tools they are explicitly permitted to use.
                </p>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <div className="bg-[#0D1117] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                {/* Editor Header */}
                <div className="flex items-center px-4 py-3 border-b border-white/5 bg-white/5">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="mx-auto text-[11px] font-mono text-white/40">nxpi.config.json</div>
                </div>
                {/* Code Content */}
                <div className="p-6 overflow-x-auto">
                  <pre className="text-sm font-mono text-white/80 leading-relaxed">
<span className="text-white/40">// Any MCP-compatible server connects instantly</span>
<span className="text-yellow-300">{"{"}</span>
  <span className="text-blue-300">"mcpServers"</span>: <span className="text-yellow-300">{"{"}</span>
    <span className="text-blue-300">"your-system"</span>: <span className="text-yellow-300">{"{"}</span>
      <span className="text-blue-300">"command"</span>: <span className="text-green-300">"your-mcp-server"</span>,
      <span className="text-blue-300">"args"</span>: [<span className="text-green-300">"--connection-string"</span>, <span className="text-green-300">"..."</span>]
    <span className="text-yellow-300">{"}"}</span>
  <span className="text-yellow-300">{"}"}</span>
<span className="text-yellow-300">{"}"}</span>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-32 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold tracking-tighter mb-6 text-black">Need a specific integration?</h2>
          <p className="text-lg text-black/50 font-medium mb-12">
            If your system isn't listed, we can build a custom MCP server or help your team wire one up.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={openDemoModal} className="btn-primary">
              Request an integration
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}
