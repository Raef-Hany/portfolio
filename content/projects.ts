export type ProjectIcon = "bar-chart" | "brain" | "circuit" | "database" | "line-chart" | "music" | "network" | "shield";

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  details: string[];
  metrics?: string[];
  stack: string[];
  icon: ProjectIcon;
  media: {
    poster: string;
    webm?: string;
    mp4?: string;
    label: string;
  };
  category: "AI Product" | "Growth/Data" | "Systems" | "Creative";
};

export const featuredProjects: Project[] = [
  {
    slug: "job-applier",
    title: "Job Applier AI SaaS",
    kicker: "Featured growth/product build",
    summary:
      "An AI-powered SaaS workflow for resume tailoring, ATS scoring, cover-letter generation, form-answer orchestration, and application analytics.",
    details: [
      "Built FastAPI services with PostgreSQL, Redis, Stripe, auth/account routes, and GPT-backed intelligence workflows.",
      "Shipped dashboard analytics, application tracking, search analytics, A/B testing views, CSV export, resumes, and cover letters.",
      "Paired product engineering with positioning, landing-page messaging, pricing notes, launch assets, runbooks, Playwright, and accessibility tests."
    ],
    metrics: ["840 applications tracked", "392 tests noted", "67 dashboard routes"],
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "PostgreSQL", "Redis", "Stripe", "Playwright"],
    icon: "brain",
    media: {
      poster: "/media/ai-product-poster.svg",
      webm: "/media/ai-product.webm",
      label: "Abstract AI product cockpit with resume, score, answers, and funnel signals"
    },
    category: "AI Product"
  },
  {
    slug: "lead-generation",
    title: "Lead-Generation Recommendation Engine",
    kicker: "Measured recommendation systems",
    summary:
      "A multi-tenant recommendation microservice using content-based strategies, ALS matrix factorization, and hybrid scoring for pharmacy and FMCG datasets.",
    details: [
      "Pivoted from a collaborative filtering assumption after evidence showed a 0% hit rate in the target context.",
      "Built content-based and hybrid strategies around product categories, persona signals, buyer intent, and matrix factorization where useful.",
      "Designed tenant-aware APIs, model registry loading, metrics, auth, rate limiting, and stakeholder-facing performance narratives."
    ],
    metrics: ["1M customers", "13K+ items", "83.7% accuracy", "90.3% precision"],
    stack: ["Python", "Flask", "implicit ALS", "pandas", "scikit-learn", "Multi-tenant APIs"],
    icon: "network",
    media: {
      poster: "/media/recommendation-graph-poster.svg",
      webm: "/media/recommendation-graph.webm",
      label: "Recommendation graph of customers, products, categories, and buyer intent"
    },
    category: "Growth/Data"
  }
];

export const supportingProjects: Project[] = [
  {
    slug: "raabetxtrct",
    title: "RaabetXtrct",
    kicker: "AI drug metadata extraction API",
    summary: "OpenAI, OpenFDA, and SFDA/Wasfaty enrichment powering drug metadata for downstream recommendation systems.",
    details: ["SQLite cache", "26,697-item export", "Monitoring, API auth, and health checks"],
    metrics: ["335x cache speedup", "48 export columns"],
    stack: ["Flask", "OpenAI", "OpenFDA", "SQLite", "GCP"],
    icon: "database",
    media: {
      poster: "/media/data-constellation-poster.svg",
      webm: "/media/data-constellation.webm",
      label: "Pharmaceutical data constellation with clean medical data points"
    },
    category: "AI Product"
  },
  {
    slug: "customer-segmentation",
    title: "CustomerSegmentation",
    kicker: "Persona generation and segmentation",
    summary: "Tenant-aware Flask API for purchase-pattern personas, demographic inference, and Lead-Generation integration.",
    details: ["Multi-tenant MySQL/SQLite", "AI persona generation", "Recommendation-data export"],
    metrics: ["1,023 buyer profiles"],
    stack: ["Flask", "MySQL", "SQLite", "OpenAI", "Anthropic", "scikit-learn"],
    icon: "circuit",
    media: { poster: "/media/data-constellation-poster.svg", label: "Segmented customer profile system" },
    category: "Growth/Data"
  },
  {
    slug: "demand-planning",
    title: "Demand-Planning",
    kicker: "Forecasting API",
    summary: "Forecasting microservice for store and warehouse needs using ARIMA, KNN/geospatial forecasting, and cached MSSQL data.",
    details: ["36-month sales windows", "New-store forecasting", "Docker/GCP deployment"],
    stack: ["Flask", "ARIMA", "KNN", "MSSQL", "SQLite", "Docker", "GCP"],
    icon: "line-chart",
    media: { poster: "/media/recommendation-graph-poster.svg", label: "Forecasting lines over a dark operational dashboard" },
    category: "Systems"
  },
  {
    slug: "oss",
    title: "OSS Enterprise SaaS",
    kicker: "Large Laravel operations platform",
    summary: "Multi-tenant Laravel 12 platform with AI assistants, WhatsApp, ZATCA, Wasfaty, NPHIES, and permissioned tool workflows.",
    details: ["Permissioned AI tools", "Audit patterns", "Enterprise integrations"],
    stack: ["Laravel", "Livewire", "Tailwind", "Redis", "Prism", "Multi-tenancy"],
    icon: "shield",
    media: { poster: "/media/hero-loop-poster.svg", label: "Enterprise command system with permissioned AI tools" },
    category: "Systems"
  },
  {
    slug: "symphonia",
    title: "Symphonia",
    kicker: "Music and creator identity",
    summary: "Collaborative music library web app with Spotify integration, built with Next.js and Supabase.",
    details: ["Shared music libraries", "Personalized tagging", "Creator-oriented UX"],
    stack: ["Next.js", "React", "Supabase", "Spotify API"],
    icon: "music",
    media: {
      poster: "/media/music-code-poster.svg",
      webm: "/media/music-code.webm",
      label: "Music soundwaves becoming code and product dashboards"
    },
    category: "Creative"
  },
  {
    slug: "creative-lab",
    title: "Creative Lab",
    kicker: "Content and community experiments",
    summary: "A safe space for experiments in visual identity, launch storytelling, creative systems, and community content mechanics.",
    details: ["Content systems", "Launch thinking", "Portfolio motion direction"],
    stack: ["Strategy", "Content", "Motion", "Community"],
    icon: "bar-chart",
    media: { poster: "/media/music-code-poster.svg", label: "Creative lab of content, sound, and launch signals" },
    category: "Creative"
  }
];
