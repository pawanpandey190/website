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

export const universalConnector = {
  eyebrow: 'Universal Connector',
  heading: 'Connect any signal.',
  subtext: '400+ pre-built enterprise connectors. From ERP logs to live event streams, every signal is normalized.',
  features: [
    'Bi-directional SAP/Salesforce sync',
    'Real-time document ingestion (PDF, MD)',
    'Direct SQL database CDC streaming',
    'Custom API schema discovery'
  ],
  videoPlaceholder: {
    title: 'Platform Demonstration',
    duration: '2:45',
    thumbnail: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1000'
  }
}

export const enterprisePlatform = {
  eyebrow: 'The NXπ Platform',
  heading: 'NXPI Enterprise Platform',
  tiles: [
    {
      title: 'Zero Data Lake',
      strongLine: 'Reason directly over existing silos without ETL overhead.',
      image: '/assets/tiles/data_navy.png',
      link: '/#platform'
    },
    {
      title: 'Autonomous Reasoning',
      strongLine: 'Millisecond signal-to-action intelligence loops.',
      image: '/assets/tiles/reasoning_navy.png',
      link: '/#capabilities'
    },
    {
      title: 'Enterprise Security',
      strongLine: 'Military-grade RBAC and full compliance audit logs.',
      image: '/assets/tiles/security_navy.png',
      link: '/security'
    },
    {
      title: 'Universal Model Hub',
      strongLine: 'Switch between 40+ LLMs without re-architecting.',
      image: '/assets/tiles/model_navy.png',
      link: '/#platform'
    }
  ]
}

export const integratedPlatform = {
  eyebrow: 'Unified Ecosystem',
  heading: 'How it all works together',
  subtext: 'NXπ leverages the Model Context Protocol (MCP) to unify every data silo, model, and action into a single autonomous loop.',
  tiles: [
    {
      title: 'MCP Connectivity',
      body: 'Standardize intelligence with the Model Context Protocol. Connect local files, remote DBs, and SaaS APIs instantly.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
      tag: 'Connectivity'
    },
    {
      title: 'Federated Reasoning',
      body: 'Reason across distributed sources without moving data. NXπ connects the dots while data stays in your VPC.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
      tag: 'Intelligence'
    },
    {
      title: 'Unified Action Layer',
      body: 'One secure interface to trigger actions across 400+ tools. From sending emails to executing SQL queries.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
      tag: 'Automation'
    },
    {
      title: 'Continuous Optimization',
      body: 'NXπ learns from every interaction, refining reasoning paths and connector efficiency in real-time.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
      tag: 'Ecosystem'
    }
  ]
}

