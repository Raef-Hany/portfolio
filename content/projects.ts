export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  metrics?: string[];
  stack: string[];
  category: string;
};

export const workProjects: Project[] = [
  {
    "slug": "recommendation-engine",
    "title": "Two-way Recommendation Engine",
    "kicker": "CyberAgora | R&D Engineer, Jun 2025 - Present",
    "summary": "Recommends the products a customer should see, and the customers to target for a product. Built for a pharmacy retailer and a water-delivery company with content scoring, ALS matrix factorization and a hybrid blend, served through a multi-tenant API. Found a data leak behind an earlier 90% hit rate and rebuilt the evaluation on time-based hold-outs.",
    "metrics": [
      "1M+ interactions",
      "170K+ customers",
      "28.6% hit rate@10",
      "2.66x average lift",
      "~109 ms per request"
    ],
    "stack": [
      "Python",
      "ALS",
      "Content scoring",
      "Hybrid ranking",
      "Multi-tenant API"
    ],
    "category": "Work: AI Engineering"
  },
  {
    "slug": "analytics-agent",
    "title": "WhatsApp and Slack Analytics Agent",
    "kicker": "CyberAgora | Staging pilot",
    "summary": "An AI agent that turns plain questions into safe, read-only database queries via tool calling and MCP. A permission check runs before every answer, each customer's data stays separate, and webhooks are signed.",
    "metrics": [
      "Read-only queries",
      "Per-tenant isolation",
      "Staging pilot"
    ],
    "stack": [
      "MCP",
      "Tool calling",
      "WhatsApp",
      "Slack",
      "RBAC"
    ],
    "category": "Work: AI Engineering"
  },
  {
    "slug": "evaluation-performance",
    "title": "Evaluation Harness and Performance",
    "kicker": "CyberAgora | Evaluation",
    "summary": "38 real business questions run after every change, with traced runs in LangSmith. Prompt caching and model routing cut one test query from 17.5s to 10.4s and one step from 5.28s to about 77ms.",
    "metrics": [
      "38 evaluation questions",
      "17.5s to 10.4s",
      "5.28s to ~77ms"
    ],
    "stack": [
      "LangSmith",
      "Prompt caching",
      "Model routing"
    ],
    "category": "Work: AI Engineering"
  },
  {
    "slug": "infrastructure",
    "title": "Cloud and Infrastructure",
    "kicker": "CyberAgora | Platform",
    "summary": "Runs services on Docker and Kubernetes (AWS EKS, GCP) with CI/CD, GitOps and monitoring.",
    "stack": [
      "Docker",
      "Kubernetes",
      "ArgoCD",
      "Helm",
      "Prometheus",
      "Grafana",
      "ELK"
    ],
    "category": "Work: Infrastructure"
  },
  {
    "slug": "webdbtech",
    "title": "Back-end and Blockchain Projects",
    "kicker": "WebDBTech | Software Engineer, Dec 2023 - Mar 2026",
    "summary": "Part-time, project-based back ends and integrations for remote clients, including blockchain, crypto wallets and payment transactions. Owned each project from the client's problem through launch and support.",
    "stack": [
      "Node.js",
      "Nest.js",
      "TypeScript",
      "PHP",
      "Django"
    ],
    "category": "Work: Back End"
  }
];

export const sideProjects: Project[] = [
  {
    "slug": "job-applier",
    "title": "AI Job Applier",
    "kicker": "AI SaaS product | 2026 - Present",
    "summary": "Owned end to end, alone: product, FastAPI and Next.js code, PostgreSQL, Redis, Docker, Stripe billing, API keys and rate limits, then launch. Built AI agents with LangSmith tracing and ran an external alpha with real users.",
    "metrics": [
      "392 tests",
      "External alpha"
    ],
    "stack": [
      "FastAPI",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Stripe",
      "LangSmith"
    ],
    "category": "Side Project"
  },
  {
    "slug": "lattica-identity",
    "title": "Lattica SDK Identity Research",
    "kicker": "Sep 2026 | Open research",
    "summary": "Checked a published SDK against its public specification: 0 of 126 real IDs matched. Wrote a spec-based implementation that matched 126 of 126, with tests and a fresh-install reproduction.",
    "metrics": [
      "0 of 126 matched",
      "126 of 126 matched"
    ],
    "stack": [
      "Specification testing",
      "Reproducible tests"
    ],
    "category": "Research"
  }
];

export const experimentProjects: Project[] = [
  {
    "slug": "paradroid",
    "title": "Paradroid",
    "kicker": "Undergraduate thesis | Sep 2024 - Jun 2025",
    "summary": "Co-built a multi-agent reasoning system with a Logic Verifier Agent and a knowledge graph. Fine-tuned Llama 3.2 3B with LoRA, served with vLLM and Ollama.",
    "stack": [
      "Llama 3.2 3B",
      "LoRA",
      "vLLM",
      "Ollama",
      "Knowledge graph"
    ],
    "category": "Research"
  },
  {
    "slug": "ethereum-eip",
    "title": "Ethereum EIP",
    "kicker": "Open-source contribution",
    "summary": "Contributed to an Ethereum Improvement Proposal (EIP), a public design specification.",
    "stack": [
      "Ethereum",
      "EIP",
      "Open source"
    ],
    "category": "Open Source"
  }
];

