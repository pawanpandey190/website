import { useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import DocsLayout from '../components/DocsLayout'
import { docsContent as c } from '../lib/pages-content'
import { Code, Share2, ArrowRight, Target, Zap, Users, Shield, Globe, Box, CheckCircle2, Building2, Code2, Activity, Search, Layout, Rocket, ShieldCheck, History, Lock, Cpu } from 'lucide-react'

export default function DocsPage() {
    const { topic } = useParams()
    const content = c[topic]

    if (!content) return <Navigate to="/docs/foundations" replace />

    const getItems = () => {
        if (topic === 'foundations') return content.sections
        if (topic === 'ecosystem') return content.protocolPillars
        if (topic === 'security') return content.features
        if (topic === 'deployment') return content.models
        return []
    }

    const items = getItems()

    // Helper for specialized sections
    const renderSpecializedSection = () => {
        if (topic === 'foundations') {
            return null; // Foundations bridge section removed per user request
        }

        if (topic === 'ecosystem' && content.connectivityNarrative) {
            const data = content.connectivityNarrative;
            return (
                <section className="py-24 bg-zinc-50 border-y border-black/5">
                    <div className="max-w-[1400px] mx-auto px-6">
                        <motion.div
                            className="max-w-4xl"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-3 text-black mb-8 opacity-60">
                                <Share2 size={18} />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-mono">{data.title}</span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold text-black mb-8 tracking-tight leading-[1]">
                                Universal Bridging <br />
                                <span className="text-zinc-500">Standardized Connectivity.</span>
                            </h2>
                            <p className="text-base text-zinc-500 leading-relaxed font-medium mb-12">
                                {data.body}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {data.steps.map((step, i) => (
                                    <div key={i} className="bg-white border border-black/5 p-8 rounded-2xl relative group transition-all hover:border-black/10 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                                        <div className="text-[10px] font-bold text-black/20 mb-4 font-mono tracking-widest">STEP 0{i + 1}</div>
                                        <h3 className="text-sm font-bold text-black mb-2 tracking-tight">{step.title}</h3>
                                        <p className="text-[11px] text-zinc-500 leading-relaxed font-medium">{step.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>
            )
        }

        if (topic === 'deployment' && content.hybridConnectivity) {
            const data = content.hybridConnectivity;
            return (
                <section className="py-24 bg-zinc-50 border-y border-black/5">
                    <div className="max-w-[1400px] mx-auto px-6">
                        <motion.div
                            className="max-w-4xl"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-3 text-black mb-8 opacity-60">
                                <Globe size={18} />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-mono">{data.title}</span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold text-black mb-8 tracking-tight leading-[1]">
                                Bridging the <br />
                                <span className="text-zinc-500">Air-Gapped Gap.</span>
                            </h2>
                            <p className="text-base text-zinc-500 leading-relaxed font-medium mb-12">
                                {data.body}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {data.features.map((item, i) => (
                                    <div key={i} className="bg-white border border-black/5 p-8 rounded-2xl transition-all hover:border-black/10 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                                        <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4 font-mono">{item.label}</div>
                                        <p className="text-[11px] text-zinc-500 leading-relaxed font-medium">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>
            );
        }

        if (topic === 'security') {
            const data = content.compliance;
            return (
                <section className="py-24 border-t border-black/5 bg-black/[0.01]">
                    <div className="max-w-[1400px] mx-auto px-6">
                        <motion.div
                            className="max-w-4xl"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-3 text-black mb-8 opacity-60">
                                <Shield size={18} />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-mono">{data.title}</span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold text-black mb-8 tracking-tight leading-[1]">
                                Built for the most <br />
                                <span className="text-zinc-500">Regulated Enterprise.</span>
                            </h2>
                            <p className="text-base text-zinc-500 leading-relaxed font-medium mb-12">
                                {data.body}
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                {data.metrics.map((item, i) => (
                                    <div key={i} className="bg-white border border-black/5 p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                                        <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4 font-mono">{item.label}</div>
                                        <div className="text-sm font-bold text-black flex items-center gap-2 tracking-tight">
                                            <CheckCircle2 size={14} className="opacity-40" />
                                            {item.value}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>
            )
        }
    }

    const audienceIcons = {
        building: Building2,
        code: Code2,
        activity: Activity,
        shield: Shield
    }

    const trustIcons = {
        shieldCheck: ShieldCheck,
        cpu: Cpu,
        history: History,
        lock: Lock
    }

    const roadmapIcons = {
        search: Search,
        layout: Layout,
        zap: Zap,
        rocket: Rocket
    }

    return (
        <DocsLayout>
            <div className="bg-white min-h-screen text-black">
                {/* Hero Section */}
                <section className="relative pt-48 pb-32 overflow-hidden bg-[var(--color-navy)]">
                    {/* Concentric Circle Pattern (Boomi-style) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] pointer-events-none opacity-20">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div 
                                key={i}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 rounded-full"
                                style={{ width: i * 250, height: i * 250 }}
                            />
                        ))}
                    </div>
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
                    
                    <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-20 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-[11px] font-bold text-[var(--boomi-blue)] tracking-[0.2em] uppercase mb-6 block">{content.eyebrow}</span>
                            <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tighter mb-12 leading-[0.9]">
                                {content.headline}
                            </h1>
                            <p className="text-lg text-white/60 font-medium max-w-2xl mx-auto leading-relaxed">
                                {content.introduction}
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* 1. Core Capabilities Grid */}
                <section className="py-32 border-b border-black/5">
                    <div className="max-w-[1400px] mx-auto px-6">
                        <motion.div className="mb-32 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.3em] mb-6 font-mono">Technical Pillars</div>
                            <h2 className="text-4xl md:text-5xl font-bold text-black tracking-tight leading-[0.9]">Core Specifications</h2>
                        </motion.div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {items.map((item, i) => (
                                <motion.div
                                    key={i}
                                    className="bg-white border border-black/5 rounded-[2.5rem] p-12 relative overflow-hidden group transition-all hover:border-black/10 shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.08 }}
                                >
                                    <div className="text-[11px] font-bold mb-10 opacity-20 leading-none text-black font-mono tracking-widest group-hover:text-black/40 transition-colors">
                                        {item.num}
                                    </div>
                                    <h3 className="text-lg font-bold text-black mb-3 tracking-tight">{item.title || item.name || item.type}</h3>
                                    <p className="text-zinc-500 text-xs leading-relaxed font-medium">{item.body || item.detail || item.desc}</p>

                                    <div className="mt-12 flex items-center gap-3 text-[10px] font-bold text-black/40 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0 font-mono">
                                        Explore <ArrowRight size={14} />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 1.5 Built For Section (Foundations Only) */}
                {topic === 'foundations' && content.audience && (
                    <section className="py-24 bg-zinc-50 border-y border-black/5">
                        <div className="max-w-[1400px] mx-auto px-6">
                            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4 font-mono">{content.audience.eyebrow}</div>
                            <h2 className="text-3xl font-bold text-black tracking-tight mb-16 leading-[0.9]">
                                {content.audience.title}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {content.audience.items.map((item, i) => {
                                    const Icon = audienceIcons[item.icon] || Users
                                    return (
                                        <motion.div
                                            key={i}
                                            className="flex gap-10 p-12 rounded-[2.5rem] bg-white border border-black/5 hover:border-black/10 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                        >
                                            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-black text-white flex items-center justify-center shadow-lg">
                                                <Icon size={28} />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-black mb-4 tracking-tight">{item.title}</h3>
                                                <p className="text-zinc-500 text-base leading-relaxed font-medium">{item.body}</p>
                                            </div>
                                        </motion.div>
                                    )
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* 1.7 Roadmap Section (Foundations Only) */}
                {topic === 'foundations' && content.roadmap && (
                    <section className="py-24 bg-white border-b border-black/5">
                        <div className="max-w-[1400px] mx-auto px-6">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
                                <div className="max-w-2xl">
                                    <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4 font-mono">{content.roadmap.eyebrow}</div>
                                    <h2 className="text-4xl font-bold text-black tracking-tight leading-[0.9]">
                                        {content.roadmap.title}
                                    </h2>
                                </div>
                                <div className="text-zinc-500 text-[10px] font-bold tracking-[0.2em] uppercase font-mono">
                                    4-Phase Implementation
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-black/5 border border-black/5 rounded-3xl overflow-hidden shadow-sm">
                                {content.roadmap.items.map((item, i) => {
                                    const Icon = roadmapIcons[item.icon] || Zap
                                    return (
                                        <motion.div
                                            key={i}
                                            className="bg-white p-12 relative group hover:bg-black/[0.01] transition-all"
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                        >
                                            <div className="absolute top-10 right-10 text-6xl font-bold opacity-5 font-mono">
                                                {item.num}
                                            </div>
                                            <div className="w-16 h-16 rounded-2xl bg-black/5 border border-black/10 flex items-center justify-center text-black mb-10 group-hover:bg-black group-hover:text-white transition-all duration-300">
                                                <Icon size={28} />
                                            </div>
                                            <h3 className="text-lg font-bold text-black mb-4 tracking-tight">{item.title}</h3>
                                            <p className="text-zinc-500 text-sm leading-relaxed font-medium">{item.body}</p>
                                        </motion.div>
                                    )
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* 1.9 Trust Foundation Section (Foundations Only) */}
                {topic === 'foundations' && content.trust && (
                    <section className="py-24 bg-zinc-50 border-y border-black/5">
                        <div className="max-w-[1400px] mx-auto px-6">
                            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4 font-mono">{content.trust.eyebrow}</div>
                            <h2 className="text-3xl font-bold text-black tracking-tight mb-16 leading-[0.9]">
                                {content.trust.title}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {content.trust.items.map((item, i) => {
                                    const Icon = trustIcons[item.icon] || Shield
                                    return (
                                        <motion.div
                                            key={i}
                                            className="flex gap-10 p-12 rounded-[2.5rem] bg-white border border-black/5 hover:border-black/10 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                        >
                                            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-black/5 border border-black/10 flex items-center justify-center text-black">
                                                <Icon size={28} />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-black mb-4 tracking-tight">{item.title}</h3>
                                                <p className="text-zinc-500 text-base leading-relaxed font-medium">{item.body}</p>
                                            </div>
                                        </motion.div>
                                    )
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* 1.8 MCP Marketplace Section (Ecosystem Only) */}
                {topic === 'ecosystem' && content.marketplace && (
                    <section className="py-24 bg-white border-b border-black/5">
                        <div className="max-w-[1400px] mx-auto px-6">
                            <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4 font-mono">{content.marketplace.eyebrow}</div>
                            <h2 className="text-3xl font-bold text-black tracking-tight mb-16 leading-[0.9]">
                                {content.marketplace.title}
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                                {content.marketplace.categories.map((cat, i) => (
                                    <motion.div
                                        key={i}
                                        className="p-10 rounded-[2.5rem] bg-white border border-black/5 hover:border-black/10 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <h3 className="text-[10px] font-bold text-black/40 uppercase tracking-[0.2em] mb-10 pb-6 border-b border-black/5 font-mono">
                                            {cat.name}
                                        </h3>
                                        <ul className="space-y-4">
                                            {cat.items.map((item, j) => (
                                                <li key={j} className="flex items-center gap-4 text-zinc-500 text-sm font-medium">
                                                    <div className="w-1 h-1 rounded-full bg-black opacity-20" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* 2. Specialized Deep Dive Section (Dynamic) */}
                {renderSpecializedSection()}

                {/* 3. Logic / Details Grid */}
                {topic === 'ecosystem' && (
                    <section className="py-24 border-b border-black/5">
                        <div className="max-w-[1400px] mx-auto px-6">
                            <div className="mb-16 flex items-center justify-between">
                                <div>
                                    <div className="text-[10px] font-bold text-black/30 uppercase tracking-[0.2em] mb-4 font-mono">Protocol Depth</div>
                                    <h2 className="text-3xl font-bold text-black tracking-tight leading-[0.9]">{content.mcpArchitecture.title}</h2>
                                </div>
                                <div className="hidden md:flex gap-4">
                                    <span className="bg-black/5 text-black/60 px-6 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase border border-black/10 font-mono">Open Standard</span>
                                    <span className="bg-black text-white px-6 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase font-mono shadow-lg">VPC Native</span>
                                </div>
                            </div>
                            <div className="bg-white border border-black/5 rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.05)]">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
                                    <div>
                                        <p className="text-xl text-zinc-500 leading-relaxed font-medium mb-12">
                                            {content.mcpArchitecture.body}
                                        </p>
                                        <div className="flex flex-wrap gap-6">
                                            <div className="flex items-center gap-4 text-black text-[10px] font-bold uppercase tracking-[0.2em] opacity-60 font-mono">
                                                <Code size={18} /> Documentation Available
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        {content.mcpArchitecture.specs.map((spec, i) => (
                                            <div key={i} className="border border-black/5 rounded-2xl p-8 bg-black/[0.02] shadow-sm">
                                                <div className="text-[10px] font-bold text-black/20 uppercase tracking-[0.2em] mb-4 font-mono">{spec.label}</div>
                                                <div className="text-2xl font-bold text-black tracking-tight leading-[0.9]">{spec.value}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Footnote */}
                <div className="max-w-[1400px] mx-auto px-6">
                    <motion.div
                        className="py-24 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-10"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="text-[10px] font-bold text-black/20 uppercase tracking-[0.2em] font-mono">
                            Schrödinger's Choice: Order from Chaos
                        </div>
                        <div className="flex gap-6">
                            <div className="w-12 h-12 rounded-xl bg-black/5 border border-black/10 flex items-center justify-center text-black/40 hover:text-black transition-all cursor-pointer">
                                <Code size={20} />
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-black/5 border border-black/10 flex items-center justify-center text-black/40 hover:text-black transition-all cursor-pointer">
                                <Share2 size={20} />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </DocsLayout>
    )
}
