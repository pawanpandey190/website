// All website copy is grounded in NEOGEN-PLATFORM-OVERVIEW.md + NXPi_Brochure_v4.html
// No placeholder or generic AI content.

export const hero = {
  eyebrow: 'Enterprise AI Platform',
  headline: 'Zero-Latency\nIntelligence\nfor the Enterprise',
  subtext:
    'NXπ eliminates decision latency by replacing manual data correlation with a continuous AI reasoning loop — connecting every signal to a prescriptive action in milliseconds.',
  cta_primary: 'Request a Demo',
  cta_secondary: 'Request a Demo',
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

export const decisionLatency = {
  eyebrow: 'STRATEGIC AGILITY',
  heading: 'Zero-Latency Decisions for the C-Suite',
  subtext: 'Eliminate the weeks of data correlation, meeting cycles, and manual reporting. NXπ delivers continuous intelligence, turning months of deliberation into seconds of action.',
  roles: [
    {
      role: 'CEO',
      title: 'Global Pivot Velocity',
      desc: 'Real-time visibility into market shifts and operational throughput allows for strategic adjustments in hours, not quarters.',
      impact: '10x Faster Strategy',
      icon: 'Globe',
      image: '/images/roles/ceo.png'
    },
    {
      role: 'CFO',
      title: 'Autonomous Margin Discipline',
      desc: 'Predictive cash flow and automated reconciliation ensure margin integrity without manual oversight.',
      impact: '90% Less Audit Prep',
      icon: 'PieChart',
      image: '/images/roles/cfo.png'
    },
    {
      role: 'CIO',
      title: 'Unified Stack Governance',
      desc: 'Connect 400+ apps into a single reasoning fabric with zero data lake overhead and absolute security.',
      impact: 'Zero Integration Debt',
      icon: 'Cpu',
      image: '/images/roles/cio.png'
    }
  ],
  stats: [
    { label: 'Traditional Decision Cycle', value: '3-6 Weeks', color: 'text-black/30' },
    { label: 'NXπ Autonomous Reasoning', value: '10ms - 2s', color: 'text-[var(--color-primary)]' }
  ]
}

export const ceoVision = {
  eyebrow: 'BUILT FOR THE VISIONARY',
  heading: 'Built for the C-suite pioneering the AI-driven enterprise.',
  subtext: 'Transition from manual oversight to autonomous foresight.',
  points: [
    { title: 'Strategic Velocity' },
    { title: 'Unfettered Governance' },
    { title: 'Economic Multiplier' }
  ],
  images: {
    composite: '/images/ceo-dual-vision.png'
  }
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
    title: 'NEOGEN Architecture',
    subtitle: 'Five layers. One unified platform. NEOGEN is the enterprise-grade backbone of NXπ, built for the demands of real production workloads.',
    layers: [
      { 
        name: 'Experience Layer', 
        desc: 'Conversational UI, visual analytics dashboards, and workflow canvas — the interface through which teams interact with intelligence.',
        tech: ['Next.js 16', 'React 19', 'Framer Motion', 'XYFlow']
      },
      { 
        name: 'Decision Layer', 
        desc: 'Predictive insights, prescriptive recommendations, and automated action triggers based on AI reasoning results.',
        tech: ['Agent Engine', 'Workflow Orchestrator', 'Cron Scheduler', 'Webhooks']
      },
      { 
        name: 'Processing Layer', 
        desc: 'Real-time event processing, AI pipeline execution, pattern detection, and multi-agent orchestration.',
        tech: ['Vercel AI SDK 6', 'MCP SDK 1.22', 'Tool Kit', 'Multi-Agent']
      },
      { 
        name: 'Intelligence Layer', 
        desc: 'LLMs, NLP engines, embeddings, vector search, and knowledge graphs — reasoning over organizational context at scale.',
        tech: ['10 LLM Providers', 'pgvector', 'Hybrid RAG', 'Cohere Rerank']
      },
      { 
        name: 'Data Layer', 
        desc: 'Structured + unstructured ingestion, streaming pipelines, and connectors to enterprise APIs, logs, and document stores.',
        tech: ['PostgreSQL', 'Drizzle ORM', 'S3/Vercel Blob', 'Redis Cache']
      }
    ]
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
  finance: {
    hero: {
      eyebrow: 'ZERO-LATENCY FINANCE',
      heading: 'Synaptic Intelligence for the Office of the CFO',
      subtext: 'Eliminate the gap between financial signals and strategic action. NXπ unifies SAP, Oracle, and Salesforce into a single reasoning fabric, reducing decision latency from weeks to milliseconds.',
      primaryCTA: 'Accelerate Finance',
      secondaryCTA: 'View SAP Synaptic Link'
    },
    proofPoints: [
      { number: '90%', label: 'Closing Acceleration', icon: 'zap' },
      { number: '100%', label: 'Audit Traceability', icon: 'shield' },
      { number: 'Live', label: 'Cash Flow Visibility', icon: 'activity' },
      { number: 'Zero', label: 'Manual Reconciliation', icon: 'tool' }
    ],
    capabilities: [
      {
        tag: 'ERP SYNAPTIC LINK',
        title: 'Unified SAP & Oracle Logic',
        body: 'Connect directly to your ERP core without complex ETL. NXπ reasons across GL, AP, and AR tables in real-time, delivering prescriptive insights directly to the executive dashboard.',
        stat: 'Zero',
        statLabel: 'Integration Debt',
        color: 'from-blue-600 to-indigo-600'
      },
      {
        tag: 'AUTONOMOUS CLOSING',
        title: 'Continuous Virtual Close',
        body: 'Replace the month-end crunch with a continuous intelligence loop. AI agents autonomously reconcile accounts and flag anomalies as they happen, ensuring audit-ready books 24/7.',
        stat: '10x',
        statLabel: 'Faster Close',
        color: 'from-purple-600 to-pink-600'
      },
      {
        tag: 'PRESCRIPTIVE LIQUIDITY',
        title: 'Intelligent Treasury',
        body: 'Optimize working capital with autonomous cash flow forecasting. NXπ analyzes cross-enterprise signals to prescribe exact treasury actions that maximize liquidity and yield.',
        stat: '15%',
        statLabel: 'Liquidity Lift',
        color: 'from-emerald-600 to-teal-600'
      }
    ],
    comparison: {
      title: 'Finance Intelligence Comparison',
      subtitle: 'NXπ vs. Legacy ERP Wrappers',
      headers: ['Feature', 'Legacy RPA', 'Point AI Tools', 'NXπ Finance'],
      rows: [
        { feature: 'ERP Connectivity', sap: 'Fragile APIs', sf: 'Batch Sync', nxpi: 'Synaptic Link' },
        { feature: 'Reasoning', sap: 'Rule-based', sf: 'Isolated', nxpi: 'Cross-Silo' },
        { feature: 'Decision Latency', sap: 'Days/Weeks', sf: 'Hours', nxpi: 'Milliseconds' }
      ]
    },
    useCaseSectionHeading: 'Eliminate Financial Latency. Accelerate Capital Velocity.',
    useCases: [
      {
        industry: 'Procure-to-Pay',
        title: 'Autonomous P2P',
        body: 'Automate the entire procurement lifecycle. From risk-adjusted vendor selection to autonomous invoice matching and payment optimization.',
        icon: 'credit-card',
        image: '/images/finance/p2p.png'
      },
      {
        industry: 'Order-to-Cash',
        title: 'Revenue Acceleration',
        body: 'Synchronize sales and finance silos. Accelerate revenue recognition and optimize collection strategies using real-time customer behavior signals.',
        icon: 'currency',
        image: '/images/finance/o2c.png'
      },
      {
        industry: 'Audit & Tax',
        title: 'Continuous Compliance',
        body: 'Ensure absolute regulatory integrity. AI agents monitor every transaction against global tax laws and internal policies with full traceability.',
        icon: 'shield',
        image: '/images/finance/audit.png'
      },
      {
        industry: 'Regulatory',
        title: 'Tax Intelligence',
        body: 'Navigate complex global tax landscapes with autonomous reasoning. Optimize tax positions and automate reporting across jurisdictions.',
        icon: 'reporting',
        image: '/images/finance/tax.png'
      },
      {
        industry: 'FP&A',
        title: 'Budgetary Foresight',
        body: 'Replace static budgets with dynamic, AI-driven forecasts. Reason across market volatility to ensure strategic alignment at all times.',
        icon: 'strategy',
        image: '/images/finance/budget.png'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Connect Financial Core', desc: 'Securely link SAP, Oracle, or Microsoft Dynamics via Synaptic Link.' },
        { title: 'Define Logic Gates', desc: 'Set your treasury policies and human-in-the-loop verification gates.' },
        { title: 'Accelerate Velocity', desc: 'Deploy your first autonomous finance agent and reduce latency instantly.' }
      ]
    }
  },
  hr: {
    hero: {
      eyebrow: 'HR WORKFLOW AUTOMATION',
      heading: 'Intelligent Employee Experience',
      subtext: 'Modernize the entire employee lifecycle. From autonomous onboarding to intelligent talent management, NXπ unifies HRIS silos into a single reasoning fabric.',
      primaryCTA: 'Modernize HR',
      secondaryCTA: 'Explore HR Workflows'
    },
    proofPoints: [
      { number: '75%', label: 'Faster Onboarding', icon: 'zap' },
      { number: '100%', label: 'Policy Compliance', icon: 'shield' },
      { number: '24/7', label: 'Agent Support', icon: 'activity' },
      { number: 'Zero', label: 'ETL Needed', icon: 'tool' }
    ],
    capabilities: [
      {
        tag: 'AUTONOMOUS ONBOARDING',
        title: 'Frictionless New Hire Journeys',
        body: 'Orchestrate equipment provisioning, document signing, and training assignments across ServiceNow, Jira, and Workday automatically.',
        stat: '4.5hr',
        statLabel: 'Time Saved/Hire',
        color: 'from-orange-600 to-red-600'
      },
      {
        tag: 'POLICY INTELLIGENCE',
        title: 'Grounded Handbook Q&A',
        body: 'Give employees instant, cited answers to complex policy questions based on your actual handbooks, not training data.',
        stat: '10k+',
        statLabel: 'Pages Indexed',
        color: 'from-blue-600 to-cyan-600'
      }
    ],
    comparison: {
      title: 'HR Tech Evolution',
      subtitle: 'Why NXπ is different',
      headers: ['Feature', 'Workday', 'SuccessFactors', 'NXπ HR'],
      rows: [
        { feature: 'Automation', sap: 'Workflow-based', sf: 'Module-centric', nxpi: 'Agent-driven' },
        { feature: 'Intelligence', sap: 'Deterministic', sf: 'Basic AI', nxpi: 'Reasoning' },
        { feature: 'Interoperability', sap: 'Walled Garden', sf: 'SAP-only', nxpi: 'Universal MCP' }
      ]
    },
    useCases: [
      {
        industry: 'Technology',
        title: 'Tech Stack Provisioning',
        body: 'Automatically assign GitHub, AWS, and Slack access based on role and department signals.',
        tag: 'Access'
      },
      {
        industry: 'Healthcare',
        title: 'Compliance Tracking',
        body: 'Ensure every clinician meets certification requirements with autonomous monitoring.',
        tag: 'Compliance'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Map HRIS Systems', desc: 'Identify your sources: Workday, BambooHR, or internal DBs.' },
        { title: 'Deploy HR Agent', desc: 'Configure your first support or onboarding agent.' },
        { title: 'Engage Employees', desc: 'Launch the interface to your workforce.' }
      ]
    }
  },
  integration: {
    hero: {
      eyebrow: 'ENTERPRISE INTEGRATION',
      heading: 'SAP + Salesforce Unified Intelligence Layer',
      subtext: 'An enterprise-grade solution that connects SAP S/4HANA and Salesforce Sales Cloud through intelligent integration, creating a unified AI workspace. Sales teams can query both systems using natural language, enabling faster insights and eliminating costly integration layers.',
      primaryCTA: 'Connect Your Stack',
      secondaryCTA: 'View Connector List'
    },
    proofPoints: [
      { number: '400+', label: 'Pre-built Connectors', icon: 'tool' },
      { number: 'Zero', label: 'Custom Code', icon: 'zap' },
      { number: '100%', label: 'Bi-directional', icon: 'activity' },
      { number: 'Military', label: 'Security Grade', icon: 'shield' }
    ],
    capabilities: [
      {
        tag: 'MCP ECOSYSTEM',
        title: 'Model Context Protocol Hub',
        body: 'The world\'s first enterprise MCP host. Standardize how AI interacts with your data silos without custom API development.',
        stat: '∞',
        statLabel: 'Potential Links',
        color: 'from-indigo-600 to-purple-600'
      },
      {
        tag: 'SYNAPTIC BRIDGE',
        title: 'Legacy-to-Cloud Sync',
        body: 'Connect on-prem Mainframes and SQL databases to cloud AI workflows with zero-latency synchronization.',
        stat: '<1ms',
        statLabel: 'Sync Latency',
        color: 'from-emerald-600 to-teal-600'
      }
    ],
    comparison: {
      title: 'Integration Layer Comparison',
      subtitle: 'NXπ vs. Legacy iPaaS',
      headers: ['Feature', 'MuleSoft', 'Boomi', 'NXπ Synaptic'],
      rows: [
        { feature: 'Implementation', sap: 'Months', sf: 'Weeks', nxpi: 'Days' },
        { feature: 'Intelligence', sap: 'None', sf: 'Assisted', nxpi: 'Native' },
        { feature: 'Architecture', sap: 'Hub-and-Spoke', sf: 'Cloud-Hybrid', nxpi: 'Synaptic Mesh' }
      ]
    },
    useCases: [
      {
        industry: 'Enterprise',
        title: 'SAP-Salesforce Real-time Sync',
        body: 'Unify your front-office and back-office with intelligent data orchestration.',
        tag: 'ERP+CRM'
      },
      {
        industry: 'Logistics',
        title: 'Global API Orchestration',
        body: 'Coordinate thousands of carrier APIs through a single reasoning gateway.',
        tag: 'Logistics'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Inventory Systems', desc: 'List your critical apps and databases.' },
        { title: 'Activate Connectors', desc: 'Select from 400+ pre-built synaptic links.' },
        { title: 'Orchestrate', desc: 'Define your multi-app intelligence flows.' }
      ]
    }
  },
  analytics: {
    hero: {
      eyebrow: 'AI-DRIVEN ANALYTICS',
      heading: 'Zero-Latency Decision Intelligence',
      subtext: 'Stop looking at rearview mirror data. NXπ delivers real-time, prescriptive analytics that don\'t just describe the past — they predict the future.',
      primaryCTA: 'Get Real-time Insights',
      secondaryCTA: 'See Dashboard Demo'
    },
    proofPoints: [
      { number: '10ms', label: 'Decision Latency', icon: 'zap' },
      { number: '99%', label: 'Forecast Accuracy', icon: 'activity' },
      { number: 'Live', label: 'Data Streaming', icon: 'tool' },
      { number: 'Audit', label: 'Traceability', icon: 'shield' }
    ],
    capabilities: [
      {
        tag: 'CONTINUOUS REASONING',
        title: 'Live Signal Analysis',
        body: 'In-stream reasoning that detects patterns and anomalies as they happen. No batch processing, no delays.',
        stat: '1M+',
        statLabel: 'Signals/Sec',
        color: 'from-blue-600 to-indigo-600'
      },
      {
        tag: 'NATURAL LANGUAGE BI',
        title: 'Conversational Data Discovery',
        body: 'Ask complex business questions in natural language and receive instant visualizations backed by raw data citations.',
        stat: 'Zero',
        statLabel: 'SQL Knowledge',
        color: 'from-purple-600 to-pink-600'
      }
    ],
    comparison: {
      title: 'The Future of Analytics',
      subtitle: 'Moving beyond static dashboards',
      headers: ['Feature', 'Tableau/PowerBI', 'ThoughtSpot', 'NXπ Analytics'],
      rows: [
        { feature: 'Data State', sap: 'Static/Batch', sf: 'Live-ish', nxpi: 'Synaptic Stream' },
        { feature: 'Output', sap: 'Descriptive', sf: 'Diagnostic', nxpi: 'Prescriptive' },
        { feature: 'Interface', sap: 'Dashboard', sf: 'Search', nxpi: 'Reasoning' }
      ]
    },
    useCases: [
      {
        industry: 'Finance',
        title: 'Fraud Detection Stream',
        body: 'Identify and block fraudulent transactions using real-time reasoning loops.',
        tag: 'Fraud'
      },
      {
        industry: 'Energy',
        title: 'Predictive Maintenance',
        body: 'Analyze sensor data to predict equipment failure before it causes downtime.',
        tag: 'Predictive'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Stream Data', desc: 'Connect your live event streams or databases.' },
        { title: 'Train Context', desc: 'Provide your business logic and KPIs.' },
        { title: 'Analyze', desc: 'Start receiving prescriptive insights instantly.' }
      ]
    }
  },
  operations: {
    hero: {
      eyebrow: 'MANUFACTURING & OPS',
      heading: 'AI Production Line Optimizer',
      subtext: 'An AI-powered closed-loop production optimizer that continuously analyzes real-time shop floor and ERP data, simulates scenarios, and autonomously adjusts plans to maximize throughput, reduce downtime, and improve overall operational efficiency.',
      primaryCTA: 'Optimize Operations',
      secondaryCTA: 'View Shopfloor Case Study'
    },
    proofPoints: [
      { number: '30%', label: 'Throughput Lift', icon: 'zap' },
      { number: 'Zero', label: 'Unplanned Down', icon: 'shield' },
      { number: 'Live', label: 'IoT Integration', icon: 'activity' },
      { number: 'Full', label: 'MES Sync', icon: 'tool' }
    ],
    capabilities: [
      {
        tag: 'AUTONOMOUS SCHEDULING',
        title: 'Dynamic Production Planning',
        body: 'Automatically adjust production schedules based on raw material availability and machine health signals.',
        stat: '95%',
        statLabel: 'OTIF Rate',
        color: 'from-orange-600 to-red-600'
      },
      {
        tag: 'IOT REASONING',
        title: 'Intelligent Sensor Fusion',
        body: 'Reason across thousands of IoT data points to identify sub-optimal performance patterns in real-time.',
        stat: '20%',
        statLabel: 'Waste Reduction',
        color: 'from-blue-600 to-indigo-600'
      },
      {
        tag: 'ELASTIC PRODUCTION',
        title: 'Scale with Infinite Agility',
        body: 'Streamline multi-site operations and increase production capacity without adding headcount. NXπ enables your manufacturing footprint to scale vertically through autonomous optimization and horizontally across global facilities.',
        stat: '50%',
        statLabel: 'Output Scaling',
        color: 'from-cyan-600 to-teal-600'
      }
    ],
    comparison: {
      title: 'Operational Intelligence',
      subtitle: 'Modernizing the MES',
      headers: ['Feature', 'Legacy MES', 'Standard SCADA', 'NXπ Ops'],
      rows: [
        { feature: 'Intelligence', sap: 'Reactive', sf: 'Thresholds', nxpi: 'Autonomous' },
        { feature: 'ERP Link', sap: 'Batch Sync', sf: 'None', nxpi: 'Synaptic' },
        { feature: 'Optimization', sap: 'Manual', sf: 'Historical', nxpi: 'Real-time' }
      ]
    },
    useCaseSectionHeading: 'Maximize Throughput. Minimize Downtime.',
    useCases: [
      {
        industry: 'Order-to-Cash',
        title: 'Synchronize Fulfillment',
        body: 'Synchronize production and logistics to accelerate fulfillment. Enable AI agents to resolve shipping bottlenecks and optimize freight to maximize delivery-on-time and enterprise liquidity.',
        icon: 'currency',
        image: '/images/usecases/order-to-cash.png'
      },
      {
        industry: 'Source-to-Pay',
        title: 'Procurement Integrity',
        body: 'Connect procurement and materials management to eliminate disruptions. Automate risk assessments and capture discounts with AI agents to protect margins and material availability.',
        icon: 'credit-card',
        image: '/images/usecases/source-to-pay.png'
      },
      {
        industry: 'Shop Floor',
        title: 'Workforce Readiness',
        body: 'Integrate HR, time-tracking, and MES to synchronize readiness with production demand. Activate AI agents to automate safety training and continuous upskilling, increasing productivity and engagement.',
        icon: 'user-focus',
        image: '/images/usecases/workforce.png'
      },
      {
        industry: 'Maintenance',
        title: 'Predictive Uptime',
        body: 'Connect IoT sensors and maintenance logs to maximize uptime. Deploy AI agents to automate predictive service and spare parts procurement, optimizing equipment effectiveness.',
        icon: 'maintenance',
        image: '/images/usecases/maintenance.png'
      },
      {
        industry: 'Quality',
        title: 'Zero-Defect Integrity',
        body: 'Integrate real-time telemetry and quality systems to shorten lead times. Enable AI agents to detect deviations and trigger corrective actions to increase zero-defect integrity.',
        icon: 'strategy',
        image: '/images/usecases/quality.png'
      },
      {
        industry: 'ESG',
        title: 'Sustainable Compliance',
        body: 'Consolidate energy usage and supplier carbon data to automate ESG reporting. Empower AI agents to ensure audit-ready transparency and optimize resource consumption.',
        icon: 'reporting',
        image: '/images/usecases/esg.png'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Map MES & IoT', desc: 'Identify your critical sensors and ERP signals.' },
        { title: 'Set Optimization Goals', desc: 'Define your targets: waste, speed, or quality.' },
        { title: 'Deploy Edge Agent', desc: 'Run intelligence locally for zero-latency control.' }
      ]
    }
  },
  'supply-chain': {
    hero: {
      eyebrow: 'SUPPLY CHAIN ORCHESTRATION',
      heading: 'Autonomous Control Tower for the Global Enterprise',
      subtext: 'Move from reactive logistics to autonomous orchestration. NXπ unifies global TMS, WMS, and ERP signals into a single synaptic control tower, eliminating supply chain latency and inventory bloat.',
      primaryCTA: 'Unify My Chain',
      secondaryCTA: 'View Logistics Logic'
    },
    proofPoints: [
      { number: '25%', label: 'Inventory Reduction', icon: 'zap' },
      { number: 'Zero', label: 'Manual Tracking', icon: 'activity' },
      { number: 'Live', label: 'Global Visibility', icon: 'shield' },
      { number: '100%', label: 'Carrier Sync', icon: 'tool' }
    ],
    capabilities: [
      {
        tag: 'ERP ORCHESTRATION',
        title: 'Unified Sourcing Logic',
        body: 'Connect SAP and Oracle sourcing modules to real-time market signals. AI agents autonomously adjust purchase orders and inventory buffers to protect service levels.',
        stat: '15%',
        statLabel: 'Buffer Reduction',
        color: 'from-emerald-600 to-teal-600'
      },
      {
        tag: 'LOGISTICS AGENTS',
        title: 'Autonomous Rerouting',
        body: 'Deploy agents that reason across thousands of carrier APIs and port signals. Automatically reroute global shipments to avoid disruptions before they impact the bottom line.',
        stat: '<1min',
        statLabel: 'Reaction Time',
        color: 'from-blue-600 to-indigo-600'
      },
      {
        tag: 'SINGLE PLATFORM',
        title: 'End-to-End Visibility',
        body: 'Unify fragmented warehouse and transport data into a single, queryable intelligence layer. Eliminate the decision gap between the warehouse floor and the executive suite.',
        stat: 'Zero',
        statLabel: 'Data Silos',
        color: 'from-purple-600 to-pink-600'
      }
    ],
    comparison: {
      title: 'Control Tower Comparison',
      subtitle: 'Modernizing the Supply Chain',
      headers: ['Feature', 'Legacy TMS', 'Standard Visibility', 'NXπ Chain'],
      rows: [
        { feature: 'Latency', sap: 'Hours/Days', sf: 'Minutes', nxpi: 'Milliseconds' },
        { feature: 'Connectivity', sap: 'Fragile EDI', sf: 'Cloud APIs', nxpi: 'Synaptic Mesh' },
        { feature: 'Decisioning', sap: 'Manual', sf: 'Prescriptive', nxpi: 'Autonomous' }
      ]
    },
    useCaseSectionHeading: 'Eliminate Chain Latency. Protect Global Margins.',
    useCases: [
      {
        industry: 'Logistics',
        title: 'Last-Mile Orchestration',
        body: 'Reason across urban density and vehicle health to optimize thousands of daily routes autonomously.',
        icon: 'zap',
        image: '/images/usecases/order-to-cash.png'
      },
      {
        industry: 'Procurement',
        title: 'Just-in-Time Inventory',
        body: 'Synchronize raw material arrival with production demand signals from the MES layer.',
        icon: 'tool',
        image: '/images/usecases/source-to-pay.png'
      },
      {
        industry: 'Retail',
        title: 'Dynamic Fulfillment',
        body: 'Automatically shift inventory between regional hubs based on predictive consumer demand.',
        icon: 'activity',
        image: '/images/usecases/maintenance.png'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Connect Logistics Core', desc: 'Link SAP IBP, Oracle GTM, and carrier APIs via Synaptic Link.' },
        { title: 'Define Resilience Gates', desc: 'Set your risk tolerance and autonomous routing parameters.' },
        { title: 'Go Live', desc: 'Activate your global control tower and reduce latency instantly.' }
      ]
    }
  },
  healthcare: {
    hero: {
      eyebrow: 'HEALTHCARE INTELLIGENCE',
      heading: 'Synaptic Intelligence for Patient Outcomes',
      subtext: 'Unify fragmented clinical, operational, and patient data into a single reasoning fabric. NXπ connects Epic, Cerner, and legacy EMRs to deliver real-time care coordination without compromising HIPAA compliance.',
      primaryCTA: 'Secure My Data',
      secondaryCTA: 'View Care Logic'
    },
    proofPoints: [
      { number: 'Zero', label: 'PII Exposure', icon: 'shield' },
      { number: '100%', label: 'HIPAA Compliant', icon: 'zap' },
      { number: 'Live', label: 'EHR Connectivity', icon: 'activity' },
      { number: '40%', label: 'Ops Efficiency', icon: 'tool' }
    ],
    capabilities: [
      {
        tag: 'EMR SYNAPTIC LINK',
        title: 'Unified Clinical Reasoning',
        body: 'Connect directly to Epic and Cerner cores. AI agents reason across patient histories and clinical signals to identify adverse trends before they escalate.',
        stat: 'Zero',
        statLabel: 'Data Movement',
        color: 'from-blue-600 to-cyan-600'
      },
      {
        tag: 'PATIENT FLOW',
        title: 'Autonomous Care Coordination',
        body: 'Eliminate discharge delays and bed bottlenecks. AI agents coordinate across nursing, labs, and transport to maximize patient throughput and care quality.',
        stat: '30%',
        statLabel: 'Throughput Lift',
        color: 'from-teal-600 to-emerald-600'
      },
      {
        tag: 'SECURE COMPLIANCE',
        title: 'Privacy-First Intelligence',
        body: 'Reason across sensitive data within your secure perimeter. NXπ ensures no patient data ever leaves your VPC, maintaining absolute sovereignty.',
        stat: '100%',
        statLabel: 'Sovereignty',
        color: 'from-purple-600 to-indigo-600'
      }
    ],
    comparison: {
      title: 'Healthcare Intelligence',
      subtitle: 'Modernizing the Care Stack',
      headers: ['Feature', 'Legacy HL7', 'Cloud AI', 'NXπ Health'],
      rows: [
        { feature: 'Privacy', sap: 'Fragile VPNs', sf: 'Third-Party Cloud', nxpi: 'In-Silo Reasoning' },
        { feature: 'Connectivity', sap: 'Batch/Legacy', sf: 'Standard APIs', nxpi: 'Synaptic Handshake' },
        { feature: 'Speed', sap: 'Hours/Days', sf: 'Seconds', nxpi: 'Milliseconds' }
      ]
    },
    useCaseSectionHeading: 'Eliminate Care Latency. Maximize Patient Outcomes.',
    useCases: [
      {
        industry: 'Clinical Ops',
        title: 'Autonomous Flow',
        body: 'Predict bed availability and coordinate discharge workflows autonomously across the entire hospital network.',
        icon: 'activity',
        image: '/images/usecases/quality.png'
      },
      {
        industry: 'Compliance',
        title: 'Continuous HIPAA Audit',
        body: 'Monitor every data access point and reasoning path with full, tamper-proof traceability for audit readiness.',
        icon: 'shield',
        image: '/images/finance/audit.png'
      },
      {
        industry: 'Life Sciences',
        title: 'Trial Optimization',
        body: 'Synchronize global clinical trial signals to identify adverse events and enrollment gaps in real-time.',
        icon: 'zap',
        image: '/images/usecases/esg.png'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Secure VPC Setup', desc: 'Deploy NXπ within your existing healthcare security perimeter.' },
        { title: 'Connect EHR Core', desc: 'Link Epic or Cerner via secure Synaptic Link.' },
        { title: 'Launch Care Agents', desc: 'Deploy your first coordination agents to the clinical floor.' }
      ]
    }
  },
  'order-to-cash': {
    hero: {
      eyebrow: 'BUSINESS USE CASE',
      heading: 'Autonomous Order-to-Cash',
      subtext: 'Eliminate manual bottlenecks in your revenue cycle. From order ingestion to final payment, NXπ orchestrates the entire process across SAP, Salesforce, and your banking layer.',
      primaryCTA: 'Accelerate Revenue',
      secondaryCTA: 'View O2C Workflow'
    },
    proofPoints: [
      { number: '80%', label: 'Faster Cycles', icon: 'zap' },
      { number: '99%', label: 'Billing Accuracy', icon: 'shield' },
      { number: 'Live', label: 'Ledger Sync', icon: 'activity' },
      { number: 'Zero', label: 'Manual Entry', icon: 'tool' }
    ],
    capabilities: [
      {
        tag: 'REVENUE ORCHESTRATION',
        title: 'Intelligent Billing & Collection',
        body: 'Automatically match purchase orders to invoices and trigger collection sequences based on real-time payment signals.',
        stat: '15 Days',
        statLabel: 'DSO Reduction',
        color: 'from-blue-600 to-indigo-600'
      },
      {
        tag: 'ORDER INTELLIGENCE',
        title: 'Autonomous Order Validation',
        body: 'Identify pricing discrepancies and inventory shortages before they reach the warehouse.',
        stat: 'Zero',
        statLabel: 'Order Errors',
        color: 'from-purple-600 to-pink-600'
      }
    ],
    comparison: {
      title: 'O2C Transformation',
      subtitle: 'Beyond standard automation',
      headers: ['Feature', 'Legacy RPA', 'Standard ERP', 'NXπ O2C'],
      rows: [
        { feature: 'Logic', sap: 'Deterministic', sf: 'Built-in', nxpi: 'Reasoning' },
        { feature: 'Interoperability', sap: 'Limited', sf: 'Siloed', nxpi: 'Universal MCP' },
        { feature: 'Adaptability', sap: 'Low', sf: 'Medium', nxpi: 'Autonomous' }
      ]
    },
    useCases: [
      {
        industry: 'Enterprise',
        title: 'Global Invoicing Loop',
        body: 'Manage complex multi-currency billing across 50+ regions autonomously.',
        tag: 'Billing'
      },
      {
        industry: 'Logistics',
        title: 'Fulfillment Handshake',
        body: 'Coordinate order release with real-time carrier availability signals.',
        tag: 'Fulfillment'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Map Revenue Flow', desc: 'Identify order sources and ledger destinations.' },
        { title: 'Deploy O2C Agent', desc: 'Configure your revenue orchestration logic.' },
        { title: 'Optimize Cash Flow', desc: 'Monitor and refine your revenue cycle in real-time.' }
      ]
    }
  },
  'hire-to-retire': {
    hero: {
      eyebrow: 'HCM ORCHESTRATION',
      heading: 'Synaptic Intelligence for the Modern Workforce',
      subtext: 'Unify the employee lifecycle from interview to exit. NXπ connects Workday, ServiceNow, and IT cores into a single autonomous loop, eliminating HR friction and provisioning latency.',
      primaryCTA: 'Accelerate My Workforce',
      secondaryCTA: 'View HR Logic'
    },
    proofPoints: [
      { number: '90%', label: 'Auto-Provisioning', icon: 'zap' },
      { number: 'Zero', label: 'Manual Sync', icon: 'activity' },
      { number: '100%', label: 'Record Integrity', icon: 'shield' },
      { number: '24/7', label: 'Support Coverage', icon: 'tool' }
    ],
    capabilities: [
      {
        tag: 'WORKDAY LINK',
        title: 'Unified Talent Logic',
        body: 'Connect directly to your HCM core. AI agents autonomously trigger provisioning, training, and reviews based on real-time performance and organizational signals.',
        stat: '25%',
        statLabel: 'Retention Lift',
        color: 'from-orange-600 to-red-600'
      },
      {
        tag: 'SECURE PROVISIONING',
        title: 'Autonomous IT Handshake',
        body: 'Eliminate the ticket backlog. NXπ coordinates immediate access and hardware workflows across 400+ apps in milliseconds, ensuring day-one readiness.',
        stat: '<10ms',
        statLabel: 'Security Latency',
        color: 'from-blue-600 to-indigo-600'
      },
      {
        tag: 'EMPLOYEE EXPERIENCE',
        title: 'Self-Service Intelligence',
        body: 'Empower your workforce with 24/7 intelligent support that reasons across internal wikis, payroll, and benefits data without human intervention.',
        stat: 'Zero',
        statLabel: 'Support Lag',
        color: 'from-purple-600 to-pink-600'
      }
    ],
    comparison: {
      title: 'HR Lifecycle Comparison',
      subtitle: 'Modernizing the Employee Journey',
      headers: ['Feature', 'Standard HRIS', 'Manual Ticket Ops', 'NXπ HR'],
      rows: [
        { feature: 'Onboarding', sap: 'Days/Weeks', sf: 'Days', nxpi: 'Milliseconds' },
        { feature: 'Lifecycle', sap: 'Siloed', sf: 'Manual Sync', nxpi: 'Unified Loop' },
        { feature: 'Visibility', sap: 'Static Reports', sf: 'Batch Sync', nxpi: 'Synaptic Live' }
      ]
    },
    useCaseSectionHeading: 'Eliminate Workforce Latency. Maximize Talent Velocity.',
    useCases: [
      {
        industry: 'Operations',
        title: 'Day-One Readiness',
        body: 'Automatically provision all software, hardware, and training for 100+ employees weekly with zero manual intervention.',
        icon: 'zap',
        image: '/images/usecases/workforce.png'
      },
      {
        industry: 'Security',
        title: 'Intelligent Offboarding',
        body: 'Coordinate immediate access revocation and asset recovery across global teams in milliseconds upon exit signal.',
        icon: 'shield',
        image: '/images/finance/audit.png'
      },
      {
        industry: 'Support',
        title: 'Global Employee Desk',
        body: 'Provide 24/7 intelligent reasoning across benefits, payroll, and internal policies in 50+ languages.',
        icon: 'activity',
        image: '/images/usecases/quality.png'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Audit HCM Stack', desc: 'Connect Workday, SuccessFactors, or ServiceNow via Synaptic Link.' },
        { title: 'Map Lifecycle Logic', desc: 'Define your critical onboarding and provisioning gates.' },
        { title: 'Enable Autonomy', desc: 'Let NXπ handle the manual orchestration across your HR stack.' }
      ]
    }
  },
  'erp-modernization': {
    hero: {
      eyebrow: 'ERP MODERNIZATION',
      heading: 'Autonomous Modernization. Zero Migration.',
      subtext: 'Bridge the gap between legacy SAP/Oracle and the modern cloud. NXπ allows you to reason over legacy ERP data without costly migrations, data lakes, or ETL pipelines.',
      primaryCTA: 'Modernize My Stack',
      secondaryCTA: 'View Synaptic Guide'
    },
    proofPoints: [
      { number: 'Zero', label: 'Data Migration', icon: 'zap' },
      { number: '400+', label: 'ERP Tables', icon: 'tool' },
      { number: 'Live', label: 'Legacy Sync', icon: 'activity' },
      { number: 'Secure', label: 'On-Prem Link', icon: 'shield' }
    ],
    capabilities: [
      {
        tag: 'SYNAPTIC BRIDGE',
        title: 'Legacy-to-AI Reasoning',
        body: 'Deploy modern AI agents directly on top of SAP R/3 or Oracle EBS. NXπ understands legacy schemas and translates them into actionable cloud-speed intelligence.',
        stat: '10x',
        statLabel: 'Agility Lift',
        color: 'from-indigo-600 to-purple-600'
      },
      {
        tag: 'NO-ETL FABRIC',
        title: 'Zero Data Movement',
        body: 'Stop building fragile data lakes. NXπ reasons over your core tables where they live, ensuring absolute data sovereignty and eliminating sync latency.',
        stat: 'Zero',
        statLabel: 'ETL Overhead',
        color: 'from-emerald-600 to-teal-600'
      },
      {
        tag: 'ORCHESTRATION LAYER',
        title: 'Unified ERP Mesh',
        body: 'Reason across multiple legacy ERP instances as a single, unified fabric. Eliminate the cross-silo decision gap that plagues the global enterprise.',
        stat: 'Single',
        statLabel: 'Logic Layer',
        color: 'from-blue-600 to-cyan-600'
      }
    ],
    comparison: {
      title: 'Modernization Comparison',
      subtitle: 'Why Synaptic beats Full Migration',
      headers: ['Feature', 'Full Migration', 'Point AI Wrappers', 'NXπ Synaptic'],
      rows: [
        { feature: 'Cost', sap: 'Millions', sf: 'High Ops', nxpi: 'Fractional' },
        { feature: 'Risk', sap: 'Catastrophic', sf: 'Data Drift', nxpi: 'Minimal' },
        { feature: 'Agility', sap: 'Years to change', sf: 'Months', nxpi: 'Weeks' }
      ]
    },
    useCaseSectionHeading: 'Modernize Your Legacy. Accelerate Your Future.',
    useCases: [
      {
        industry: 'Manufacturing',
        title: 'SAP R/3 Intelligence',
        body: 'Surface real-time production insights from legacy 1990s SAP systems without migrating to S/4HANA.',
        icon: 'activity',
        image: '/images/usecases/maintenance.png'
      },
      {
        industry: 'Retail',
        title: 'Oracle EBS Sync',
        body: 'Connect legacy Oracle inventory data to modern e-commerce demand signals in milliseconds.',
        icon: 'zap',
        image: '/images/usecases/quality.png'
      },
      {
        industry: 'Compliance',
        title: 'Legacy Audit Trail',
        body: 'Create a modern, searchable audit trail across legacy financial records with full reasoning traceability.',
        icon: 'shield',
        image: '/images/finance/audit.png'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Inventory Legacy Stack', desc: 'Identify your critical ERP tables and legacy signals.' },
        { title: 'Deploy Synaptic Link', desc: 'Securely bridge your on-prem data to the NXπ reasoning layer.' },
        { title: 'Build New Value', desc: 'Deploy your first autonomous agents on top of your legacy core.' }
      ]
    }
  },
  nxpi: {
    hero: {
      eyebrow: 'THE UNIFIED AI PLATFORM',
      heading: 'NXπ: Ask. Understand. Act.',
      subtext: 'Next-generation enterprise AI infrastructure. Unified, self-hosted, and vendor-neutral platform replacing fragmented tools with one secure execution layer.',
      primaryCTA: 'Request a Demo',
      secondaryCTA: 'Request a Demo'
    },
    proofPoints: [
      { number: '40+', label: 'LLM Models', icon: 'zap' },
      { number: '8+', label: 'AI Tools', icon: 'tool' },
      { number: '50', label: 'Agent Steps', icon: 'activity' },
      { number: '100%', label: 'Self-Hosted', icon: 'shield' }
    ],
    capabilities: [
      {
        tag: 'CORE CHAT',
        title: 'Persistent Thread-Based Conversations',
        body: 'Connect with 40+ LLM models through shared exports, file attachments, and @mentions. One workspace for every provider.',
        stat: '40+',
        statLabel: 'LLM Providers',
        color: 'from-blue-600 to-indigo-600'
      },
      {
        tag: 'CUSTOM AGENTS',
        title: 'Build Autonomous AI Agents',
        body: 'Custom tools, LLM selection, and 1–50 step orchestration in 3 execution modes. Unlimited agents, zero per-use fees.',
        stat: '1-50',
        statLabel: 'Step Orchestration',
        color: 'from-purple-600 to-pink-600'
      },
      {
        tag: 'VISUAL WORKFLOWS',
        title: 'Drag-and-Drop Workflow Builder',
        body: 'Visual React Flow builder with conditional branches, tool nodes, and REST API deployment. Replace manual multi-step processes.',
        stat: '9',
        statLabel: 'Node Types',
        color: 'from-emerald-600 to-teal-600'
      },
      {
        tag: 'RAG ENGINE',
        title: 'Knowledge-Grounded AI',
        body: 'Hybrid vector + full-text retrieval. Auto-ingest PDFs, CSVs, and text files for grounded reasoning without hallucination.',
        stat: '100%',
        statLabel: 'Data Sovereignty',
        color: 'from-orange-600 to-red-600'
      },
      {
        tag: 'MCP INTEGRATION',
        title: 'Zero-Code External Access',
        body: 'Connect any MCP server for instant access to SAP, Salesforce, databases, and external APIs with zero code.',
        stat: '∞',
        statLabel: 'Integrations',
        color: 'from-cyan-600 to-blue-600'
      }
    ],
    comparison: {
      title: 'Platform Comparison',
      subtitle: 'NXπ vs. Legacy Enterprise AI',
      headers: ['Feature', 'SAP Joule', 'Agentforce', 'NXπ'],
      rows: [
        { feature: 'LLM Providers', sap: 'SAP only', sf: 'Einstein', nxpi: '40+ Open' },
        { feature: 'Agent Limits', sap: 'SAP-defined', sf: 'Max 20', nxpi: 'Unlimited' },
        { feature: 'Pricing Model', sap: '€700/yr min', sf: '$2/convo', nxpi: 'Zero Per-Use' },
        { feature: 'Deployment', sap: 'Cloud only', sf: 'SF Cloud', nxpi: '100% Self-Hosted' },
        { feature: 'Integrations', sap: 'M365 only', sf: '$50K Mule', nxpi: 'MCP (Free)' }
      ]
    },
    useCases: [
      {
        industry: 'Manufacturing',
        title: 'AI Production Line Optimizer',
        body: 'Analyze real-time shopfloor and ERP data to maximize throughput and reduce downtime.',
        tag: 'Operations'
      },
      {
        industry: 'Sales & CRM',
        title: 'SAP + Salesforce Unified Layer',
        body: 'Query both systems in natural language, replacing expensive integration platforms.',
        tag: 'Intelligence'
      },
      {
        industry: 'Supply Chain & ERP',
        title: 'Autonomous Control Tower',
        body: 'Predictive multi-agent intelligence to optimize decisions and provide real-time visibility.',
        tag: 'Logistics'
      },
      {
        industry: 'Finance',
        title: 'AI CFO Co-Pilot',
        body: 'Integrate financial and operational data for real-time insights and data-driven strategy.',
        tag: 'Finance'
      }
    ],
    getStarted: {
      steps: [
        { title: 'Request a Demo', desc: 'Schedule a tailored walkthrough for your ERP or compliance needs.' },
        { title: 'Deploy on Your Infra', desc: 'Typical time-to-deploy under 4 weeks on any cloud or on-prem.' },
        { title: 'Ship Results', desc: 'First intelligent automation in production within your first week.' }
      ]
    }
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
    primaryCTA: 'Request a Demo',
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
export const integrationsPage = {
  hero: {
    eyebrow: 'CONNECTIVITY',
    heading: 'The Universal Adapter Powered by MCP',
    subtext: 'NXπ is built on the Model Context Protocol (MCP), a standardized interface that replaces custom-coded integrations with a single, synaptic bridge. Reason across your entire enterprise stack with zero-latency overhead.',
    primaryCTA: 'Deploy Connectors',
    secondaryCTA: 'View MCP Specs'
  },
  proofPoints: [
    { number: '400+', label: 'Pre-built Links', icon: 'zap' },
    { number: 'Zero', label: 'Custom Plumbing', icon: 'tool' },
    { number: '1ms', label: 'Latency Overhead', icon: 'activity' },
    { number: 'Secure', label: 'VPC Handshake', icon: 'shield' }
  ],
  capabilities: [
    {
      tag: 'SECURE INGESTION',
      title: 'Zero-Knowledge Connectivity',
      body: 'Connect any MCP server instantly with scoped RBAC policies. NXπ supports both stdio-based local processes and SSE remote services securely without data exposure.',
      stat: 'Zero',
      statLabel: 'Data Exposure',
      color: 'from-blue-600 to-indigo-600'
    },
    {
      tag: 'SYNAPTIC LOGIC',
      title: 'Cross-Silo Reasoning',
      body: 'Intelligence synthesizes data from disparate silos. Agents can query a PostgreSQL database and a Salesforce record in one single reasoning step.',
      stat: '∞',
      statLabel: 'Interop Depth',
      color: 'from-purple-600 to-pink-600'
    },
    {
      tag: 'PROTOCOL DEPTH',
      title: 'VPC-Native Handshake',
      body: 'We build on top of the open MCP standard to provide a unified interface for data and tools, enabling models to interact with the real world without custom ETL.',
      stat: '100%',
      statLabel: 'Sovereignty',
      color: 'from-emerald-600 to-teal-600'
    }
  ],
  comparison: {
    title: 'Connectivity Comparison',
    subtitle: 'Why Synaptic beats API Wrappers',
    headers: ['Feature', 'Legacy RPA', 'Point Solutions', 'NXπ MCP'],
    rows: [
      { feature: 'Architecture', sap: 'Fragile Scripts', sf: 'API Callouts', nxpi: 'Synaptic Mesh' },
      { feature: 'Governance', sap: 'Opaque', sf: 'Token-based', nxpi: 'Scoped RBAC' },
      { feature: 'Maintenance', sap: 'High/Constant', sf: 'Medium', nxpi: 'Standardized' }
    ]
  },
  useCaseSectionHeading: 'Connectivity Catalog. Standardized Enterprise Interop.',
  useCases: [
    {
      industry: 'Business & ERP',
      title: 'Enterprise Core',
      body: 'SAP S/4HANA, Salesforce, ServiceNow, Microsoft Dynamics.',
      icon: 'currency',
      image: '/images/finance/o2c.png'
    },
    {
      industry: 'Knowledge & Data',
      title: 'Context Layer',
      body: 'Notion, Confluence, SharePoint, PostgreSQL, Snowflake.',
      icon: 'strategy',
      image: '/images/finance/budget.png'
    },
    {
      industry: 'Engineering & Dev',
      title: 'System Lifecycle',
      body: 'GitHub, Jira, GitLab, Linear, Sentry.',
      icon: 'tool',
      image: '/images/usecases/maintenance.png'
    },
    {
      industry: 'Agentic Utilities',
      title: 'Tool Expansion',
      body: 'Web Search (Exa), Browser Automation, Python Sandbox, Google Maps.',
      icon: 'zap',
      image: '/images/usecases/order-to-cash.png'
    },
    {
      industry: 'Compliance',
      title: 'Governance Link',
      body: 'VPC Native secure links to internal audit and monitoring stacks.',
      icon: 'shield',
      image: '/images/finance/audit.png'
    }
  ],
  getStarted: {
    steps: [
      { title: 'Discovery', desc: 'Models discover available tools and resources via the MCP manifest.' },
      { title: 'Negotiation', desc: 'NXπ handles the authentication and transport negotiation via stdio or SSE.' },
      { title: 'Execution', desc: 'The tool is invoked within the secure VPC perimeter and result is streamed.' }
    ]
  }
}
