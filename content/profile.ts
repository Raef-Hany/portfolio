export const profile = {
  name: "Raef Hany",
  fullName: "Raef Hany Samuel Abd El Masih",
  headline:
    "AI Engineer: recommendation systems, LLM agents and evaluation. I build AI that ships into production and measure it honestly.",
  subheadline:
    "At CyberAgora I built a two-way recommendation engine on 1M+ interactions from 170K+ customers, plus a read-only analytics agent in WhatsApp and Slack. I own work from the client's problem through launch and support.",
  location: "AI Engineer | Cairo, Egypt | Remote",
  email: "raefhany123@aucegypt.edu",
  links: {
    github: "https://github.com/Raef-Hany",
    linkedin: "https://www.linkedin.com/in/raef-hany-samuel-abd-el-masih/",
    resume: "/images/resume.pdf"
  },
  metrics: [
    { value: "1M+", label: "interactions from 170K+ customers", context: "pharmacy and water-delivery data behind the recommendation engine" },
    { value: "28.6%", label: "hit rate@10 on 32,518 pharmacy customers", context: "time-based hold-out evaluation, after fixing a data leak behind an earlier 90% figure" },
    { value: "2.66x", label: "average lift finding new buyers", context: "measured across five time windows" },
    { value: "~109 ms", label: "per product-to-customer request", context: "served through a multi-tenant API" },
    { value: "38", label: "business questions run after every change", context: "evaluation harness traced with LangSmith" }
  ],
  schemaSkills: [
    "Recommender systems",
    "LLM agents",
    "MCP",
    "LangGraph",
    "Evaluations",
    "RAG",
    "Python",
    "FastAPI",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "Kubernetes",
    "Ethereum"
  ],
  education: {
    school: "The American University in Cairo (AUC)",
    degree: "BSc in Computer Science",
    dates: "Sep 2021 - Jun 2025",
    note: "Empower Scholarship recipient, chosen from tens of thousands of applicants."
  },
  skills: [
    {
      cluster: "AI Engineering & Governance",
      items: ["Recommender systems", "ALS matrix factorization", "Hybrid ranking", "Time-based evaluation", "Agentic AI", "LangGraph", "Claude Agent SDK", "OpenAI Agents SDK", "MCP", "Tool calling", "Structured output", "Guardrails", "Permission checks", "RBAC", "OAuth/SSO", "Tenant data isolation", "Evaluations", "LangSmith", "RAG", "pgvector", "Prompt caching", "Inference routing", "Llama, Mistral, Qwen", "vLLM", "Ollama", "LoRA", "Arabic dialect evaluation"]
    },
    {
      cluster: "Backend & Cloud",
      items: ["Python", "FastAPI", "Flask", "Django", "TypeScript", "Node.js", "Nest.js", "PHP", "Go", "PostgreSQL", "Redis", "ClickHouse", "REST", "GraphQL", "Playwright", "Docker", "Kubernetes", "AWS EKS", "GCP", "Helm", "ArgoCD", "Terraform", "CI/CD", "OpenShift", "Air-gapped deployment", "Prometheus", "Grafana", "ELK"]
    },
    {
      cluster: "Blockchain",
      items: ["Ethereum", "Solidity", "ERC-20/721", "ethers.js", "Wallets"]
    },
    {
      cluster: "Spoken Languages",
      items: ["Arabic (native)", "English (fluent)", "French (basic)", "Spanish (beginner)"]
    }
  ]
};
