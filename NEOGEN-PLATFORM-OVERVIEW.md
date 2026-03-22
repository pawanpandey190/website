# Neogen Platform — Comprehensive Feature & Architecture Overview

> **Audience:** Product, Marketing, Engineering, and Stakeholders
> **Purpose:** Complete reference for all platform capabilities, architecture, and integration points
> **Generated:** March 2026

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Feature Modules](#2-feature-modules)
   - 2.1 Multi-Provider LLM Support
   - 2.2 Intelligent Chat Interface
   - 2.3 Custom AI Agents & Marketplace
   - 2.4 Visual Workflow Builder
   - 2.5 MCP (Model Context Protocol) Integration
   - 2.6 RAG Knowledge Base
   - 2.7 Built-in Tool Ecosystem
   - 2.8 Voice Chat (OpenAI Realtime)
   - 2.9 Image Generation
   - 2.10 Code Execution
   - 2.11 Browser Automation
   - 2.12 Skills System
   - 2.13 Webhooks & Event Automation
   - 2.14 Cron Scheduling
   - 2.15 Chat Export & Public Sharing
   - 2.16 Multi-Agent Orchestration
   - 2.17 Context Auto-Compaction
3. [Admin & Governance](#3-admin--governance)
4. [System Architecture](#4-system-architecture)
5. [Database Schema](#5-database-schema)
6. [API Surface Map](#6-api-surface-map)
7. [Integration Points](#7-integration-points)
8. [Deployment & Configuration](#8-deployment--configuration)
9. [Tech Stack Reference](#9-tech-stack-reference)

---

## 1. Executive Summary

**Neogen** is a full-stack, enterprise-ready AI chatbot platform that brings together the world's leading language models, agentic automation, visual workflow design, and deep knowledge management — all in a single, self-hostable product.

### What Neogen Is

Neogen is a **unified AI operations platform** that lets teams:

- Chat with any frontier LLM (OpenAI, Claude, Gemini, Grok, Groq, and more) through a single interface
- Build and deploy **custom AI agents** with specific instructions, tools, and knowledge
- Automate complex workflows through a **no-code visual builder**
- Connect to the growing **MCP ecosystem** of external tools and data sources
- Ground AI responses in organizational knowledge via **RAG** (Retrieval-Augmented Generation)
- Schedule, trigger, and monitor AI tasks automatically with **webhooks and cron jobs**
- Govern usage with **enterprise RBAC**, token quotas, audit logs, and compliance monitoring

### Who It Is For

| Persona | Primary Use Cases |
|---|---|
| **Enterprises** | Internal AI copilots, knowledge bases, workflow automation, governance & compliance |
| **Development Teams** | LLM experimentation, agent prototyping, MCP integration, code execution |
| **Operations Teams** | Scheduled AI tasks, webhook-driven automation, multi-agent pipelines |
| **Platform Teams** | Self-hosted AI infrastructure with full control over data and costs |

### Key Differentiators

- **10 LLM providers, 40+ models** — switch models mid-session, no lock-in
- **Visual Workflow Builder** — 9 node types, DAG execution, version history
- **First-class MCP support** — connect any MCP server, per-user access control, OAuth
- **Hybrid RAG** — vector + full-text search with optional reranking
- **True multi-tenancy** — RBAC, per-user model/tool/MCP access lists, label-based policies
- **Self-hosted or cloud** — Vercel Blob, S3, or local file storage; Redis or in-memory cache

---

## 2. Feature Modules

### 2.1 Multi-Provider LLM Support

Neogen connects to **7 inference providers** out of the box, with support for unlimited custom OpenAI-compatible endpoints.

#### Supported Providers

| Provider | Key Models | Activation |
|---|---|---|
| **OpenAI** | gpt-4.1, gpt-4.1-mini, o4-mini, o3 | `OPENAI_API_KEY` |
| **Anthropic (Claude)** | claude-sonnet-4.6, claude-opus-4.6, claude-haiku-4.5 | `ANTHROPIC_API_KEY` |
| **Google (Gemini)** | gemini-2.5-pro, gemini-2.5-flash, gemini-3-pro | `GOOGLE_GENERATIVE_AI_API_KEY` |
| **xAI (Grok)** | grok-4, grok-4.1, grok-4.1-fast, grok-3, grok-3-mini | `XAI_API_KEY` |
| **Groq** | llama-4-scout-17b, kimi-k2-instruct, qwen3-32b | `GROQ_API_KEY` |
| **OpenRouter** | 6+ free models (deepseek-r1, qwen3, gemini-flash) | `OPENROUTER_API_KEY` |
| **Ollama** | gemma3, qwen3, deepseek-v3, gpt-oss (local/cloud) | `OLLAMA_BASE_URL` |

#### Custom OpenAI-Compatible Providers

Any OpenAI-compatible API can be registered via the `OPENAI_COMPATIBLE_DATA` environment variable — enabling private deployments, Azure OpenAI, vLLM, LMStudio, and similar.

#### Model Capability Matrix

- **Multimodal input:** Image upload supported on Google, Anthropic, xAI, and OpenAI models
- **File attachments:** Per-provider MIME type allowlists (PDFs, images, documents)
- **Tool use:** Automatically disabled on models known to not support function calling (configurable)
- **Fallback model:** `gpt-4.1` used when a selected model is unavailable

---

### 2.2 Intelligent Chat Interface

The core chat experience is built for power users and casual users alike.

**Capabilities:**

- **Streaming responses** with real-time token display
- **Thread management** — persistent conversations with auto-generated titles, pinning, search
- **Model switching** — change LLM mid-thread without losing context
- **File attachments** — upload images, PDFs, and documents directly in chat
- **Voice input/output** — integrated speech via OpenAI Realtime API
- **Context window awareness** — automatic compaction when approaching model limits
- **Thread search** — full-text search across all conversations
- **Temporary sessions** — ephemeral chats without persistence
- **Public sharing** — generate shareable export links with optional expiration

---

### 2.3 Custom AI Agents & Marketplace

Agents are reusable AI configurations that package together a system prompt, tool set, model, and knowledge base.

**Agent Features:**

- **Custom instructions** — detailed system prompts defining agent behavior and persona
- **Tool selection** — choose which built-in tools and MCP tools the agent can access
- **Model binding** — pin an agent to a specific model or allow user override
- **Visibility controls** — private, shared within organization, or public marketplace
- **Publish workflow** — draft → review → published with version tracking
- **Marketplace** — browse, install, and rate community agents
- **Import/Export** — portable agent definitions (JSON) for sharing across instances
- **AI-assisted creation** — generate agent configuration from a natural language description
- **Install count & ratings** — community reputation signals
- **Agent invocation as tool** — agents can invoke other agents via `invoke-agent` tool

---

### 2.4 Visual Workflow Builder

Neogen's workflow engine lets users compose multi-step AI pipelines through a drag-and-drop canvas powered by **XYFlow 12**.

#### Node Types (9)

| Node | Purpose |
|---|---|
| **Input** | Workflow entry point — receives initial parameters and data |
| **Output** | Workflow exit — produces final structured result |
| **LLM** | Calls any configured language model with a prompt |
| **Tool** | Executes an MCP tool or built-in tool, optionally using LLM to generate parameters |
| **Condition** | Branching logic — if/elseif/else with expression evaluation |
| **HTTP** | External API calls (GET/POST/PUT/DELETE/PATCH/HEAD) |
| **Template** | Text processing with variable substitution from upstream outputs |
| **Agent** | Delegates a sub-task to a configured AI agent |
| **Note** | Annotations and documentation (non-executable) |

#### Workflow Engine Capabilities

- **DAG execution** — directed acyclic graph with cycle detection
- **Data flow** — nodes reference outputs from any upstream node via typed paths
- **Output schemas** — each node declares its output shape as JSON Schema
- **Version history** — every saved state is versioned; restore any previous version
- **Execution history** — full run logs with per-node status, output, and duration
- **Templates** — pre-built workflow templates to accelerate common patterns
- **Clone** — fork any template or workflow as a starting point
- **Monitoring** — admin dashboard tracks workflow executions across all users

---

### 2.5 MCP (Model Context Protocol) Integration

Neogen is a first-class **MCP host**, supporting the full Model Context Protocol specification. Any MCP server can be connected and its tools made available to chats, agents, and workflows.

**MCP Features:**

- **Multiple transport types** — SSE, stdio, WebSocket
- **Health monitoring** — real-time server connectivity status with automatic reconnection
- **OAuth support** — federated OAuth flow for MCP servers requiring authentication
- **Per-user access control** — admins grant access to specific MCP servers per user (or via label groups)
- **Tool customization** — per-user instructions that augment how each MCP tool behaves
- **Server customization** — server-level system instructions
- **Sharing** — share MCP server configurations with other users
- **Admin management** — centralized MCP server registry with enable/disable controls
- **Dynamic tool discovery** — enumerate available tools at runtime; validate before invocation

#### MCP Storage Backends

The MCP client manager supports pluggable config storage: **PostgreSQL** (default), **Firebase**, or **in-memory** — matching deployment needs.

---

### 2.6 RAG Knowledge Base

Neogen's RAG system enables grounding AI responses in private organizational knowledge through a hybrid retrieval pipeline.

**Pipeline Steps:**

1. **Ingest** — upload documents (PDF, Markdown, TXT, and more) via the UI or API
2. **Parse** — extract text content using format-specific parsers
3. **Chunk** — split documents into semantically coherent chunks
4. **Embed** — generate vector embeddings (OpenAI `text-embedding-3-small` or compatible)
5. **Index** — store in PostgreSQL with both `pgvector` (semantic) and `tsvector` (keyword) indexes
6. **Retrieve** — hybrid search combines vector similarity + full-text matching
7. **Rerank** — optional Cohere or compatible reranker to improve result quality
8. **Inject** — retrieved chunks injected into the LLM context window

**Scoping:**

- **Thread-scoped** — attach documents to a specific conversation
- **User-scoped** — persistent knowledge base across all conversations
- **RAG status tracking** — each attachment shows ingest progress (pending/processing/complete/error)

**Admin RAG Monitoring:**

- Document count, chunk count, storage usage
- Ingest success/failure rates
- Per-user RAG usage analytics

---

### 2.7 Built-in Tool Ecosystem

Neogen ships with **13+ production-ready tools** organized into functional categories.

#### Visualization Tools (4)
| Tool | Description |
|---|---|
| `createPieChart` | Interactive pie charts from structured data |
| `createBarChart` | Bar charts with grouping and color customization |
| `createLineChart` | Time-series and trend line charts |
| `createTable` | Sortable, filterable, searchable data tables |

#### Web Tools (2)
| Tool | Description |
|---|---|
| `webSearch` | Real-time web search via Exa API (1-hour result cache) |
| `webContent` | Extract and parse content from URLs (1-hour cache) |

#### HTTP Tool (1)
| Tool | Description |
|---|---|
| `http` | Full HTTP client (GET/POST/PUT/DELETE) with GET response caching |

#### Code Execution Tools (3)
| Tool | Environment |
|---|---|
| `python-execution` | Execute Python code server-side |
| `bash-execution` | Run bash commands server-side |
| `mini-javascript-execution` | Execute JavaScript in browser context |

#### Browser Tool (1)
| Tool | Description |
|---|---|
| `browser-automation` | Full Playwright-based browser control (navigate, click, screenshot, fill) |

#### Knowledge & Agent Tools (2+)
| Tool | Description |
|---|---|
| `knowledgeBase` | RAG retrieval from user's knowledge base |
| `invoke-agent` | Call another configured agent as a sub-task |
| `skill-reader` | Read and apply user-defined skills |

**Tool Analytics:** Every tool invocation is wrapped with analytics tracking — usage counts, latency, success rates — visible in the admin monitoring dashboard.

---

### 2.8 Voice Chat (OpenAI Realtime)

Neogen integrates **OpenAI's Realtime API** for low-latency, bidirectional voice conversation.

- **Real-time audio streaming** — WebSocket-based voice I/O
- **Voice-optimized prompts** — automatic system prompt adaptation for spoken conversation style (short sentences, no markdown)
- **Agent-aware** — voice sessions can use any configured agent's instructions

---

### 2.9 Image Generation

AI-generated images are available through multiple providers:

| Provider | Integration |
|---|---|
| **OpenAI DALL-E** | Via OpenAI API key |
| **Stability AI** | Via `STABILITY_API_KEY` |
| **Fal.ai** | Via `FAL_API_KEY` |

The `image-manager` tool handles uploads, generation, and storage through the configured file storage backend.

---

### 2.10 Code Execution

Three code execution environments are available as AI tools:

- **Python** — server-side execution with standard library and installable packages
- **Bash** — shell command execution for file operations, system queries, scripting
- **JavaScript** — in-browser execution via the JS runtime for safe client-side code

All execution tools are subject to per-user tool permissions managed by admins.

---

### 2.11 Browser Automation

The `browser-automation` tool gives the AI direct control over a Playwright-managed browser:

- **Navigation** — load URLs, follow links, handle redirects
- **Interaction** — click, type, select, fill forms, drag-and-drop
- **Capture** — take screenshots, extract page content, read console output
- **Network** — inspect requests and responses
- **Dialog handling** — manage browser alerts and confirmations

---

### 2.12 Skills System

Skills are reusable, structured prompt templates that users can build, share, and install.

**Skill Lifecycle:**

1. **Create** — write a skill with frontmatter metadata and Markdown content
2. **Private use** — apply to any conversation immediately
3. **Submit** — submit for community review and approval
4. **Publish** — approved skills appear in the public marketplace
5. **Install** — other users can install skills to their library

**Features:**

- **Categories** — organize skills by domain (coding, writing, analysis, etc.)
- **Ratings** — community star ratings and reviews
- **Import/Export** — portable skill definitions
- **Admin workflow** — submission review queue with approve/reject actions
- **File attachments** — skills can include supporting resource files

---

### 2.13 Webhooks & Event Automation

Neogen supports outbound webhooks for integrating AI workflows with external systems.

- **Event-driven** — trigger AI actions from external HTTP calls
- **Delivery history** — log of all webhook deliveries with response status
- **Secret rotation** — regenerate webhook signing secrets without downtime
- **Retry logic** — configurable retry on delivery failure

---

### 2.14 Cron Scheduling

Automate recurring AI tasks with cron-style job scheduling.

- **Cron expression** — standard cron syntax for scheduling (minutely to monthly)
- **Agent binding** — each cron job runs a specific agent with a configured prompt
- **Enable/disable** — toggle jobs without deleting them
- **Next run tracking** — always know when a job will next execute
- **Execution logs** — per-job run history with output and error tracking
- **Manual trigger** — run any cron job on demand via the UI or API

---

### 2.15 Chat Export & Public Sharing

Conversations can be shared publicly or archived for future reference.

**Export Features:**

- **Public share links** — generate a URL anyone can access (no auth required)
- **Expiration** — optional time-to-live on share links
- **Comments** — threaded comment system on exported chats (nested replies)
- **Bulk export** — export multiple threads at once

**Archives:**

- Create named collections of agents, workflows, MCPs, and skills
- Bookmark frequently used resources across all content types

---

### 2.16 Multi-Agent Orchestration

Complex tasks can be distributed across multiple specialized agents that collaborate in a structured pipeline.

**Orchestration Capabilities:**

- **Orchestration modes** — `tool` mode (agent as tool call) and `server-loop` mode (agentic loop)
- **Parent-child runs** — nested agent invocations form a call tree
- **Step tracking** — each agent's output, token usage, and structured result is recorded
- **Token accounting** — per-step and cumulative input/output token counts
- **Workflow integration** — Agent nodes in the Visual Workflow Builder invoke orchestrated agents
- **Database persistence** — full run history stored in `OrchestrationRunTable`
- **Admin monitoring** — view all orchestration runs, their status, and token consumption

---

### 2.17 Context Auto-Compaction

When conversations approach the context limit of the selected model, Neogen automatically compacts the conversation history — summarizing earlier messages while preserving recent context. This allows indefinitely long conversations without manual intervention or loss of continuity.

---

## 3. Admin & Governance

### 3.1 Role-Based Access Control (RBAC)

Three platform roles with hierarchical permissions:

| Role | Capabilities |
|---|---|
| **Admin** | Full platform access; user management; all admin panels; system settings |
| **Editor** | Create/edit agents, workflows, skills; cannot access admin panels |
| **User** | Chat, install agents/skills, use assigned tools and models |

**First-user bootstrap:** The first account registered on a fresh instance automatically receives the `admin` role — no manual configuration required.

### 3.2 Enterprise Access Control

Beyond RBAC, Neogen supports fine-grained access policies:

| Dimension | Mechanism |
|---|---|
| **Models** | `UserModelAccessTable` — allowlist specific `provider:model` pairs per user |
| **MCP Servers** | `UserMCPAccessTable` — grant access to specific MCP servers per user |
| **Tools** | `UserToolPermissionsTable` — enable/disable specific built-in tools per user |
| **Label Groups** | `UserAccessLabelTable` — group users by label; apply policies to groups |

Label-based policies allow admins to manage access at scale — for example, granting all "Data Science Team" users access to Python execution and Exa search, while restricting them from browser automation.

### 3.3 User Management

Admin panel capabilities for user lifecycle management:

- List, search, and filter all users
- View per-user activity timelines
- Create new users manually
- Assign/revoke labels
- Configure per-user model, MCP, and tool access
- Set per-user token quotas
- Configure rate limits per user
- Manage user preferences
- Ban/unban users

### 3.4 Token Usage & Quota Tracking

- Per-user token consumption tracking (input + output, per model)
- Admin-configurable token quotas with enforcement
- Usage dashboards showing consumption over time
- Per-model and per-agent breakdown

### 3.5 Usage Analytics & Pricing

The admin monitoring suite provides:

- **Agent analytics** — most-used agents, average session length, tool invocation rates
- **Workflow metrics** — execution counts, success/failure rates, average duration
- **Skill analytics** — install counts, usage frequency
- **RAG metrics** — document counts, chunk sizes, retrieval latency
- **Summary dashboard** — platform-wide KPIs
- **Pricing configuration** — define cost tiers and model pricing for internal chargeback

### 3.6 Audit Logs & Compliance

- **Audit log** — timestamped record of all significant platform actions
- **Compliance dashboard** — track policy adherence, flagged events
- **Security audit** — dedicated security review panel for admins
- **Session tracking** — IP address and user-agent recorded on all sessions

### 3.7 Rate Limiting

Per-user rate limits configurable by admins, applied independently from token quotas. Prevents runaway automation or abuse without affecting other users.

---

## 4. System Architecture

### 4.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                                │
│  Next.js 16 App Router · React 19 · Zustand 5 · SWR · XYFlow 12   │
│  shadcn/ui · Tailwind CSS 4 · Framer Motion 12 · next-intl          │
└─────────────────────────────────┬───────────────────────────────────┘
                                  │ HTTPS / WebSocket
┌─────────────────────────────────▼───────────────────────────────────┐
│                         API LAYER                                   │
│  Next.js API Routes (114+ endpoints)                                │
│  Better Auth 1.4 (RBAC: admin / editor / user)                      │
│  Zod 4 validation on all inputs                                     │
│  Rate limiting · Audit logging · Analytics instrumentation          │
└──────┬──────────────────────────┬──────────────────────────────────┘
       │                          │
┌──────▼──────┐         ┌─────────▼────────────────────────────────┐
│  AUTH &     │         │            AI CORE                        │
│  SESSIONS   │         │  Vercel AI SDK 6.0 · MCP SDK 1.22        │
│             │         │  ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│  Better     │         │  │  Models  │ │  Agents  │ │Workflows │ │
│  Auth 1.4   │         │  │  Layer   │ │  Engine  │ │  Engine  │ │
│             │         │  └──────────┘ └──────────┘ └──────────┘ │
│  OAuth:     │         │  ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│  GitHub     │         │  │   RAG    │ │   MCP    │ │  Tools   │ │
│  Google     │         │  │ Pipeline │ │  Client  │ │  Kit     │ │
│  Microsoft  │         │  └──────────┘ └──────────┘ └──────────┘ │
└─────────────┘         └─────────────────────────────────────────┘
                                  │
┌─────────────────────────────────▼───────────────────────────────────┐
│                       DATA & STORAGE LAYER                          │
│                                                                     │
│  ┌─────────────────────────┐   ┌───────────────────────────────┐   │
│  │   PostgreSQL + pgvector  │   │      File Storage             │   │
│  │   Drizzle ORM 0.41       │   │  Vercel Blob · S3 · Local     │   │
│  │   30+ tables             │   └───────────────────────────────┘   │
│  │   Vector embeddings       │                                      │
│  │   Full-text search        │   ┌───────────────────────────────┐  │
│  └─────────────────────────┘   │      Cache Layer               │  │
│                                 │  Redis (optional) · Memory     │  │
│                                 └───────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                  │
┌─────────────────────────────────▼───────────────────────────────────┐
│                     EXTERNAL INTEGRATIONS                           │
│                                                                     │
│  LLM Providers:  OpenAI · Anthropic · Google · xAI · Groq          │
│                  OpenRouter · Ollama · Custom OpenAI-compatible      │
│                                                                     │
│  Tools & Data:   Exa (web search) · Playwright (browser)            │
│                  Cohere (reranking) · Stability/Fal (images)         │
│                                                                     │
│  MCP Ecosystem:  Any MCP-compatible server (SSE, stdio, WS)         │
│                                                                     │
│  Auth Providers: GitHub OAuth · Google OAuth · Microsoft OAuth      │
└─────────────────────────────────────────────────────────────────────┘
```

### 4.2 Chat Request Flow

```
User sends message
       │
       ▼
API Route: POST /api/chat
       │
       ├─ Auth middleware (Better Auth session check)
       ├─ Zod validation (message, model, tools config)
       ├─ Rate limit check
       ├─ Token quota check
       │
       ▼
Build system prompt
       │
       ├─ Agent instructions
       ├─ User preferences (name, display style)
       ├─ Admin-assigned system prompt
       ├─ MCP server customizations
       ├─ Current date/time injection
       │
       ▼
Resolve tools
       │
       ├─ Built-in tools (filtered by user permissions)
       ├─ MCP tools (filtered by user MCP access)
       ├─ RAG knowledge base tool (if enabled)
       │
       ▼
Vercel AI SDK: streamText()
       │
       ├─ Provider-specific model adapter
       ├─ Tool execution (parallel where possible)
       ├─ Streaming response back to client
       │
       ▼
Persist to database
       │
       ├─ ChatMessageTable (role, parts, metadata)
       ├─ Token usage tracking
       └─ Audit log entry
```

### 4.3 Agent Orchestration Flow

```
Orchestration request (workflow Agent node or direct API call)
       │
       ▼
agent-orchestrator.ts
       │
       ├─ Resolve target agent configuration
       ├─ Build agent-specific system prompt
       ├─ Apply tool filtering for agent
       │
       ▼
Agent execution loop
       │
       ├─ LLM call with agent instructions
       ├─ Tool invocation (invoke-agent for sub-agents)
       ├─ Step result recorded (output + token usage)
       ├─ Continue loop until completion signal
       │
       ▼
OrchestrationRunTable.steps[] updated
       │
       └─ Return structured result to caller (workflow or API)
```

### 4.4 RAG Pipeline Flow

```
Document Upload (API or UI)
       │
       ▼
Storage: file saved (Vercel Blob / S3 / Local)
       │
       ▼
Ingest trigger (POST /api/storage/rag-ingest)
       │
       ├─ Parse document (PDF → text, MD → text, etc.)
       ├─ Split into chunks (configurable size/overlap)
       ├─ Generate embeddings (OpenAI text-embedding-3-small)
       │
       ▼
PostgreSQL: DocumentChunkTable
       │
       ├─ embedding column (pgvector, 1536 dims)
       └─ search_tsvector column (PostgreSQL FTS)

                  ▼ (at query time)

RAG retrieval query
       │
       ├─ Vector similarity search (cosine, pgvector ANN index)
       ├─ Full-text keyword search (tsvector GIN index)
       ├─ Hybrid score fusion (RRF or weighted combine)
       ├─ Optional reranking (Cohere or compatible)
       │
       └─ Top-K chunks injected into LLM context
```

### 4.5 Workflow Execution Flow

```
Workflow execute (POST /api/workflow/[id]/execute)
       │
       ▼
Validate workflow DAG (cycle detection)
       │
       ▼
Topological sort of nodes
       │
       ▼
Execute nodes in dependency order:
       │
       ├─ Input node: receive initial parameters
       ├─ LLM node: call configured model with prompt template
       ├─ Tool node: invoke MCP or built-in tool
       ├─ Condition node: evaluate expression → route to branch
       ├─ HTTP node: external API call
       ├─ Template node: process text with variable substitution
       ├─ Agent node: delegate to agent orchestrator
       └─ Output node: collect and return structured result
       │
       ▼
WorkflowExecutionTable: persist run record
       │
       └─ Status, node history, duration, output
```

---

## 5. Database Schema

The database uses **PostgreSQL** with the `pgvector` extension. Managed via **Drizzle ORM 0.41** with migration-based schema evolution.

### Schema Overview (30+ Tables)

#### Identity & Authentication
| Table | Purpose |
|---|---|
| `UserTable` | User profiles, roles, preferences, ban status |
| `SessionTable` | Active auth sessions (IP, user-agent tracked) |
| `AccountTable` | OAuth provider account links (GitHub, Google, Microsoft) |
| `VerificationTable` | Email verification tokens |

#### Conversations
| Table | Purpose |
|---|---|
| `ChatThreadTable` | Conversation threads (title, userId, pinned) |
| `ChatMessageTable` | Messages (role, parts array, metadata, timestamps) |
| `ChatMessageEmbeddingTable` | Message embeddings for semantic thread search |
| `ThreadAttachmentTable` | File attachments (storageKey, MIME type, RAG status) |

#### Agents
| Table | Purpose |
|---|---|
| `AgentTable` | Agent definitions (instructions, tools, model, visibility) |
| `AgentInstallTable` | User → agent installation mappings |
| `AgentRatingTable` | Star ratings and reviews |

#### Skills
| Table | Purpose |
|---|---|
| `SkillTable` | Skill definitions (frontmatter, content, category) |
| `SkillInstallTable` | User → skill installations |
| `SkillRatingTable` | Community ratings |
| `SkillSubmissionTable` | Admin approval workflow state |

#### Workflows
| Table | Purpose |
|---|---|
| `WorkflowTable` | Workflow metadata (name, icon, description, tags) |
| `WorkflowNodeDataTable` | Node definitions (kind, config, UI position) |
| `WorkflowEdgeTable` | Directed edges between nodes |
| `WorkflowExecutionTable` | Run history (status, node history, duration) |
| `WorkflowVersionTable` | Versioned snapshots for rollback |

#### MCP
| Table | Purpose |
|---|---|
| `McpServerTable` | Server configs (transport, URL, credentials) |
| `McpToolCustomizationTable` | Per-user tool instructions |
| `McpServerCustomizationTable` | Per-user server instructions |
| `McpOAuthSessionTable` | In-flight OAuth state |

#### RAG
| Table | Purpose |
|---|---|
| `DocumentChunkTable` | Chunks with `pgvector` embedding + `tsvector` FTS |

#### Access Control
| Table | Purpose |
|---|---|
| `UserAccessLabelTable` | User group labels (name, color) |
| `UserLabelAssignmentTable` | User → label many-to-many |
| `UserMCPAccessTable` | User → MCP server grants |
| `UserModelAccessTable` | User → model allowlist (`provider:model`) |
| `UserToolPermissionsTable` | User → tool enable/disable |

#### Automation
| Table | Purpose |
|---|---|
| `CronTable` | Cron job definitions (pattern, agentId, enabled, nextRun) |
| `OrchestrationRunTable` | Multi-agent run records (steps, token totals) |

#### Sharing & Archiving
| Table | Purpose |
|---|---|
| `ChatExportTable` | Shared chat snapshots (expiresAt) |
| `ChatExportCommentTable` | Threaded comments on exports |
| `ArchiveTable` | Named content collections |
| `ArchiveItemTable` | Items within archives |
| `BookmarkTable` | Cross-content-type bookmarks |

---

## 6. API Surface Map

**114+ REST API endpoints** organized by domain. All endpoints require authentication unless marked public.

### Authentication
```
POST   /api/auth/[...all]          Better Auth routes (sign-in, sign-up, session)
GET    /api/user/details            Current user profile
GET    /api/user/preferences        User settings
GET    /api/user/allowed-tools      Tools the user has access to
```

### Chat & Threads
```
GET/POST       /api/chat                    List/create chats
GET/PUT/DELETE /api/chat/[threadId]         Thread CRUD
POST           /api/chat/title              Generate thread title
GET            /api/chat/models             Available models
WS             /api/chat/openai-realtime    Voice WebSocket
POST           /api/chat/export             Export thread
POST           /api/chat/temporary          Ephemeral chat
GET/POST       /api/thread/[id]/attachments Thread file attachments
```

### Agents
```
GET/POST       /api/agent                   List/create agents
GET/PUT/DELETE /api/agent/[id]              Agent CRUD
POST           /api/agent/[id]/install      Install to library
POST           /api/agent/[id]/rate         Submit rating
POST           /api/agent/ai               AI-assisted generation
GET            /api/agent/export/[id]       Export agent definition
POST           /api/agent/import            Import agent
```

### Workflows
```
GET/POST       /api/workflow                     List/create
GET/PUT/DELETE /api/workflow/[id]                Workflow CRUD
GET            /api/workflow/[id]/structure      Nodes & edges
POST           /api/workflow/[id]/execute        Execute workflow
GET            /api/workflow/[id]/executions     Run history
GET/POST       /api/workflow/[id]/versions       Version management
POST           /api/workflow/[id]/versions/[v]/restore  Restore version
GET            /api/workflow/templates           Browse templates
POST           /api/workflow/templates/[id]/clone Clone template
```

### MCP Servers
```
GET/POST       /api/mcp                          List/create servers
GET/PUT/DELETE /api/mcp/[id]                     Server CRUD
POST           /api/mcp/[id]/share               Share server config
GET            /api/mcp/health                   Health check all
GET            /api/mcp/list                     List available tools
GET/PUT        /api/mcp/server-customizations/[server]   Server instructions
GET/PUT        /api/mcp/tool-customizations/[s]/[t]      Tool instructions
```

### RAG & Storage
```
POST           /api/storage/upload              Upload file
POST           /api/storage/ingest              Ingest for RAG
GET            /api/storage/rag-status          Ingest status
DELETE         /api/storage/rag-delete          Delete documents
GET            /api/rag/documents               List documents
GET            /api/rag/documents/[key]/chunks  Get chunks
POST           /api/rag/search                  Semantic search
GET/PUT        /api/rag/config                  RAG configuration
```

### Skills
```
GET/POST       /api/skill                       List/create skills
GET/PUT/DELETE /api/skill/[id]                  Skill CRUD
POST           /api/skill/[id]/install          Install skill
POST           /api/skill/[id]/submit           Submit for review
GET            /api/skill/export/[id]           Export skill
```

### Automation
```
GET/POST       /api/cron                        List/create cron jobs
GET/PUT/DELETE /api/cron/[id]                   Cron CRUD
POST           /api/cron/[id]/run               Manual trigger
GET            /api/cron/[id]/logs              Execution logs
GET/POST       /api/webhook                     Manage webhooks
POST           /api/webhook/[id]/rotate-secret  Rotate signing key
POST           /api/orchestration               Start orchestration run
GET            /api/orchestration/[runId]       Get run status
```

### Admin
```
GET            /api/admin/users/(list)          User list
GET/PUT        /api/admin/users/[id]/model-access   Model allowlist
GET/PUT        /api/admin/users/[id]/mcp-access     MCP access
GET/PUT        /api/admin/users/[id]/tools          Tool permissions
GET/PUT        /api/admin/users/[id]/token-quota    Quota management
GET/PUT        /api/admin/users/[id]/rate-limits    Rate limits
GET            /api/admin/monitor/summary       Platform KPIs
GET            /api/admin/monitor/agents        Agent analytics
GET            /api/admin/monitor/workflows     Workflow metrics
GET            /api/admin/security-audit        Security events
GET            /api/admin/audit-log             Activity log
GET/PUT        /api/admin/settings              System configuration
GET/POST       /api/admin/pricing               Pricing tiers
```

### Utilities
```
GET            /api/health                      Platform health check
POST           /api/search                      Global search
GET            /api/tool-usage                  Tool analytics
POST           /api/telemetry/vitals            Client performance metrics
```

---

## 7. Integration Points

### LLM Providers

| Provider | Protocol | Notes |
|---|---|---|
| OpenAI | HTTPS REST | Official SDK; supports GPT-4.1, o4-mini, o3 |
| Anthropic | HTTPS REST | Official SDK; full Claude 4.x family |
| Google | HTTPS REST | Gemini 2.5/3.x via official SDK |
| xAI | HTTPS REST | Grok 3/4 via OpenAI-compatible API |
| Groq | HTTPS REST | Ultra-fast Llama 4, Qwen 3 inference |
| OpenRouter | HTTPS REST | Aggregated access to free model tier |
| Ollama | HTTP | Local inference on `OLLAMA_BASE_URL` |
| Custom | HTTPS REST | Any OpenAI-compatible endpoint |

### OAuth Providers

| Provider | Config |
|---|---|
| GitHub | `GITHUB_CLIENT_ID` + `GITHUB_CLIENT_SECRET` |
| Google | `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` |
| Microsoft | `MICROSOFT_CLIENT_ID` + `MICROSOFT_CLIENT_SECRET` + optional `MICROSOFT_TENANT_ID` |

### External Tool APIs

| Service | Purpose | Env Var |
|---|---|---|
| Exa | Web search & content extraction | `EXA_API_KEY` |
| Cohere | RAG result reranking | `COHERE_API_KEY` |
| Stability AI | Image generation | `STABILITY_API_KEY` |
| Fal.ai | Image generation | `FAL_API_KEY` |

### Infrastructure

| Component | Options |
|---|---|
| **File Storage** | Vercel Blob (default) · AWS S3 · Local filesystem |
| **Cache** | Redis via `REDIS_URL` · In-memory (automatic fallback) |
| **Database** | PostgreSQL (required) + pgvector extension |
| **Embeddings** | OpenAI `text-embedding-3-small` (default) · configurable via env |

### MCP Ecosystem

Neogen can connect to any MCP-compatible server using:
- **SSE transport** — HTTP server-sent events
- **stdio transport** — local process stdin/stdout
- **WebSocket transport** — bidirectional WS connection

The platform maintains an internal MCP server registry with health monitoring, per-user access control, and OAuth support for servers requiring federated authentication.

---

## 8. Deployment & Configuration

### Environment Variables Reference

#### Required
```bash
POSTGRES_URL=postgresql://...         # PostgreSQL connection string
BETTER_AUTH_SECRET=...                # Auth signing secret (random, 32+ chars)
```

#### LLM Providers (at least one required)
```bash
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
GOOGLE_GENERATIVE_AI_API_KEY=...
XAI_API_KEY=...
GROQ_API_KEY=gsk_...
OPENROUTER_API_KEY=sk-or-...
OLLAMA_BASE_URL=http://localhost:11434/api
OPENAI_COMPATIBLE_DATA=[{"name":"...","baseURL":"...","apiKey":"...","models":[...]}]
```

#### Auth & OAuth (optional)
```bash
DISABLE_EMAIL_SIGN_IN=true           # Disable email/password login
DISABLE_SIGN_UP=true                 # Prevent new registrations
GITHUB_CLIENT_ID=...
GITHUB_CLIENT_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_FORCE_ACCOUNT_SELECTION=true
MICROSOFT_CLIENT_ID=...
MICROSOFT_CLIENT_SECRET=...
MICROSOFT_TENANT_ID=...
MICROSOFT_FORCE_ACCOUNT_SELECTION=true
```

#### Storage
```bash
FILE_STORAGE_TYPE=local              # local | vercel-blob | s3
BLOB_READ_WRITE_TOKEN=...            # Vercel Blob (if vercel-blob)
AWS_ACCESS_KEY_ID=...                # AWS S3 credentials (if s3)
AWS_SECRET_ACCESS_KEY=...
AWS_REGION=us-east-1
AWS_S3_BUCKET=...
```

#### Cache & Performance
```bash
REDIS_URL=redis://...                # Optional; falls back to memory cache
```

#### RAG & Embeddings
```bash
EMBEDDING_DIMENSIONS=1536            # Vector dimensions (match embedding model)
EXA_API_KEY=...                      # Web search
COHERE_API_KEY=...                   # Reranking (optional)
```

#### Image Generation
```bash
STABILITY_API_KEY=...
FAL_API_KEY=...
```

#### Other
```bash
NO_HTTPS=1                           # Local dev without HTTPS
NEXT_RUNTIME=nodejs                  # Runtime override
```

### Infrastructure Requirements

| Component | Minimum | Recommended |
|---|---|---|
| PostgreSQL | 14+ with pgvector | 15+ with pgvector 0.7+ |
| Node.js | 18+ | 20 LTS |
| Storage | Local disk | Vercel Blob or S3 |
| Cache | None (memory) | Redis 7+ |
| RAM | 1 GB | 4 GB+ |

### Setup Commands
```bash
# 1. Install dependencies
pnpm install

# 2. Bootstrap environment
pnpm initial:env

# 3. Edit .env with your keys

# 4. Initialize database
pnpm db:migrate

# 5. Start development server
pnpm dev
# → http://localhost:3001

# 6. Production build
pnpm build
```

---

## 9. Tech Stack Reference

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.0.3 | Full-stack framework (App Router) |
| React | 19 | UI rendering |
| TypeScript | 5.9 | Type safety (strict mode) |
| Tailwind CSS | 4 | Utility-first styling |
| shadcn/ui + Radix UI | Latest | Accessible component library |
| Framer Motion | 12 | Animation and transitions |
| XYFlow | 12 | Visual workflow builder canvas |
| Zustand | 5 | Client-side state management |
| SWR | Latest | Server state caching and fetching |
| next-intl | Latest | Internationalization |

### Backend & AI

| Technology | Version | Purpose |
|---|---|---|
| Vercel AI SDK | 6.0 | LLM streaming, tool calling, embeddings |
| MCP SDK | 1.22 | Model Context Protocol client |
| LangChain | Latest | RAG document processing |
| Better Auth | 1.4 | Authentication with RBAC |
| Drizzle ORM | 0.41 | Type-safe database queries |
| PostgreSQL | 14+ | Primary database |
| pgvector | 0.7+ | Vector embeddings for RAG/search |
| Zod | 4 | Runtime validation |
| ioredis | Latest | Redis cache client |
| Playwright | 1.58 | Browser automation tool |

### Testing & Quality

| Technology | Version | Purpose |
|---|---|---|
| Vitest | 3.2 | Unit and integration tests |
| Playwright | 1.58 | End-to-end tests |
| Biome | 1.9 | Linting + formatting (replaces ESLint/Prettier) |

### Infrastructure & Tooling

| Technology | Version | Purpose |
|---|---|---|
| pnpm | 10.2 | Package management (ESM) |
| Node.js | 20 LTS | Runtime |
| Vercel | Latest | Deployment platform (optional) |
| Vercel Blob | Latest | File storage (optional) |

---

*Neogen Platform Overview — Version March 2026*
*For questions, contact the engineering team or refer to the repository README.*
