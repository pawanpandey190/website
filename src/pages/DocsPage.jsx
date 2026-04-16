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
                <section className="py-24 border-t border-white/5 bg-navy/50">
                    <div className="max-w-7xl mx-auto px-6">
                        <motion.div
                            className="max-w-4xl mb-16"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-3 text-gold mb-6">
                                <Share2 size={20} />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{data.title}</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                                Universal Bridging <br />
                                Standardized Connectivity.
                            </h2>
                            <p className="text-xl text-g400 leading-relaxed font-light mb-12">
                                {data.body}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {data.steps.map((step, i) => (
                                    <div key={i} className="bg-white/[0.03] border border-white/5 p-6 rounded-2xl relative group hover:bg-white/[0.05] transition-colors">
                                        <div className="w-8 h-8 rounded-full bg-navy border border-white/10 flex items-center justify-center text-[10px] font-black text-white mb-4 group-hover:border-gold/50 transition-colors">
                                            0{i + 1}
                                        </div>
                                        <h3 className="text-sm font-bold text-white mb-2">{step.title}</h3>
                                        <p className="text-xs text-g400 leading-relaxed">{step.desc}</p>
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
                <section className="py-24 border-t border-white/5">
                    <div className="max-w-7xl mx-auto px-6">
                        <motion.div
                            className="max-w-4xl mb-16"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-3 text-gold mb-6">
                                <Globe size={20} />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{data.title}</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                                Bridging the <br />
                                Air-Gapped Gap.
                            </h2>
                            <p className="text-xl text-g400 leading-relaxed font-light mb-12">
                                {data.body}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {data.features.map((item, i) => (
                                    <div key={i} className="bg-navy2/50 border border-white/5 p-6 rounded-xl group hover:border-blue/30 transition-colors">
                                        <div className="text-[10px] font-bold text-g500 uppercase tracking-widest mb-3">{item.label}</div>
                                        <p className="text-xs text-g400 leading-relaxed">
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
                <section className="py-24 border-t border-white/5">
                    <div className="max-w-7xl mx-auto px-6">
                        <motion.div
                            className="max-w-4xl"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-3 text-gold mb-6">
                                <Shield size={20} />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{data.title}</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                                Built for the most <br />
                                Regulated Enterprise.
                            </h2>
                            <p className="text-xl text-g400 leading-relaxed font-light mb-12">
                                {data.body}
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {data.metrics.map((item, i) => (
                                    <div key={i} className="bg-navy2/50 border border-white/5 p-4 rounded-xl">
                                        <div className="text-[10px] font-bold text-g500 uppercase tracking-widest mb-1">{item.label}</div>
                                        <div className="text-sm font-bold text-white flex items-center gap-2">
                                            <CheckCircle2 size={12} className="text-gold" />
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
            <div className="">
                {/* Hero Section */}
                <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
                    <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                    <div className="absolute" style={{ width: '800px', height: '800px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(147,51,234,0.12) 0%, transparent 65%)', top: '-100px', left: '50%', transform: 'translateX(-50%)' }} />

                    <div className="relative z-10 max-w-7xl mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="section-eyebrow mb-6 block tracking-[0.3em]">{content.eyebrow}</span>
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-8 tracking-tight break-words">
                                {content.headline}
                            </h1>
                            <p className="text-lg md:text-xl text-g400 leading-relaxed max-w-4xl border-l-2 border-purple/30 pl-6">
                                {content.introduction}
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* 1. Core Capabilities Grid */}
                <section className="py-24 bg-navy2 border-y border-white/5">
                    <div className="max-w-7xl mx-auto px-6">
                        <span className="section-eyebrow mb-2 block">Technical Pillars</span>
                        <h2 className="text-3xl font-black text-white uppercase tracking-tight mb-8">
                            Core Specifications
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {items.map((item, i) => (
                                <motion.div
                                    key={i}
                                    className="bg-navy3 border border-white/8 rounded-xl p-6 relative overflow-hidden group h-full"
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.08 }}
                                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                                >
                                    <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: item.color || '#3B82F6' }} />
                                    <div className="text-2xl font-black mb-3 opacity-20 leading-none" style={{ color: item.color || '#3B82F6' }}>
                                        {item.num}
                                    </div>
                                    <h3 className="text-sm font-bold text-white mb-2">{item.title || item.name || item.type}</h3>
                                    <p className="text-g400 text-xs leading-relaxed">{item.body || item.detail || item.desc}</p>

                                    <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-gold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0">
                                        Explore <ArrowRight size={10} />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 1.5 Built For Section (Foundations Only) */}
                {topic === 'foundations' && content.audience && (
                    <section className="py-24 bg-navy border-b border-white/5">
                        <div className="max-w-7xl mx-auto px-6">
                            <span className="section-eyebrow mb-2 block">{content.audience.eyebrow}</span>
                            <h2 className="text-3xl font-black text-white tracking-tight mb-12">
                                {content.audience.title}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {content.audience.items.map((item, i) => {
                                    const Icon = audienceIcons[item.icon] || Users
                                    return (
                                        <motion.div
                                            key={i}
                                            className="flex gap-6 p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                        >
                                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                                                <Icon size={24} />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                                                <p className="text-g400 leading-relaxed">{item.body}</p>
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
                    <section className="py-24 bg-navy2 overflow-hidden border-b border-white/5">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                                <div className="max-w-2xl">
                                    <span className="section-eyebrow mb-2 block">{content.roadmap.eyebrow}</span>
                                    <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
                                        {content.roadmap.title}
                                    </h2>
                                </div>
                                <div className="text-g500 text-xs font-bold tracking-widest uppercase">
                                    4-Phase Implementation
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
                                {content.roadmap.items.map((item, i) => {
                                    const Icon = roadmapIcons[item.icon] || Zap
                                    return (
                                        <motion.div
                                            key={i}
                                            className="bg-navy p-8 relative group"
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                        >
                                            <div className="absolute top-8 right-8 text-4xl font-black opacity-5 group-hover:opacity-10 transition-opacity">
                                                {item.num}
                                            </div>
                                            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-6 group-hover:text-gold group-hover:border-gold/30 transition-all duration-300">
                                                <Icon size={22} />
                                            </div>
                                            <h3 className="text-sm font-bold text-white mb-4 tracking-tight">{item.title}</h3>
                                            <p className="text-g400 text-xs leading-relaxed">{item.body}</p>
                                        </motion.div>
                                    )
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* 1.9 Trust Foundation Section (Foundations Only) */}
                {topic === 'foundations' && content.trust && (
                    <section className="py-24 bg-navy border-b border-white/5">
                        <div className="max-w-7xl mx-auto px-6">
                            <span className="section-eyebrow mb-2 block">{content.trust.eyebrow}</span>
                            <h2 className="text-3xl font-black text-white uppercase tracking-tight mb-12">
                                {content.trust.title}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {content.trust.items.map((item, i) => {
                                    const Icon = trustIcons[item.icon] || Shield
                                    return (
                                        <motion.div
                                            key={i}
                                            className="flex gap-6 p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                        >
                                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue/10 border border-blue/20 flex items-center justify-center text-blue">
                                                <Icon size={24} />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                                                <p className="text-g400 leading-relaxed">{item.body}</p>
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
                    <section className="py-24 bg-navy border-b border-white/5">
                        <div className="max-w-7xl mx-auto px-6">
                            <span className="section-eyebrow mb-2 block">{content.marketplace.eyebrow}</span>
                            <h2 className="text-3xl font-black text-white uppercase tracking-tight mb-12">
                                {content.marketplace.title}
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {content.marketplace.categories.map((cat, i) => (
                                    <motion.div
                                        key={i}
                                        className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <h3 className="text-sm font-bold text-gold uppercase tracking-widest mb-6 pb-4 border-b border-white/5">
                                            {cat.name}
                                        </h3>
                                        <ul className="space-y-3">
                                            {cat.items.map((item, j) => (
                                                <li key={j} className="flex items-center gap-3 text-g400 text-xs">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-blue/40" />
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
                    <section className="py-24 bg-navy2 border-y border-white/5">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="mb-12 flex items-center justify-between">
                                <div>
                                    <span className="section-eyebrow mb-2 block">Protocol Depth</span>
                                    <h2 className="text-3xl font-black text-white uppercase tracking-tight">{content.mcpArchitecture.title}</h2>
                                </div>
                                <div className="hidden md:flex gap-2">
                                    <span className="bg-gold/10 text-gold px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border border-gold/20">Open Standard</span>
                                    <span className="bg-blue/10 text-blue px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border border-blue/20">VPC Native</span>
                                </div>
                            </div>
                            <div className="bg-navy3 border border-white/8 rounded-2xl p-8 md:p-12 relative overflow-hidden">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                                    <div>
                                        <p className="text-lg text-g400 leading-relaxed mb-8">
                                            {content.mcpArchitecture.body}
                                        </p>
                                        <div className="flex flex-wrap gap-4">
                                            <div className="flex items-center gap-2 text-gold font-bold text-xs uppercase tracking-widest">
                                                <Code size={14} /> Documentation Available
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        {content.mcpArchitecture.specs.map((spec, i) => (
                                            <div key={i} className="border border-white/10 rounded-xl p-6 bg-navy2/30">
                                                <div className="text-[10px] font-bold text-g500 uppercase tracking-widest mb-1">{spec.label}</div>
                                                <div className="text-lg font-black text-white">{spec.value}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Footnote */}
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        className="mt-24 pb-20 pt-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="text-[10px] font-bold text-g500 uppercase tracking-widest">
                            Schrödinger's Choice: Order from Chaos
                        </div>
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-g500 hover:text-white transition-colors cursor-pointer">
                                <Code size={14} />
                            </div>
                            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-g500 hover:text-white transition-colors cursor-pointer">
                                <Share2 size={14} />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </DocsLayout>
    )
}
