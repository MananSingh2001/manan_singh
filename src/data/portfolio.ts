export type NodeTone = "gold" | "dual" | "cyan" | "emerald";

export interface StoryLink {
  label: string;
  href: string;
}

export interface StoryItem {
  id: string;
  tabLabel: string;
  nodeLabel: string;
  eyebrow: string;
  metric: string;
  metricSub: string;
  title: string;
  bullets: string[];
  stack: string[];
  tone: NodeTone;
  links?: StoryLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  tone: NodeTone | "neutral";
  skills: string[];
}

export interface CertBadge {
  id: string;
  label: string;
  tone: NodeTone;
}

// ============================================================================
// 01 // SPROUT · 2023 — THE FOUNDATION + CORE STACK
// ============================================================================
export const SPROUT_DATA = {
  eyebrow: "01 // SPROUT · 2023 — THE FOUNDATION",
  headline: "Where the Roots Caught",
  milestones: [
    {
      period: "2019 – 2023",
      title: "B.Tech., Computer Science & Engineering",
      org: "Raj Kumar Goel Institute of Technology (AKTU)",
      highlight: "8.58 / 10 CGPA",
      tone: "gold" as NodeTone,
    },
    {
      period: "OCT 2023",
      title: "Joined HCLSoftware as Software Engineer",
      org: "Enterprise platform engineering — promoted twice in <3 years",
      highlight: "DAY ONE",
      tone: "cyan" as NodeTone,
    },
  ],
  stackRows: [
    {
      label: "Languages",
      tone: "gold" as NodeTone,
      items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"],
    },
    {
      label: "Core Web & DB",
      tone: "cyan" as NodeTone,
      items: [
        "React",
        "Next.js 15",
        "Node.js",
        "Express",
        "Spring Boot",
        "PostgreSQL",
        "Redis",
      ],
    },
    {
      label: "Testing",
      tone: "emerald" as NodeTone,
      items: ["Jest", "React Testing Library", "Cypress"],
    },
  ],
};

// ============================================================================
// 02 // ROOTS · 2024 — ENTERPRISE SCALE @ HCLSOFTWARE
// ============================================================================
export const ROOTS_ITEMS: StoryItem[] = [
  {
    id: "mfe-platform",
    tabLabel: "Micro-Frontend Platform",
    nodeLabel: "MFE Platform",
    eyebrow: "HCLSoftware · System 01",
    metric: "~75% Faster Releases",
    metricSub: "#1 contributor · 446 core commits",
    title: "Micro-Frontend Platform",
    bullets: [
      "#1 contributor (446 commits) to the React, TypeScript & Module Federation platform with registry-driven runtime widget loading.",
      "Enabled 10+ teams to deploy independently, cutting release coordination ~75% (2–3 weeks → 1–2 days).",
    ],
    stack: ["React", "TypeScript", "Module Federation", "Widget Registry", "Jenkins CI/CD"],
    tone: "gold",
  },
  {
    id: "iam-bff-devops",
    tabLabel: "IAM, BFF & DevOps",
    nodeLabel: "IAM, BFF & DevOps",
    eyebrow: "HCLSoftware · System 02",
    metric: "~30% Lower Latency",
    metricSub: "10+ distributed enterprise apps",
    title: "Enterprise IAM, BFF & DevOps",
    bullets: [
      "Architected Keycloak, OIDC, OAuth2, SSO, JWT & server-side RBAC across 10+ distributed applications.",
      "Built the Node.js/GraphQL BFF cutting API latency ~30% and boosting cross-team efficiency ~30%.",
      "Containerized delivery and CI/CD across Docker, Kubernetes, GCP Cloud Run, AWS, Jenkins & GitHub Actions.",
    ],
    stack: [
      "Keycloak",
      "OIDC / OAuth2",
      "SSO / JWT / RBAC",
      "Node.js",
      "GraphQL",
      "Docker",
      "Kubernetes",
      "GCP Cloud Run",
      "AWS",
      "Jenkins CI/CD",
      "GitHub Actions",
    ],
    tone: "cyan",
  },
];

