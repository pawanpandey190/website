// All website copy is grounded in NEOGEN-PLATFORM-OVERVIEW.md + NXPi_Brochure_v4.html
// No placeholder or generic AI content.

export const hero = {
  eyebrow: 'Enterprise AI Platform',
  headline: 'Zero-Latency\nIntelligence\nfor the Enterprise',
  subtext:
    'NXπ eliminates decision latency by replacing manual data correlation with a continuous AI reasoning loop — connecting every signal to a prescriptive action in milliseconds.',
  cta_primary: 'Request a Demo',
  cta_secondary: 'Explore the Platform',
  stats: [
    { number: '40+', label: 'AI Models' },
    { number: '10', label: 'LLM Providers' },
    { number: '17', label: 'Feature Modules' },
    { number: '114+', label: 'API Endpoints' },
  ],
}

export const problem = {
  eyebrow: 'The Problem',
  heading: 'Enterprises are drowning in data — but starving for decisions',
  subtext:
    'The gap between signal and action costs enterprises hours, not milliseconds. Every minute of decision latency is competitive ground lost.',
  pains: [
    {
      title: 'Fragmented Data Systems',
      body: 'Data lives in silos — CRMs, ERPs, logs, documents — with no unified layer to connect signals across sources.',
      stat: '73%',
      statLabel: 'of enterprise data is unstructured and unanalyzed',
      color: 'red',
    },
    {
      title: 'Manual Analysis & Correlation',
      body: 'Analysts spend hours extracting, cleaning, and correlating data before any insight reaches a decision-maker.',
      stat: '4.5hrs',
      statLabel: 'average time from signal to insight in traditional workflows',
      color: 'orange',
    },
    {
      title: 'Disconnected AI Tools',
      body: 'Point AI solutions don\'t talk to each other. Each adds a new workflow, a new vendor, and a new integration burden.',
      stat: '6+',
      statLabel: 'separate AI tools the average enterprise manages in parallel',
      color: 'yellow',
    },
  ],
}

export const solution = {
  eyebrow: 'The Solution',
  heading: 'One continuous intelligence loop. From raw data to precise action.',
  subtext:
    'NXπ replaces your fragmented AI stack with a single, self-reinforcing intelligence layer that ingests any data source, reasons across all of it, and delivers prescriptive actions — automatically.',
  steps: [
    {
      id: '01',
      label: 'Data',
      title: 'Ingest Everything',
      body: 'Connect structured data, unstructured documents, APIs, and live event streams. NXπ normalizes every format into a unified intelligence context.',
    },
    {
      id: '02',
      label: 'Intelligence',
      title: 'Reason Across Context',
      body: 'A hybrid RAG pipeline embeds, indexes, and retrieves knowledge. LLMs — your choice of 40+ models — reason over the full context without hallucination.',
    },
    {
      id: '03',
      label: 'Decision',
      title: 'Surface Precise Insights',
      body: 'Predictive and prescriptive outputs are scoped to the decision at hand — not generic summaries. Every insight is traceable to its source.',
    },
    {
      id: '04',
      label: 'Action',
      title: 'Automate the Response',
      body: 'Visual workflows trigger downstream actions — notifications, API calls, agent handoffs — without writing code. Intelligence becomes operation.',
    },
  ],
}

export const platform = {
  eyebrow: 'NEOGEN Architecture',
  heading: 'Five layers. One unified platform.',
  subtext:
    'NEOGEN is the enterprise-grade backbone of NXπ. Built for the demands of real production workloads: self-hostable, multi-tenant, compliance-ready.',
  layers: [
    {
      name: 'Experience Layer',
      desc: 'Conversational UI, visual analytics dashboards, and workflow canvas — the interface through which teams interact with intelligence.',
      tech: ['Next.js 16', 'React 19', 'Framer Motion', 'XYFlow'],
      color: 'purple',
    },
    {
      name: 'Decision Layer',
      desc: 'Predictive insights, prescriptive recommendations, and automated action triggers based on AI reasoning results.',
      tech: ['Agent Engine', 'Workflow Orchestrator', 'Cron Scheduler', 'Webhooks'],
      color: 'gold',
    },
    {
      name: 'Processing Layer',
      desc: 'Real-time event processing, AI pipeline execution, pattern detection, and multi-agent orchestration.',
      tech: ['Vercel AI SDK 6', 'MCP SDK 1.22', 'Tool Kit', 'Multi-Agent'],
      color: 'cyan',
    },
    {
      name: 'Intelligence Layer',
      desc: 'LLMs, NLP engines, embeddings, vector search, and knowledge graphs — reasoning over organizational context at scale.',
      tech: ['10 LLM Providers', 'pgvector', 'Hybrid RAG', 'Cohere Rerank'],
      color: 'teal',
    },
    {
      name: 'Data Layer',
      desc: 'Structured + unstructured ingestion, streaming pipelines, and connectors to enterprise APIs, logs, and document stores.',
      tech: ['PostgreSQL', 'Drizzle ORM', 'S3/Vercel Blob', 'Redis Cache'],
      color: 'blue',
    },
  ],
}

