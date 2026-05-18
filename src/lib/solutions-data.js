import { 
  BarChart3, 
  Zap, 
  Target, 
  ShieldCheck, 
  Cpu, 
  Activity, 
  Database, 
  Globe, 
  Users,
  Briefcase,
  TrendingUp,
  Search,
  Lock,
  Workflow,
  CheckCircle,
  Eye,
  Rocket,
  Shield,
  Coins,
  Network,
  Factory,
  Truck,
  Stethoscope,
  Building2,
  AlertCircle
} from 'lucide-react'

export const verticals = [
  { id: 'manufacturing', name: 'Manufacturing', icon: Factory, color: 'text-orange-500', bg: 'bg-orange-50' },
  { id: 'finance', name: 'Finance', icon: Building2, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'supply-chain', name: 'Supply Chain', icon: Truck, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 'healthcare', name: 'Healthcare', icon: Stethoscope, color: 'text-rose-500', bg: 'bg-rose-50' }
]

export const personaMatrix = [
  {
    role: "CFO",
    name: "Economic Officer",
    insight: {
      heading: "CFO Insight Gap: No Unified Financial Visibility",
      subtext: "Financial and revenue data are split across ERP and CRM systems—making real-time decision-making impossible.",
      problem: {
        title: "Fragmented Financial Visibility",
        bullets: [
          "ERP (SAP/Oracle) → financial data",
          "CRM (Salesforce) → revenue pipeline",
          "No connection between systems",
          "Reports built manually in Excel",
          "Data is delayed and inconsistent"
        ]
      },
      solution: {
        title: "Unified Financial Intelligence (NXπ)",
        bullets: [
          "ERP + CRM connected in real time",
          "Single AI-driven financial view",
          "Live visibility into:",
          "Revenue vs cash flow, margins, working capital",
          "No manual consolidation"
        ]
      },
      comparison: [
        { before: "4–5 hours to prepare reports", after: "Real-time visibility" },
        { before: "Manual Excel consolidation", after: "Automated data unification" },
        { before: "Static dashboards", after: "Live AI insights" },
        { before: "Fragmented systems", after: "Single intelligence layer" }
      ]
    },
    action: {
      heading: "CFO Action Gap: Manual Reconciliation Cycles",
      subtext: "Month-end close and vendor billing are plagued by manual handoffs, delaying financial agility.",
      problem: {
        title: "Manual Financial Operations",
        bullets: [
          "Month-end close takes weeks",
          "Vendor bills reconciled manually",
          "High error rate in manual entries",
          "Teams stuck on repetitive data entry"
        ]
      },
      solution: {
        title: "Continuous Virtual Close (NXπ)",
        bullets: [
          "Automated Procure-to-Pay workflows",
          "Real-time ledger reconciliation",
          "Autonomous anomaly detection",
          "Finance teams shift to strategic analysis"
        ]
      },
      comparison: [
        { before: "2-week month-end close", after: "Continuous virtual close" },
        { before: "Manual data entry", after: "Autonomous data routing" },
        { before: "Reactive error correction", after: "Proactive anomaly detection" }
      ]
    },
    strategy: {
      heading: "CFO Strategy Gap: Unpredictable AI ROI",
      subtext: "Enterprise AI spend is increasing, but measuring the actual return on investment across fragmented tools is impossible.",
      problem: {
        title: "Opaque AI Economics",
        bullets: [
          "High token & API costs at scale",
          "No departmental chargebacks",
          "15% cost overhead on licenses",
          "Unclear business impact"
        ]
      },
      solution: {
        title: "Transparent Token Economics (NXπ)",
        bullets: [
          "Per-user, per-agent cost dashboards",
          "Intelligent model tiering for cost reduction",
          "Automated departmental chargebacks",
          "Proven 1.7x ROI tracking"
        ]
      },
      comparison: [
        { before: "Unknown AI ROI", after: "1.7x measured ROI" },
        { before: "Blind API spending", after: "Real-time cost dashboards" },
        { before: "Expensive model usage", after: "Intelligent tiering savings" }
      ]
    }
  },
  {
    role: "CEO",
    name: "Strategic Visionary",
    insight: {
      heading: "CEO Insight Gap: Fragmented Enterprise View",
      subtext: "Critical business signals are trapped in departmental silos, preventing a holistic understanding of enterprise health.",
      problem: {
        title: "Opaque Organizational Telemetry",
        bullets: [
          "KPIs scattered across 5+ dashboards",
          "Departments use conflicting data",
          "Delayed executive briefings",
          "Reactionary market pivots"
        ]
      },
      solution: {
        title: "The Enterprise Control Plane (NXπ)",
        bullets: [
          "Single pane of glass for all signals",
          "Automated 7 AM executive briefings",
          "Cross-departmental truth consensus",
          "Proactive market sensing"
        ]
      },
      comparison: [
        { before: "Conflicting departmental reports", after: "Unified enterprise truth" },
        { before: "Manual executive summaries", after: "Automated daily intelligence" },
        { before: "Days to gather insights", after: "Instant multi-source queries" }
      ]
    },
    action: {
      heading: "CEO Action Gap: Unaligned Execution",
      subtext: "Strategic initiatives fail because departmental tools and workflows do not talk to each other.",
      problem: {
        title: "Siloed Execution Pathways",
        bullets: [
          "Fragmented AI tool sprawl",
          "Inconsistent process execution",
          "Slow time-to-market",
          "High friction in cross-functional projects"
        ]
      },
      solution: {
        title: "Strategic Consolidation (NXπ)",
        bullets: [
          "Replace point solutions with one platform",
          "Unified multi-agent workflows",
          "Rapid deployment of autonomous logic",
          "Frictionless departmental handoffs"
        ]
      },
      comparison: [
        { before: "5+ disconnected AI tools", after: "One governed control plane" },
        { before: "Months to launch new processes", after: "Days to deploy agents" },
        { before: "High coordination friction", after: "Seamless agent handoffs" }
      ]
    },
    strategy: {
      heading: "CEO Strategy Gap: Slow AI Adoption",
      subtext: "Moving AI from pilot to production takes too long, jeopardizing competitive advantage.",
      problem: {
        title: "Stalled AI Initiatives",
        bullets: [
          "Pilots stuck in proof-of-concept",
          "Lack of enterprise scalability",
          "Security and governance roadblocks",
          "Low user adoption"
        ]
      },
      solution: {
        title: "Enterprise AI OS (NXπ)",
        bullets: [
          "Turnkey production readiness",
          "Built-in compliance and security",
          "Intuitive natural language interface",
          "Rapid enterprise-wide scaling"
        ]
      },
      comparison: [
        { before: "AI stuck in pilots", after: "Enterprise-wide production" },
        { before: "Compliance bottlenecks", after: "Pre-cleared governance" },
        { before: "Low business impact", after: "Measurable revenue growth" }
      ]
    }
  },
  {
    role: "CDO / CTO",
    name: "Tech Lead",
    insight: {
      heading: "CTO Insight Gap: Data Silos & Blind Spots",
      subtext: "Data is trapped in legacy systems like SAP and Salesforce, making cross-platform reasoning complex and fragile.",
      problem: {
        title: "Fragile Data Architecture",
        bullets: [
          "SCADA, ERP, and CRM don't connect",
          "Brittle custom ETL pipelines",
          "High latency in data lakes",
          "Opaque model performance"
        ]
      },
      solution: {
        title: "Synaptic Data Fabric (NXπ)",
        bullets: [
          "Standardized MCP connectors",
          "Reason directly over source data (No ETL)",
          "Real-time cross-source joins",
          "Full LLM observability"
        ]
      },
      comparison: [
        { before: "Complex ETL pipelines", after: "Zero-ETL synaptic connections" },
        { before: "High data latency", after: "Real-time signal ingestion" },
        { before: "Vendor lock-in", after: "Model-agnostic architecture" }
      ]
    },
    action: {
      heading: "CTO Action Gap: Engineering Bottlenecks",
      subtext: "Business teams rely entirely on engineering to build and deploy new AI workflows.",
      problem: {
        title: "IT as a Bottleneck",
        bullets: [
          "High backlog of custom agent requests",
          "Manual prompt engineering required",
          "Complex integration coding",
          "Slow iteration cycles"
        ]
      },
      solution: {
        title: "Self-Serve Orchestration (NXπ)",
        bullets: [
          "No-code visual DAG builder",
          "Business users create own agents",
          "Engineers focus on core infrastructure",
          "Pre-built integration nodes"
        ]
      },
      comparison: [
        { before: "IT builds every agent", after: "Business self-serve creation" },
        { before: "Months of custom coding", after: "Hours of visual wiring" },
        { before: "Overwhelmed engineering", after: "Empowered operations" }
      ]
    },
    strategy: {
      heading: "CTO Strategy Gap: Integration Debt",
      subtext: "Maintaining custom connections between hundreds of enterprise apps creates massive technical debt.",
      problem: {
        title: "Massive Technical Debt",
        bullets: [
          "Hundreds of custom APIs to maintain",
          "Frequent API breaking changes",
          "Security vulnerabilities in custom code",
          "Difficult to swap underlying models"
        ]
      },
      solution: {
        title: "Future-Proof Architecture (NXπ)",
        bullets: [
          "400+ maintained MCP connectors",
          "Unified security protocol",
          "Hot-swap LLM providers instantly",
          "Zero custom integration code"
        ]
      },
      comparison: [
        { before: "Custom API maintenance", after: "Maintained MCP ecosystem" },
        { before: "Locked into one LLM", after: "Hot-swap model flexibility" },
        { before: "High security risk", after: "Unified zero-trust access" }
      ]
    }
  }
]

