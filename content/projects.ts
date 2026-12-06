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
    "slug": "lead-generation",
    "title": "Lead-Generation Recommendation Engine",
    "kicker": "CyberAgora · United Pharmacies",
    "summary": "Three-stage AI recommendation pipeline for 1M customers and 26K+ products. Pivoted from collaborative filtering (0% hit rate) to a content-based + hybrid approach reaching 90.3% precision and 83.7% accuracy — a 4× lift over industry baselines.",
    "metrics": [
      "1M customers",
      "26K+ products",
      "83.7% accuracy",
      "90.3% precision",
      "SAR 10–19M projected impact"
    ],
    "stack": [
      "Python",
      "Flask",
      "implicit ALS",
      "pandas",
      "scikit-learn",
      "Multi-tenant APIs"
    ],
    "category": "Work — AI/Data Systems"
  },
  {
    "slug": "raabetxtrct",
    "title": "RaabetXtrct — Drug Enrichment API",
    "kicker": "CyberAgora",
    "summary": "Automated drug-metadata enrichment integrating OpenFDA, SFDA, and GPT extraction. Improved data completeness 47% and delivered a 335× cache speedup for downstream recommenders.",
    "metrics": [
      "26,697 items exported",
      "335× cache speedup",
      "47% data completeness gain"
    ],
    "stack": [
      "Flask",
      "OpenAI",
      "OpenFDA",
      "SFDA",
      "SQLite",
      "GCP"
    ],
    "category": "Work — AI/Data Systems"
  },
  {
    "slug": "customer-segmentation",
    "title": "CustomerSegmentation",
    "kicker": "CyberAgora · Persona engine",
    "summary": "Tenant-aware persona engine generating 1,023 buyer profiles from purchase patterns — enabling household-level targeting across multiple personas per customer account.",
    "metrics": [
      "1,023 buyer profiles",
      "Multi-tenant",
      "Household-level targeting"
    ],
    "stack": [
      "Flask",
      "MySQL",
      "SQLite",
      "OpenAI",
      "Anthropic",
      "scikit-learn"
    ],
    "category": "Work — AI/Data Systems"
  },
  {
    "slug": "demand-planning",
    "title": "Demand-Planning",
    "kicker": "CyberAgora · Forecasting service",
    "summary": "Forecasting microservice for store and warehouse demand using ARIMA + KNN/geospatial models on cached MSSQL windows, with new-store cold-start handling.",
    "metrics": [
      "36-month sales windows",
      "New-store forecasting"
    ],
    "stack": [
      "Flask",
      "ARIMA",
      "KNN",
      "MSSQL",
      "SQLite",
      "Docker",
      "GCP"
    ],
    "category": "Work — AI/Data Systems"
  }
];

export const sideProjects: Project[] = [
  {
    "slug": "job-applier",
    "title": "Job Applier — AI SaaS",
    "kicker": "Side product · End-to-end",
    "summary": "AI-powered SaaS for resume tailoring, ATS scoring, cover-letter generation, form-answer orchestration, and application analytics. Shipped FastAPI services with PostgreSQL, Redis, Stripe, dashboards, A/B testing views, Playwright + a11y tests, and full launch positioning.",
    "metrics": [
      "840 applications tracked",
      "67 dashboard routes",
      "Stripe billing live"
    ],
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Stripe",
      "Playwright"
    ],
    "category": "Side Project"
  },
  {
    "slug": "meme-coin",
    "title": "Meme Coin — Community Experiment",
    "kicker": "Side · Content & community mechanics",
    "summary": "A creative experiment in launch storytelling, on-chain token mechanics, and community content loops. Used as a testbed for visual identity, narrative pacing, and growth-loop design.",
    "stack": [
      "Solidity",
      "Web3",
      "Content Systems",
      "Community"
    ],
    "category": "Side Project"
  }
];

export const experimentProjects: Project[] = [
  {
    "slug": "paradroid",
    "title": "Paradroid",
    "kicker": "Hallucination-mitigating AI assistant",
    "summary": "Transformer-based assistant focused on reducing inaccurate outputs via custom axiomatic systems and retrieval-augmented reasoning. Optimized for edge / resource-constrained deployment.",
    "stack": [
      "Transformers",
      "RAG",
      "Edge inference"
    ],
    "category": "Engineering Experiment"
  },
  {
    "slug": "rust-net-monitor",
    "title": "Real-Time Network Traffic Monitor",
    "kicker": "Rust · Multi-threaded",
    "summary": "Per-PID bandwidth analyzer in Rust with packet capture, multi-threaded processing, and an Iced GUI rendering live network activity.",
    "stack": [
      "Rust",
      "Iced",
      "Multi-threading",
      "Packet capture"
    ],
    "category": "Engineering Experiment"
  },
  {
    "slug": "symphonia",
    "title": "Symphonia",
    "kicker": "Collaborative music library",
    "summary": "Full-stack Next.js + Supabase web app for shared music libraries with personalized tagging and Spotify integration.",
    "stack": [
      "Next.js",
      "React",
      "Supabase",
      "Spotify API"
    ],
    "category": "Engineering Experiment"
  },
  {
    "slug": "horus-wallet",
    "title": "Horus Wallet WordPress Plugin",
    "kicker": "Web3 · WooCommerce",
    "summary": "WordPress plugin integrating Horus Wallet (Web3) with Firebase auth and social logins — wallet creation, transaction signing, NFT minting, and WooCommerce checkout.",
    "stack": [
      "PHP",
      "WordPress",
      "Firebase",
      "Solidity",
      "WooCommerce"
    ],
    "category": "Engineering Experiment"
  },
  {
    "slug": "codeforces-analytics",
    "title": "Codeforces Analytics",
    "kicker": "Data aggregation & analysis",
    "summary": "Database-driven app to scrape, store, and visualize Codeforces user and problem-set data — schema design, scraper, and query layer.",
    "stack": [
      "Python",
      "SQL",
      "Web scraping",
      "Visualization"
    ],
    "category": "Engineering Experiment"
  },
  {
    "slug": "cpp-search-engine",
    "title": "C++ Search Engine",
    "kicker": "PageRank + CTR ranking",
    "summary": "Search engine processing logical-operator queries with PageRank + dynamic Click-Through-Rate ranking on a web graph — iterative search and webpage opening.",
    "stack": [
      "C++",
      "PageRank",
      "Information retrieval"
    ],
    "category": "Engineering Experiment"
  }
];