export const capabilities = [
  {
    icon: '🧠',
    title: 'Universal LLM Hub',
    body: 'Switch between GPT-4.1, Claude Sonnet, Gemini 2.5 Pro, Grok-4, and 36+ other models mid-session. No lock-in — model selection follows the task, not the contract.',
    tags: ['10 Providers', '40+ Models', 'Custom Endpoints', 'Fallback Logic'],
    gradient: 'from-violet-500 to-purL',
  },
  {
    icon: '🔀',
    title: 'Visual Workflow Builder',
    body: 'Compose multi-step AI pipelines on a drag-and-drop canvas. 9 node types — LLM, Tool, Condition, HTTP, Agent — connected in a DAG with full version history and execution logs.',
    tags: ['No-Code', '9 Node Types', 'DAG Execution', 'Version History'],
    gradient: 'from-purL to-cyanL',
  },
  {
    icon: '📚',
    title: 'Hybrid RAG Engine',
    body: 'Ground every AI response in your organizational knowledge. Hybrid vector + full-text retrieval with optional Cohere reranking ensures precision — not hallucination.',
    tags: ['pgvector', 'Full-Text Search', 'Cohere Rerank', 'Per-Thread Scoping'],
    gradient: 'from-cyan to-teal',
  },
  {
    icon: '🤖',
    title: 'Custom AI Agents',
    body: 'Package any LLM with a system prompt, tool set, and knowledge base. Publish to a shared marketplace. Invoke agents from workflows or as sub-tasks in multi-agent pipelines.',
    tags: ['Marketplace', 'Multi-Agent', 'AI-Assisted Creation', 'Import/Export'],
    gradient: 'from-teal to-cyan',
  },
  {
    icon: '🔌',
    title: 'MCP Ecosystem',
    body: 'NEOGEN is a first-class MCP host. Connect any MCP server via SSE, stdio, or WebSocket. OAuth support, health monitoring, and per-user access control included.',
    tags: ['Any MCP Server', 'OAuth', 'Health Monitor', 'Per-User ACL'],
    gradient: 'from-gold to-orange-400',
  },
  {
    icon: '🛡️',
    title: 'Enterprise Governance',
    body: 'True multi-tenancy with RBAC (Admin/Editor/User), per-user model and tool access lists, token quotas, audit logs, compliance dashboard, and label-based policy groups.',
    tags: ['RBAC', 'Audit Logs', 'Token Quotas', 'Compliance Dashboard'],
    gradient: 'from-red-500 to-orange-500',
  },
]

export const useCases = [
  {
    label: 'Operations Automation',
    title: 'Automate complex operational workflows without writing code',
    body: 'Connect your ERP, ticketing system, and communication tools. Use the visual workflow builder to create AI-driven automation: classify incidents, route to the right team, generate response drafts — all triggered by a webhook.',
    outcomes: ['90% reduction in manual triage time', 'Consistent decision quality across all shifts', 'Full audit trail on every automated action'],
    workflow: ['Webhook Trigger', 'LLM Classification', 'Condition Branch', 'HTTP Notify', 'Agent Draft'],
  },
  {
    label: 'Knowledge Intelligence',
    title: 'Turn your document library into an intelligent Q&A system',
    body: 'Ingest PDFs, Markdown docs, internal wikis, and data exports into the RAG knowledge base. Deploy a custom agent that answers questions with source citations — grounded in your actual documentation, not training data.',
    outcomes: ['Instant answers from 10,000+ page document libraries', 'Source-cited responses eliminate hallucination risk', 'Per-department knowledge scoping with RBAC'],
    workflow: ['Document Upload', 'Parse & Chunk', 'Embed & Index', 'Hybrid Retrieve', 'Cite & Answer'],
  },
  {
    label: 'Multi-Agent Pipelines',
    title: 'Delegate complex research tasks to specialized agent teams',
    body: 'Compose multi-agent pipelines where a coordinator agent breaks a task into sub-tasks, dispatches to specialist agents, aggregates results, and synthesizes a final structured output — tracked with full token accounting.',
    outcomes: ['Complex research completed in seconds', 'Parallel agent execution reduces latency', 'Full run history with per-step token costs'],
    workflow: ['Orchestrator Agent', 'Research Agent', 'Analysis Agent', 'Synthesis Agent', 'Structured Output'],
  },
  {
    label: 'Real-Time Analytics',
    title: 'Surface insights from live data streams as they happen',
    body: 'Use cron-scheduled AI jobs and webhook-driven triggers to continuously analyze incoming data. Built-in visualization tools generate charts and tables directly in the chat interface — no BI tool required.',
    outcomes: ['Live anomaly detection on production metrics', 'AI-generated charts from natural language queries', 'Scheduled briefings delivered to Slack or email'],
    workflow: ['Data Stream', 'Cron Trigger', 'LLM Analysis', 'Chart Generation', 'Delivery'],
  },
]