// ============================================================================
// 03 // BRANCHES · 2025 — LEADERSHIP, CRAFT & OPEN SOURCE
// ============================================================================
export const BRANCHES_ITEMS: StoryItem[] = [
  {
    id: "ui-lead-perf",
    tabLabel: "UI Lead & Perf",
    nodeLabel: "UI Lead & Perf",
    eyebrow: "HCLSoftware · 2x Promoted (<3 Yrs)",
    metric: "LCP 4.2s → 1.7s",
    metricSub: "4-engineer squad · ~60% LCP win",
    title: "Acting UI Lead & Performance Engineering",
    bullets: [
      "Promoted twice in <3 yrs; led 4-engineer squad (code review top contribution area in 2026 — 35%).",
      "Next.js 15 Core Web Vitals (LCP 4.2s → 1.7s, ~60%) & Redux Toolkit migration across 10+ apps (~50% lower interaction latency).",
      "Shipped the Release Management Visualization module for real-time CI/CD pipeline visibility.",
    ],
    stack: ["Next.js 15", "Core Web Vitals", "Redux Toolkit", "CI/CD Viz", "Jest", "RTL"],
    tone: "emerald",
  },
  {
    id: "project-atlas",
    tabLabel: "project-atlas",
    nodeLabel: "project-atlas",
    eyebrow: "3D & Full-Stack Craft",
    metric: "3D Globe",
    metricSub: "Next.js + Three.js + GSAP",
    title: "project-atlas — Luxury & Adventure Travel Planner",
    bullets: [
      "Full-stack travel planner featuring an animated 3D WebGL globe, starfield hero & Mapbox discovery.",
      "Real-time itinerary management, drag-and-drop scheduling, wishlists & Supabase Auth.",
    ],
    stack: ["Next.js", "Three.js", "GSAP", "Mapbox", "Supabase"],
    tone: "cyan",
    links: [
      { label: "GitHub", href: "https://github.com/MananSingh2001/project-atlas" },
    ],
  },
  {
    id: "open-source",
    tabLabel: "Open Source",
    nodeLabel: "vitejs/vite + MCP",
    eyebrow: "Open Source · 20+ Public Repos",
    metric: "79k+ ★ OSS",
    metricSub: "vitejs/vite · Official MCP Registry",
    title: "Open Source & Ecosystem Contributions",
    bullets: [
      "Merged PRs & contributions into vitejs/vite (79k+ ★) and the Official Model Context Protocol Registry.",
      "20+ public repositories spanning developer tooling, platform engineering & production AI agents.",
    ],
    stack: ["vitejs/vite", "MCP Registry", "npm", "20+ Public Repos"],
    tone: "gold",
    links: [
      { label: "vitejs/vite PR", href: "https://github.com/vitejs/vite/pull/21917" },
      { label: "MCP Registry", href: "https://registry.modelcontextprotocol.io" },
      { label: "All Repos", href: "https://github.com/MananSingh2001" },
    ],
  },
];

// ============================================================================
// 04 // CANOPY · 2026 — THE AGENTIC AI FRONTIER & CERTIFICATIONS
// ============================================================================
export const CANOPY_ITEMS: StoryItem[] = [
  {
    id: "langgraph-mcp",
    tabLabel: "LangGraph + MCP",
    nodeLabel: "LangGraph + MCP",
    eyebrow: "HCLSoftware · Production AI",
    metric: "Production LangGraph",
    metricSub: "Multi-agent DevOps runtime",
    title: "Production LangGraph + MCP Backend",
    bullets: [
      "Multi-agent backend operating enterprise DevOps tooling safely via Model Context Protocol (MCP) servers.",
      "PostgreSQL/Liquibase conversation & task-mode persistence with WebSocket & REST task metadata.",
      "Agent resume-flow recovery and strict provider-validation hardening.",
    ],
    stack: ["Python", "LangGraph", "MCP Servers", "PostgreSQL", "Liquibase", "WebSocket", "REST"],
    tone: "gold",
  },
  {
    id: "sourcebound",
    tabLabel: "sourcebound",
    nodeLabel: "sourcebound",
    eyebrow: "Grounded RAG System",
    metric: "0.94 MRR",
    metricSub: "0.73 → 0.94 via Cohere Reranker",
    title: "sourcebound — Grounded RAG Assistant",
    bullets: [
      "Grounded RAG over pgvector with inline citations, honest no-coverage refusals & CI eval harness (hit-rate@k, MRR, LLM-as-judge).",
      "Reliability layer: threshold refusal, retry/backoff with provider fallback & context-budget cap.",
    ],
    stack: ["Node.js", "pgvector", "Cohere Reranker", "Eval Harness", "Supabase"],
    tone: "dual",
    links: [
      { label: "Live Demo", href: "https://sourcebound-one.vercel.app" },
      { label: "GitHub", href: "https://github.com/MananSingh2001/Sourcebound" },
    ],
  },
  {
    id: "figma-react-mcp",
    tabLabel: "figma-react-mcp",
    nodeLabel: "figma-react-mcp",
    eyebrow: "Official MCP Registry · npm",
    metric: "MCP Registry",
    metricSub: "npm + Official MCP Registry",
    title: "figma-react-mcp-server",
    bullets: [
      "Open-sourced on npm & the Official MCP Registry to bridge design systems with AI coding workflows.",
      "Generates typed React micro-frontend components, tokens & registry manifests for any MCP-capable agent.",
    ],
    stack: ["TypeScript", "MCP SDK", "React", "Figma API", "MFE"],
    tone: "cyan",
    links: [
      {
        label: "npm / Registry",
        href: "https://www.npmjs.com/package/@manansiingh/figma-react-mcp-server",
      },
      {
        label: "GitHub",
        href: "https://github.com/MananSingh2001/figma-react-mcp-server",
      },
    ],
  },
];