export const solutionsData = {
  insight: {
    title: "Insight",
    eyebrow: "REASON ACROSS CONTEXT",
    valueStatement: "Visibility that fills the gaps.",
    description: "Traditional AI leaves gaps in observability. The Insight layer is the synaptic bridge that connects your silos for 100% visibility.",
    outcomes: [
      { title: "Retrieval Recall", value: "91%+", desc: "Precision across SAP and Salesforce.", icon: Eye },
      { title: "BI Backlog", value: "-80%", desc: "Reduction in requests via self-serve.", icon: BarChart3 },
      { title: "Search Speed", value: "200ms", desc: "Sub-second search across 400+ connectors.", icon: Search }
    ]
  },
  action: {
    title: "Action",
    eyebrow: "AUTONOMOUS EXECUTION",
    valueStatement: "Automation that actually resolves.",
    description: "Don't just trigger alerts—trigger resolutions. The Action layer automates your most complex operational workflows.",
    outcomes: [
      { title: "Manual Time", value: "-50%", desc: "Reduction in repetitive operational tasks.", icon: Zap },
      { title: "Auto-Resolution", value: "90%", desc: "Remediation rate on data quality.", icon: CheckCircle },
      { title: "Execution Speed", value: "10ms", desc: "Signal-to-action logic execution.", icon: Activity }
    ]
  },
  strategy: {
    title: "Strategy",
    eyebrow: "GOVERNED INTELLIGENCE",
    valueStatement: "Governance that delivers ROI.",
    description: "The Strategy layer ensures every agent is auditable and every dollar is accounted for with transparent token economics.",
    outcomes: [
      { title: "Annual Savings", value: "$500K", desc: "Average tool consolidation savings.", icon: Coins },
      { title: "Enterprise ROI", value: "1.7x", desc: "Measured return across deployments.", icon: TrendingUp },
      { title: "Compliance", value: "100%", desc: "Auditability for high-risk AI needs.", icon: Shield }
    ]
  }
}