export const howItWorks = {
  eyebrow: 'How It Works',
  heading: 'From raw document to grounded answer in 8 precise steps',
  subtext: 'The NEOGEN RAG pipeline is not a black box. Every step is tracked, auditable, and configurable.',
  steps: [
    { num: 1, name: 'Ingest', desc: 'Upload PDF, Markdown, TXT via UI or API' },
    { num: 2, name: 'Parse', desc: 'Format-specific parsers extract clean text' },
    { num: 3, name: 'Chunk', desc: 'Semantic chunking preserves document structure' },
    { num: 4, name: 'Embed', desc: 'OpenAI text-embedding-3-small generates vectors' },
    { num: 5, name: 'Index', desc: 'pgvector + tsvector dual index for hybrid search' },
    { num: 6, name: 'Retrieve', desc: 'Vector similarity + full-text matching combined' },
    { num: 7, name: 'Rerank', desc: 'Cohere reranker optimizes result precision' },
    { num: 8, name: 'Inject', desc: 'Chunks injected into LLM context window' },
  ],
}

export const testimonials = [
  {
    quote: 'We replaced three separate AI tools with NXπ. The workflow builder alone saved our ops team 20 hours a week — and the audit logs finally gave compliance what they\'d been asking for since 2022.',
    name: 'Sarah Chen',
    role: 'CIO, Global Logistics Enterprise',
    initials: 'SC',
    color: '#6D28D9',
  },
  {
    quote: 'Switching models mid-session is something I didn\'t know I needed until I had it. We use Claude for reasoning-heavy tasks and Gemini Flash for high-volume classification. No re-architecture needed.',
    name: 'Marcus Webb',
    role: 'Head of Data Engineering, Financial Services',
    initials: 'MW',
    color: '#0891B2',
  },
  {
    quote: 'The RAG knowledge base ingested our entire 8,000-page policy library in under an hour. Our support agents now get cited answers in seconds instead of searching for 10 minutes.',
    name: 'Priya Nair',
    role: 'Director of Operations, Healthcare Platform',
    initials: 'PN',
    color: '#059669',
  },
]

export const pricing = [
  {
    tier: 'Starter',
    price: '$499',
    period: '/month',
    desc: 'For teams beginning their enterprise AI transformation journey.',
    features: [
      '5 LLM providers included',
      'Up to 10 custom agents',
      'Visual workflow builder',
      'RAG knowledge base (10GB)',
      '3 user seats',
      'Community MCP servers',
      'Email support',
    ],
    cta: 'Start Free Trial',
    highlight: false,
  },
  {
    tier: 'Enterprise',
    price: '$2,499',
    period: '/month',
    desc: 'For organizations running AI at scale across multiple teams.',
    features: [
      'All 10 LLM providers + custom endpoints',
      'Unlimited agents & workflows',
      'Multi-agent orchestration',
      'RAG knowledge base (100GB)',
      'Unlimited user seats',
      'Full MCP ecosystem + OAuth',
      'RBAC + audit logs + compliance dashboard',
      'Token quotas & rate limiting',
      'Priority support + SLA',
    ],
    cta: 'Request Demo',
    highlight: true,
  },
  {
    tier: 'Custom',
    price: 'Talk to us',
    period: '',
    desc: 'Self-hosted deployment with full control over data, models, and infrastructure.',
    features: [
      'Self-hosted or private cloud',
      'Custom LLM integrations (vLLM, Azure OpenAI)',
      'Dedicated MCP infrastructure',
      'White-label options',
      'Enterprise SSO / SAML',
      'Dedicated implementation engineer',
      'Custom SLA + 24/7 support',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
]

export const cta = {
  eyebrow: 'Ready to eliminate decision latency?',
  heading: 'See NXπ reasoning over your data — in 30 minutes.',
  subtext: 'Book a live demo with our team. We\'ll connect NXπ to a sample of your data and show you exactly what zero-latency intelligence looks like in your environment.',
  placeholder: 'your@company.com',
  button: 'Book Your Demo',
  note: 'No commitment. Runs in your environment or ours.',
}