export const CANOPY_CERTS_STRIP: CertBadge[] = [
  { id: "anthropic-mcp", label: "Anthropic MCP (Core + Advanced)", tone: "gold" },
  {
    id: "gcp-genai",
    label: "Google Cloud Gen AI Academy APAC 2026 (Cohort 1 + Hackathon)",
    tone: "cyan",
  },
  { id: "aws-ccp", label: "AWS Certified Cloud Practitioner", tone: "emerald" },
];

// ============================================================================
// FULL TECH STACK (7 categories — shown in [ Full Tech Stack ] drawer on Phase 05)
// ============================================================================
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-agents",
    title: "AI & Agents",
    tone: "gold",
    skills: [
      "LangGraph",
      "MCP Server Dev",
      "LLM Tool Calling",
      "RAG & pgvector",
      "Cohere Reranking",
      "LLM Evals (hit-rate@k, MRR, LLM-as-judge)",
      "Human-in-the-Loop",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    tone: "cyan",
    skills: [
      "React",
      "Next.js 15",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Material UI",
      "Module Federation",
      "Core Web Vitals",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    tone: "neutral",
    skills: [
      "Node.js",
      "Express",
      "Spring Boot",
      "REST",
      "GraphQL",
      "WebSocket",
      "PostgreSQL",
      "Liquibase",
      "Redis",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    tone: "neutral",
    skills: [
      "Docker",
      "Kubernetes",
      "GCP (Cloud Run)",
      "AWS",
      "Jenkins CI/CD",
      "GitHub Actions",
    ],
  },
  {
    id: "identity-security",
    title: "Identity & Security",
    tone: "cyan",
    skills: ["Keycloak", "OIDC", "OAuth2", "SSO", "Server-side RBAC", "JWT"],
  },
  {
    id: "languages",
    title: "Languages",
    tone: "gold",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "SQL"],
  },
  {
    id: "testing",
    title: "Testing",
    tone: "emerald",
    skills: ["Jest", "React Testing Library", "Cypress"],
  },
];

export const PORTAL_CONTACT = {
  email: "singhmanan2001@gmail.com",
  github: "https://github.com/MananSingh2001",
  linkedin: "https://linkedin.com/in/manan-singh-sde",
  resume: "/Manan_Singh_Resume.pdf",
};