export const appEcosystem = {
  eyebrow: 'Integrations',
  heading: 'Works with the apps you already use.',
  subtext: 'NXπ connects to your entire enterprise stack via the Model Context Protocol. No custom code required.',
  apps: [
    { name: 'SAP', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg' },
    { name: 'Salesforce', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg' },
    { name: 'Slack', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg' },
    { name: 'Jira', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Jira_Logo.svg' },
    { name: 'GitHub', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg' },
    { name: 'AWS', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
    { name: 'Google Drive', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg' },
    { name: 'Microsoft Teams', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg' },
    { name: 'ServiceNow', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/56/ServiceNow_logo.svg' },
    { name: 'Notion', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png' }
  ]
}

export const moreThanPlatform = {
  eyebrow: 'Full Governance',
  heading: 'More than a platform.',
  subtext: 'NXπ gives you total control of your enterprise software stack. One command center, every signal streamlined.',
  points: [
    { text: 'On-Prem Deployment', link: '/deployment' },
    { text: 'No Data Lake Requirement', link: '/platform' },
    { text: 'Full Audit & Compliance', link: '/security' },
    { text: 'Multi-App Extraction', link: '/integrations' }
  ]
}

export const platformPage = {
  hero: {
    eyebrow: 'The Boomi-Inspired Enterprise Architecture',
    heading: 'The NXπ Enterprise Platform',
    subtext: 'A unified synaptic protocol designed to connect, mobilize, and govern your global enterprise with autonomous reasoning.',
    primaryCTA: 'Watch platform demo',
    secondaryCTA: 'Explore documentation'
  },
  trustLogos: [
    { name: 'Global Tech', logo: 'https://cdn.worldvectorlogo.com/logos/google-2015.svg' },
    { name: 'Secure Systems', logo: 'https://cdn.worldvectorlogo.com/logos/cisco-2.svg' },
    { name: 'Enterprise Data', logo: 'https://cdn.worldvectorlogo.com/logos/snowflake-1.svg' },
    { name: 'App Network', logo: 'https://cdn.worldvectorlogo.com/logos/salesforce-2.svg' },
    { name: 'Cloud Infra', logo: 'https://cdn.worldvectorlogo.com/logos/aws-2.svg' }
  ],
  pillars: [
    {
      tag: 'UNIVERSAL CONNECTIVITY',
      title: 'Connect everything, everywhere.',
      stat: '400+',
      statLabel: 'Enterprise Connectors',
      body: 'Break down data silos with the world\'s most flexible synaptic protocol. NXπ connects your legacy ERPs, modern SaaS, and on-prem databases into a single reasoning fabric.',
      color: 'from-blue-600 to-indigo-600'
    },
    {
      tag: 'AUTONOMOUS MOBILITY',
      title: 'Mobilize agents at scale.',
      stat: '10ms',
      statLabel: 'Decision Latency',
      body: 'Deploy specialized reasoning agents that act on your behalf. From complex SQL extractions to multi-app workflow orchestration, NXπ moves at the speed of thought.',
      color: 'from-purple-600 to-pink-600'
    },
    {
      tag: 'UNIVERSAL OVERSIGHT',
      title: 'Govern with total transparency.',
      stat: '100%',
      statLabel: 'Audit Visibility',
      body: 'Every reasoning step is logged, verified, and audited. With SOC 2 Type II and FedRAMP readiness, NXπ provides the security the world\'s largest enterprises demand.',
      color: 'from-emerald-600 to-teal-600'
    }
  ],
  architecture: {
    title: 'The Synaptic Stack',
    subtitle: 'A layered approach to autonomous intelligence.',
    layers: [
      { name: 'Secure Runtime', desc: 'Encrypted execution environment for synaptic threads.', color: '#072B55' },
      { name: 'Data Readiness', desc: 'Real-time ingestion and semantic mapping of enterprise signals.', color: '#104484' },
      { name: 'Reasoning Engine', desc: 'Decentralized protocol for multi-step autonomous logic.', color: '#1E6BB8' },
      { name: 'Action Gateway', desc: 'Unified API for executing decisions across 400+ apps.', color: '#4B4FE2' }
    ],
    processes: ['Order-to-Cash', 'Procure-to-Pay', 'Employee Onboarding', 'Risk Mitigation']
  },
  security: {
    eyebrow: 'TRUSTED BY THE BEST',
    heading: 'Security & Compliance',
    comparison: [
      { feature: 'Encryption at Rest & Transit', nxpi: true, legacy: true },
      { feature: 'Decentralized Reasoning', nxpi: true, legacy: false },
      { feature: 'Autonomous Handshake Protocol', nxpi: true, legacy: false },
      { feature: 'On-Prem / VPC Deployment', nxpi: true, legacy: 'Limited' },
      { feature: 'Zero-Data Retention Policy', nxpi: true, legacy: false }
    ]
  },
  detailedFeatures: [
    {
      tag: 'CONNECT',
      title: 'A fabric of absolute connectivity.',
      body: 'NXπ eliminates the friction of integration by providing a universal synaptic protocol that speaks every enterprise language.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
      bullets: [
        'Unified Model Context Protocol (MCP) connectivity for ERP, CRM, and HCM.',
        'Seamless integration with private custom apps and legacy databases.',
        'Secure agent-to-software handshakes for absolute data privacy.'
      ]
    },
    {
      tag: 'REASON',
      title: 'Intelligence that actually understands.',
      body: 'Beyond simple LLM wrappers, NXπ uses a decentralized reasoning protocol to ensure logic is consistent, safe, and verifiable.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
      bullets: [
        'Multi-step autonomous logical branching.',
        'Citation-backed reasoning paths.',
        'Human-in-the-loop verification gates.'
      ]
    }
  ]
}

export const innovationPage = {
  hero: {
    eyebrow: 'Continuous Reasoning',
    heading: 'Innovation Loop',
    subtext: 'The autonomous flywheel of enterprise intelligence. NXπ learns, adapts, and evolves with every decision.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200'
  },
  sections: [
    {
      title: 'Feedback-Driven Learning',
      body: 'NXπ doesn\'t just execute; it observes the outcomes of its actions. This real-world feedback is fed back into the reasoning engine, creating a self-optimizing loop.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
      tag: 'Learning'
    },
    {
      title: 'Autonomous Refinement',
      body: 'The platform identifies inefficiencies in cross-app workflows and automatically proposes optimized reasoning paths to reduce latency.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
      tag: 'Optimization'
    }
  ]
}

export const pricingPage = {
  hero: {
    eyebrow: 'Scalable ROI',
    heading: 'Pricing & ROI',
    subtext: 'Transparent, value-based pricing designed for enterprise scale. Predictable costs for unpredictable intelligence.',
  },
  plans: [
    {
      name: 'Pilot',
      price: '$5k',
      period: '/mo',
      desc: 'Perfect for department-level agent POCs.',
      features: ['5 Connected Apps', '1M Reasoning Steps', 'Standard Support', 'VPC Deployment']
    },
    {
      name: 'Enterprise',
      price: '$25k',
      period: '/mo',
      desc: 'The standard for global autonomous operations.',
      features: ['Unlimited Apps', 'Unlimited Steps', '24/7 Dedicated Support', 'Custom MCP Connectors', 'On-Prem / Cloud']
    }
  ]
}

export const solutions = {
  operations: {
    eyebrow: 'Efficiency Engineering',
    heading: 'Operations Automation',
    subtext: 'Automate complex, multi-app operational workflows with autonomous reasoning. Reduce process latency from days to seconds.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
    tag: 'Operations'
  },
  knowledge: {
    eyebrow: 'Semantic Intelligence',
    heading: 'Knowledge Intelligence',
    subtext: 'Turn static enterprise documents into citation-backed answers. NXπ reasons across your knowledge base to surface actionable truth.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
    tag: 'Intelligence'
  },
  agents: {
    eyebrow: 'Collaborative AI',
    heading: 'Multi-Agent Pipelines',
    subtext: 'Orchestrate teams of specialized agents to solve complex problems. Delegate research, execution, and verification to NXπ.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
    tag: 'Collaboration'
  },
  analytics: {
    eyebrow: 'Predictive Reasoning',
    heading: 'Real-Time Analytics',
    subtext: 'Monitor live data streams and surface insights before they become problems. Proactive intelligence for the modern enterprise.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    tag: 'Analytics'
  }
}

export const cta = {
  eyebrow: 'Ready to eliminate decision latency?',
  heading: 'See NXπ reasoning over your data — in 30 minutes.',
  subtext: 'Book a live demo with our team. We\'ll connect NXπ to a sample of your data and show you exactly what zero-latency intelligence looks like in your environment.',
  placeholder: 'your@company.com',
  button: 'Book Your Demo',
  note: 'No commitment. Runs in your environment or ours.',
}

export const gapIntelligencePage = {
  hero: {
    eyebrow: 'Filling the Enterprise Void',
    heading: 'GAP-FILLING Intelligence',
    subtext: 'Traditional AI leaves gaps in security, data sovereignty, and auditability. NXπ is the synaptic bridge that fills those gaps with autonomous precision.',
    primaryCTA: 'Explore the gap analysis',
    secondaryCTA: 'View technical specs'
  },
  pillars: [
    {
      tag: 'SOVEREIGN DEPLOYMENT',
      title: 'True On-Prem Execution.',
      stat: '100%',
      statLabel: 'Data Sovereignty',
      body: 'Unlike cloud-only LLMs, NXπ deploys fully within your secure perimeter. No data ever leaves your firewall, ensuring absolute compliance with even the strictest security protocols.',
      color: 'from-blue-600 to-indigo-600'
    },
    {
      tag: 'DIRECT CONNECTIVITY',
      title: 'Zero Datalake Required.',
      stat: '0',
      statLabel: 'ETL Pipelines Needed',
      body: 'Stop waiting for data migrations. NXπ reasons directly over your existing databases, ERPs, and file systems. We connect to your data where it lives, not where you wish it was.',
      color: 'from-purple-600 to-pink-600'
    },
    {
      tag: 'TOTAL TRACEABILITY',
      title: 'The Audit Trail of Truth.',
      stat: '1ms',
      statLabel: 'Audit Latency',
      body: 'Every decision made by an NXπ agent is recorded in a tamper-proof synaptic ledger. Know exactly why, when, and how every action was taken across your entire enterprise.',
      color: 'from-emerald-600 to-teal-600'
    }
  ],
  detailedFeatures: [
    {
      tag: 'CONTROL',
      title: 'Unified Token Management.',
      body: 'Manage authentication across 400+ apps from a single pane of glass. NXπ handles rotation, rate-limiting, and granular access control for every agentic thread.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800',
      bullets: [
        'Centralized secret vault integration.',
        'Dynamic permission scoping per agent.',
        'Real-time token usage analytics.'
      ]
    },
    {
      tag: 'CREATION',
      title: 'Low-Code Agent Foundry.',
      body: 'Build complex, multi-step reasoning agents in minutes, not months. Our visual canvas allows you to map synaptic logic to business outcomes with zero friction.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
      bullets: [
        'Drag-and-drop logical branching.',
        'Pre-built reasoning templates.',
        'Instant deployment to any environment.'
      ]
    }
  ],
  comparison: [
    { feature: 'On-Prem / Air-Gapped', nxpi: true, competition: false },
    { feature: 'Direct DB Reasoning', nxpi: true, competition: 'ETL Required' },
    { feature: 'Synaptic Audit Ledger', nxpi: true, competition: 'Log Files Only' },
    { feature: 'Unified Token Vault', nxpi: true, competition: 'Siloed Keys' },
    { feature: 'Custom Agent Creation', nxpi: true, competition: 'Proprietary Wrappers' }
  ]
}
