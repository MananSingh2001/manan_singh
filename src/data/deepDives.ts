import type { NodeTone } from "@/data/portfolio";

export interface DeepDiveEntry {
  id: string;
  eyebrow: string;
  title: string;
  headlineMetric: string;
  pipeline: string[];
  pipelineAccent: "gold" | "cyan" | "emerald" | "pink";
  metrics: Array<{
    label: string;
    valueText: string;
    delta: string;
    fillPct: number;
    tone: NodeTone;
  }>;
  problem: string;
  architecture: string[];
  guardrails: string[];
  impact: string;
  stack: string[];
  links?: Array<{ label: string; href: string }>;
}

export const DEEP_DIVES: Record<string, DeepDiveEntry> = {
  "mfe-platform": {
    id: "mfe-platform",
    eyebrow: "HCLSoftware · 02 // ROOTS · System 01",
    title: "Micro-Frontend Platform",
    headlineMetric: "~75% Faster Releases · #1 Contributor (446 Commits)",
    pipeline: ["Host Shell", "Module Federation", "Runtime Widget Registry", "10+ Independent Teams"],
    pipelineAccent: "gold",
    metrics: [
      {
        label: "Release Coordination",
        valueText: "2–3 wks → 1–2 days",
        delta: "-75%",
        fillPct: 92,
        tone: "gold",
      },
      {
        label: "Core Repo Ownership",
        valueText: "446 commits",
        delta: "#1",
        fillPct: 96,
        tone: "emerald",
      },
    ],
    problem:
      "10+ enterprise product teams were bottlenecked by a single monolithic frontend release train, requiring 2–3 weeks of coordination for even small dashboard updates.",
    architecture: [
      "Designed a React + TypeScript Module Federation host shell decoupled from remote feature bundles.",
      "Built a registry-driven runtime widget loading contract so new modules mount dynamically with zero host rebuilds.",
      "Standardized shared dependency singletons, cross-app routing, and runtime environment config injection.",
    ],
    guardrails: [
      "Strict version-compatibility contracts prevent duplicate React/state instances across federated remotes.",
      "CI validation pipelines gate remote manifests before promotion across staging and production.",
      "Isolated error boundaries ensure a failing remote widget never crashes the entire platform shell.",
    ],
    impact:
      "Enabled 10+ product teams to deploy independently, cutting cross-team release coordination ~75% (from 2–3 weeks down to 1–2 days). Recognized as the #1 contributor with 446 core commits.",
    stack: ["React", "TypeScript", "Module Federation", "Runtime Widget Registry", "Jenkins CI/CD"],
  },

  "iam-bff-devops": {
    id: "iam-bff-devops",
    eyebrow: "HCLSoftware · 02 // ROOTS · System 02",
    title: "Enterprise IAM, BFF & Cloud Delivery",
    headlineMetric: "-30% API Latency · +30% Cross-Team Efficiency",
    pipeline: ["10+ Apps", "Keycloak OIDC/SSO (Server RBAC)", "Node.js / GraphQL BFF", "Cloud Services"],
    pipelineAccent: "cyan",
    metrics: [
      {
        label: "API Latency Reduction",
        valueText: "BFF Aggregation",
        delta: "-30%",
        fillPct: 78,
        tone: "cyan",
      },
      {
        label: "Cross-Team Efficiency",
        valueText: "Unified Auth & Contracts",
        delta: "+30%",
        fillPct: 80,
        tone: "emerald",
      },
    ],
    problem:
      "Ten+ distributed enterprise applications needed unified zero-trust authentication, fine-grained server-side authorization, and fewer chatty client-to-service round trips.",
    architecture: [
      "Integrated Keycloak, OIDC, OAuth2, and SSO with synchronized session lifecycle handling across federated apps.",
      "Implemented a Node.js + GraphQL Backend-for-Frontend (BFF) aggregating downstream REST services into single typed payloads.",
      "Containerized delivery pipelines using Docker, Kubernetes, GCP Cloud Run, AWS, Jenkins CI/CD, and GitHub Actions.",
    ],
    guardrails: [
      "Server-side RBAC and JWT verification enforced at the BFF edge rather than trusting client flags.",
      "Synchronized silent token refresh and cross-tab logout prevent stale or orphaned sessions.",
      "Automated build/test/deploy stages in Jenkins & GitHub Actions keep releases repeatable across environments.",
    ],
    impact:
      "Cut API latency by ~30% and boosted cross-team engineering efficiency by ~30% across 10+ distributed enterprise applications.",
    stack: [
      "Keycloak",
      "OIDC",
      "OAuth2",
      "SSO",
      "JWT",
      "Server-side RBAC",
      "Node.js",
      "GraphQL",
      "Docker",
      "Kubernetes",
      "GCP Cloud Run",
      "AWS",
      "Jenkins CI/CD",
      "GitHub Actions",
    ],
  },

  "ui-lead-perf": {
    id: "ui-lead-perf",
    eyebrow: "HCLSoftware · 03 // BRANCHES · Leadership & Perf",
    title: "Acting UI Lead & Performance Overhaul",
    headlineMetric: "LCP 4.2s → 1.7s (-60%) · Interaction Latency -50%",
    pipeline: ["Profiling & Audits", "Code Splitting / Lazy Load", "Redux Toolkit", "Jest + RTL CI"],
    pipelineAccent: "emerald",
    metrics: [
      {
        label: "Next.js 15 LCP",
        valueText: "4.2s → 1.7s",
        delta: "-60%",
        fillPct: 90,
        tone: "emerald",
      },
      {
        label: "Interaction Latency (RTK)",
        valueText: "10+ enterprise apps",
        delta: "-50%",
        fillPct: 82,
        tone: "cyan",
      },
    ],
    problem:
      "Data-dense enterprise dashboards suffered slow Largest Contentful Paint (4.2s) and sluggish state interactions while a 4-engineer squad scaled delivery across multiple repos.",
    architecture: [
      "Executed route-level code splitting, dynamic lazy loading, and asset optimization across Next.js 15.",
      "Led Redux Toolkit migration across 10+ apps to normalize state updates and cut unnecessary re-renders.",
      "Shipped the Release Management Visualization module for real-time CI/CD pipeline visibility and engineering-metrics tracking.",
    ],
    guardrails: [
      "Established Jest + React Testing Library as the team's automated quality baseline across critical UI flows.",
      "Code review was the #1 contribution area in 2026 (35%), enforcing TypeScript strictness and performance budgets.",
      "Mentored a 4-engineer squad through architecture RFCs and sprint delivery.",
    ],
    impact:
      "Promoted twice in under 3 years; reduced LCP by ~60% (4.2s → 1.7s), lowered interaction latency by ~50%, and delivered real-time CI/CD release visibility org-wide.",
    stack: ["Next.js 15", "Core Web Vitals", "Redux Toolkit", "Jest", "React Testing Library", "TypeScript"],
  },

  "project-atlas": {
    id: "project-atlas",
    eyebrow: "03 // BRANCHES · 3D & Full-Stack Craft",
    title: "project-atlas — Luxury & Adventure Travel Planner",
    headlineMetric: "Interactive 3D Globe · Real-Time Itineraries",
    pipeline: ["Next.js", "Three.js 3D Globe + GSAP", "Mapbox GL", "Supabase Real-Time"],
    pipelineAccent: "cyan",
    metrics: [
      {
        label: "Full-Stack Craft",
        valueText: "3D + Maps + Auth",
        delta: "SHIPPED",
        fillPct: 88,
        tone: "cyan",
      },
    ],
    problem:
      "Standard travel planners feel static and tabular. project-atlas explores how real-time itinerary tools can coexist with fluid WebGL 3D immersion.",
    architecture: [
      "Built on Next.js App Router with Supabase PostgreSQL, Auth (email + GitHub OAuth), and Storage.",
      "Engineered an animated Three.js hero globe/starfield choreographed with GSAP and Framer Motion.",
      "Integrated Mapbox GL destination discovery, drag-and-drop itinerary builder, wishlists, and user reviews.",
    ],
    guardrails: [
      "Automated CI/CD deployment to Vercel on push to main via GitHub Actions.",
      "Scoped Supabase Auth session handling and environment-isolated credentials.",
    ],
    impact:
      "Demonstrates end-to-end product engineering uniting WebGL 3D visual craft, interactive mapping, and full-stack real-time persistence.",
    stack: ["Next.js 16", "TypeScript", "Three.js", "GSAP", "Mapbox GL", "Supabase", "Tailwind CSS"],
    links: [{ label: "GitHub", href: "https://github.com/MananSingh2001/project-atlas" }],
  },

  "open-source": {
    id: "open-source",
    eyebrow: "03 // BRANCHES · Open Source Ecosystem",
    title: "Open Source & Developer Tooling",
    headlineMetric: "vitejs/vite (79k+ ★) · Official MCP Registry · 20+ Repos",
    pipeline: ["Community Issues", "TypeScript / Docs PRs", "Upstream Review", "Registry Publish"],
    pipelineAccent: "gold",
    metrics: [
      {
        label: "Ecosystem Reach",
        valueText: "vitejs/vite",
        delta: "79k+ ★",
        fillPct: 95,
        tone: "gold",
      },
    ],
    problem:
      "Giving back to the core tooling powering modern frontend and AI-agent engineering while keeping published packages clean and discoverable.",
    architecture: [
      "Contributed browser-compatibility & Node.js polyfill troubleshooting guidance to vitejs/vite (PR #21917).",
      "Published @manansiingh/figma-react-mcp-server on npm and registered it on the Official Model Context Protocol Registry.",
      "Maintains 20+ public repositories covering RAG evaluation, MFE orchestration, IAM, and async audit logging.",
    ],
    guardrails: [
      "Clear reproduction notes, minimal focused diffs, and adherence to upstream maintainer guidelines.",
    ],
    impact:
      "Public track record across Vite, Official MCP Registry, and full-stack engineering repositories.",
    stack: ["vitejs/vite", "Model Context Protocol Registry", "npm", "TypeScript", "Open Source"],
    links: [
      { label: "vitejs/vite PR", href: "https://github.com/vitejs/vite/pull/21917" },
      { label: "MCP Registry", href: "https://registry.modelcontextprotocol.io" },
      { label: "GitHub Profile", href: "https://github.com/MananSingh2001" },
    ],
  },

  "langgraph-mcp": {
    id: "langgraph-mcp",
    eyebrow: "HCLSoftware · 04 // CANOPY · Production AI",
    title: "Production LangGraph + MCP Backend",
    headlineMetric: "Multi-Agent Enterprise DevOps Runtime",
    pipeline: ["WebSocket / REST", "LangGraph Multi-Agent", "MCP Servers", "DevOps Tooling (PG + Liquibase)"],
    pipelineAccent: "gold",
    metrics: [
      {
        label: "Production Agent Runtime",
        valueText: "LangGraph + MCP",
        delta: "LIVE",
        fillPct: 92,
        tone: "gold",
      },
    ],
    problem:
      "Enterprise DevOps engineers needed an AI assistant capable of operating real internal tooling reliably across multi-turn sessions — without losing state or executing unsafe calls.",
    architecture: [
      "Engineered a Python/LangGraph multi-agent orchestration backend invoking internal DevOps tools via MCP servers.",
      "Built PostgreSQL + Liquibase persistence for conversation threads, task modes, and execution history.",
      "Exposed real-time task metadata across both WebSocket streams and REST endpoints.",
    ],
    guardrails: [
      "Implemented agent resume-flow support so interrupted runs recover cleanly without repeating destructive steps.",
      "Hardened provider-validation boundaries to catch malformed tool schemas and LLM payload anomalies early.",
      "Human-in-the-loop checkpoints gate sensitive DevOps mutations.",
    ],
    impact:
      "Powers HCLSoftware's production AI DevOps assistant with durable persistence, auditable task metadata, and resilient MCP tool orchestration.",
    stack: ["Python", "LangGraph", "MCP Servers", "PostgreSQL", "Liquibase", "WebSocket", "REST"],
  },

  sourcebound: {
    id: "sourcebound",
    eyebrow: "04 // CANOPY · Grounded RAG Assistant",
    title: "sourcebound",
    headlineMetric: "Retrieval MRR 0.73 → 0.94 (+28.8% via Cohere Cross-Encoder)",
    pipeline: ["Docs", "Chunking / Embeddings", "pgvector", "Cohere Rerank", "Refusal Guard", "Inline Citations"],
    pipelineAccent: "pink",
    metrics: [
      {
        label: "Retrieval MRR",
        valueText: "0.73 → 0.94",
        delta: "+28.8%",
        fillPct: 94,
        tone: "dual",
      },
      {
        label: "Hit-Rate@5 (Reranked)",
        valueText: "91.9% → 100%",
        delta: "37 Qs",
        fillPct: 100,
        tone: "emerald",
      },
    ],
    problem:
      "Naive RAG systems hallucinate confidently when a document corpus lacks coverage, and pure vector similarity frequently ranks the right chunk 2nd or 3rd.",
    architecture: [
      "Ingests Markdown/text documents with overlapping chunking into pgvector using OpenRouter embeddings.",
      "Pulls a 20-candidate pool and reorders with Cohere rerank-v3.5 cross-encoder before grounded generation via Groq.",
      "Includes a reproducible CI eval harness measuring hit-rate@k, MRR, keyword recall, and separate LLM-as-judge faithfulness.",
    ],
    guardrails: [
      "Threshold-based refusal layer honestly declares no coverage instead of guessing.",
      "Retry/backoff with provider fallback keeps queries resilient under transient API limits.",
      "Strict context-budget cap prevents prompt bloat and controls token spend.",
    ],
    impact:
      "Lifted retrieval MRR from 0.73 → 0.94 (+28.8%) and hit-rate@5 to 100% on the 37-pair golden evaluation set, with 5.0/5 judge faithfulness.",
    stack: ["Node.js", "pgvector", "Cohere Rerank", "OpenRouter", "Groq LLM", "Supabase", "Eval Harness"],
    links: [
      { label: "Live Demo", href: "https://sourcebound-one.vercel.app" },
      { label: "GitHub", href: "https://github.com/MananSingh2001/Sourcebound" },
    ],
  },

  "figma-react-mcp": {
    id: "figma-react-mcp",
    eyebrow: "04 // CANOPY · Official MCP Registry",
    title: "figma-react-mcp-server",
    headlineMetric: "Published on npm + Official MCP Registry",
    pipeline: ["Figma Design", "MCP Server Pipeline", "Tokens + Manifest", "Typed React MFE"],
    pipelineAccent: "cyan",
    metrics: [
      {
        label: "Distribution",
        valueText: "npm + MCP Registry",
        delta: "PUBLISHED",
        fillPct: 90,
        tone: "cyan",
      },
    ],
    problem:
      "Most Figma MCP servers dump inline-styled JSX that ignores enterprise design tokens, widget registries, and micro-frontend module boundaries.",
    architecture: [
      "Fetches node trees from the Figma REST API and recursively maps Auto Layout constraints to CSS Flexbox.",
      "Extracts reusable color, spacing, and typography tokens into a standalone tokens.ts file.",
      "Generates self-registering widget manifests and mount/unmount MFE modules consumable by any MCP-capable agent.",
    ],
    guardrails: [
      "Exposes 3 focused MCP tools over stdio transport (generate_react_component, extract_design_tokens, generate_mfe_module).",
      "Typed outputs match enterprise design-system contracts out of the box.",
    ],
    impact:
      "Published as @manansiingh/figma-react-mcp-server on npm and registered on the Official Model Context Protocol Registry.",
    stack: ["TypeScript", "MCP SDK", "Figma REST API", "React", "Node.js", "MFE"],
    links: [
      {
        label: "npm / Registry",
        href: "https://www.npmjs.com/package/@manansiingh/figma-react-mcp-server",
      },
      { label: "GitHub", href: "https://github.com/MananSingh2001/figma-react-mcp-server" },
    ],
  },
};
