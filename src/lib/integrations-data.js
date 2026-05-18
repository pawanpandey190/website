export const categories = ['All', 'ERP', 'CRM', 'DB', 'Cloud', 'LLM', 'Tools']

export const integrations = [
  {
    name: 'SAP HANA Cloud',
    category: 'ERP',
    desc: 'Real-time access to SAP HANA Cloud data via MCP.',
    hasMcpServer: true
  },
  {
    name: 'SAP S/4HANA',
    category: 'ERP',
    desc: 'Connect S/4HANA business processes through Joule MCP.',
    hasMcpServer: true
  },
  {
    name: 'Salesforce',
    category: 'CRM',
    desc: 'Agentforce-compatible MCP integration for CRM data.',
    hasMcpServer: true
  },
  {
    name: 'MuleSoft',
    category: 'ERP',
    desc: 'Enterprise integration via MuleSoft Anypoint MCP.',
    hasMcpServer: true
  },
  {
    name: 'PostgreSQL',
    category: 'DB',
    desc: 'Direct SQL access with pgvector for hybrid RAG.',
    hasMcpServer: false
  },
  {
    name: 'Snowflake',
    category: 'DB',
    desc: 'Cloud data warehouse integration for analytics.',
    hasMcpServer: false
  },
  {
    name: 'MongoDB',
    category: 'DB',
    desc: 'Document database with aggregation pipeline support.',
    hasMcpServer: false
  },
  {
    name: 'Apache Kafka',
    category: 'DB',
    desc: 'Real-time event streaming for live data pipelines.',
    hasMcpServer: false
  },
  {
    name: 'Databricks',
    category: 'DB',
    desc: 'Lakehouse analytics and ML platform integration.',
    hasMcpServer: false
  },
  {
    name: 'Neo4j',
    category: 'DB',
    desc: 'Graph database for relationship intelligence.',
    hasMcpServer: false
  },
  {
    name: 'Redis',
    category: 'DB',
    desc: 'In-memory key-value store for caching and sessions.',
    hasMcpServer: false
  },
  {
    name: 'Anthropic Claude',
    category: 'LLM',
    desc: 'Claude 3.5+ models via Anthropic API.',
    hasMcpServer: false
  },
  {
    name: 'OpenAI',
    category: 'LLM',
    desc: 'GPT-4o and o1 series via OpenAI API.',
    hasMcpServer: false
  },
  {
    name: 'Google Gemini',
    category: 'LLM',
    desc: 'Gemini 1.5 Pro and Flash models.',
    hasMcpServer: false
  },
  {
    name: 'Azure OpenAI',
    category: 'LLM',
    desc: 'Enterprise-grade OpenAI models on Azure.',
    hasMcpServer: false
  },
  {
    name: 'Cohere',
    category: 'LLM',
    desc: 'Command R+ for enterprise RAG workloads.',
    hasMcpServer: false
  },
  {
    name: 'Ollama',
    category: 'LLM',
    desc: 'Self-hosted models — data never leaves your perimeter.',
    hasMcpServer: false
  },
  {
    name: 'Amazon S3',
    category: 'Cloud',
    desc: 'Object storage for documents and files.',
    hasMcpServer: false
  },
  {
    name: 'Azure Blob Storage',
    category: 'Cloud',
    desc: 'Microsoft Azure object storage integration.',
    hasMcpServer: false
  },
  {
    name: 'Google Cloud Storage',
    category: 'Cloud',
    desc: 'GCP object storage for enterprise data.',
    hasMcpServer: false
  }
]