// ---- Legacy exports preserved so older unused files stay type-safe ----
export type RealmTone = NodeTone;
export const REALMS = [
  { index: 0, id: "seed", code: "00", label: "SEED", hash: "#seed", tone: "gold" as NodeTone },
  { index: 1, id: "sprout", code: "01", label: "SPROUT", hash: "#sprout", tone: "gold" as NodeTone },
  { index: 2, id: "roots", code: "02", label: "ROOTS", hash: "#roots", tone: "cyan" as NodeTone },
  { index: 3, id: "branches", code: "03", label: "BRANCHES", hash: "#branches", tone: "emerald" as NodeTone },
  { index: 4, id: "canopy", code: "04", label: "CANOPY", hash: "#canopy", tone: "gold" as NodeTone },
  { index: 5, id: "bloom", code: "05", label: "BLOOM", hash: "#bloom", tone: "emerald" as NodeTone },
];
export const HERO_DATA = {
  wordmark: "MANAN SINGH",
  statusText: "ONLINE",
  location: "BENGALURU, IN // REMOTE",
  eyebrow: "FULL-STACK ENGINEER // PRODUCTION AI & PLATFORM ENGINEERING",
  name: "MANAN SINGH",
  role: "Senior Software Engineer I @ HCLSoftware",
  hook: "Building enterprise micro-frontend platforms for 10+ teams and shipping production LangGraph & MCP agent systems.",
  metrics: [
    { value: "3 Yrs", label: "Experience", tone: "gold" as NodeTone },
    { value: "2x", label: "Promoted", tone: "emerald" as NodeTone },
    { value: "446", label: "Core Commits", tone: "cyan" as NodeTone },
    { value: "Vite OSS", label: "Contributor", tone: "gold" as NodeTone },
  ],
  socials: [
    { label: "GitHub", href: PORTAL_CONTACT.github, external: true },
    { label: "LinkedIn", href: PORTAL_CONTACT.linkedin, external: true },
  ],
};
export const ARTIFACTS = CANOPY_ITEMS.map((item) => ({
  id: item.id,
  nodeCode: item.eyebrow,
  name: item.tabLabel,
  heroMetric: item.metric,
  heroMetricLabel: item.metricSub,
  tagline: item.metricSub,
  description: item.bullets[0] ?? "",
  tone: item.tone,
  status: "ACTIVE",
  metrics: [item.metric],
  stack: item.stack,
  links: (item.links ?? []).map((l) => ({
    label: l.label,
    href: l.href,
    kind: l.label.toLowerCase().includes("live")
      ? ("live" as const)
      : l.label.toLowerCase().includes("registry")
      ? ("registry" as const)
      : ("github" as const),
  })),
}));
export const OSS_HIGHLIGHTS = [
  { id: "vite-oss", repo: "vitejs/vite", badge: "79k+ ★", summary: "PR #21917", detail: "", href: "https://github.com/vitejs/vite/pull/21917", tone: "cyan" as NodeTone },
];
export const ROOTS_COMPANY = { name: "HCLSoftware", role: "Senior Software Engineer I", period: "Oct 2023 – Present", tenureTag: "2x Promoted", orgMetrics: "446 commits" };
export const ROOT_BRANCHES = ROOTS_ITEMS.map((item) => ({
  id: item.id,
  nodeCode: item.eyebrow,
  title: item.title,
  shortTitle: item.tabLabel,
  domain: item.metricSub,
  tone: item.tone,
  headlineMetric: { value: item.metric, label: item.metricSub, context: item.bullets[0] ?? "" },
  bullets: item.bullets,
  stack: item.stack,
}));
export const CANOPY_CATEGORIES = SKILL_CATEGORIES.map((c, i) => ({
  id: c.id,
  code: `0${i + 1}`,
  title: c.title,
  tone: (c.tone === "neutral" ? "cyan" : c.tone) as NodeTone,
  skills: c.skills,
}));
export const CERTIFICATIONS = CANOPY_CERTS_STRIP.map((c, i) => ({
  id: c.id,
  code: `0${i + 1}`,
  title: c.label,
  issuer: "",
  detail: "",
  year: "",
  tone: c.tone,
}));
export const EDUCATION = { degree: "B.Tech., Computer Science & Engineering", institution: "RKGIT (AKTU)", year: "2023", score: "8.58 / 10", location: "India" };
export const CONTACT_DATA = { badge: "READY_FOR_NEXT_NODE", headline: "Let's build something that ships.", subtext: "", email: PORTAL_CONTACT.email, github: PORTAL_CONTACT.github, linkedin: PORTAL_CONTACT.linkedin, resumePath: PORTAL_CONTACT.resume };
export const ORACLE_PROMPTS = ["Tell me about Manan's MCP & LangGraph work"];
