export type RealmTone = "gold" | "cyan" | "dual" | "emerald";

export interface RealmMeta {
  index: number;
  id: string;
  code: string;
  label: string;
  hash: string;
  tone: RealmTone;
}

export interface QuickMetric {
  value: string;
  label: string;
  tone: RealmTone;
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface HeroData {
  wordmark: string;
  statusText: string;
  location: string;
  eyebrow: string;
  name: string;
  role: string;
  hook: string;
  metrics: QuickMetric[];
  socials: SocialLink[];
}

export interface ArtifactLink {
  label: string;
  href: string;
  kind: "live" | "github" | "registry";
}

export interface ArtifactItem {
  id: string;
  nodeCode: string;
  name: string;
  heroMetric: string;
  heroMetricLabel: string;
  tagline: string;
  description: string;
  tone: RealmTone;
  status: string;
  metrics: string[];
  stack: string[];
  links: ArtifactLink[];
}

export interface OssHighlight {
  id: string;
  repo: string;
  badge: string;
  summary: string;
  detail: string;
  href: string;
  tone: RealmTone;
}

export interface RootBranch {
  id: string;
  nodeCode: string;
  title: string;
  shortTitle: string;
  domain: string;
  tone: RealmTone;
  headlineMetric: {
    value: string;
    label: string;
    context: string;
  };
  bullets: string[];
  stack: string[];
}

export interface CanopyCategory {
  id: string;
  code: string;
  title: string;
  tone: RealmTone;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  detail: string;
  year: string;
  tone: RealmTone;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score: string;
  location: string;
}

export interface ContactData {
  badge: string;
  headline: string;
  subtext: string;
  email: string;
  github: string;
  linkedin: string;
  resumePath: string;
}

export const REALMS: RealmMeta[] = [
  { index: 0, id: "bifrost", code: "00", label: "BIFROST", hash: "#bifrost", tone: "gold" },
  { index: 1, id: "artifacts", code: "01", label: "ARTIFACTS", hash: "#artifacts", tone: "gold" },
  { index: 2, id: "roots", code: "02", label: "ROOTS", hash: "#roots", tone: "cyan" },
  { index: 3, id: "canopy", code: "03", label: "CANOPY", hash: "#canopy", tone: "gold" },
  { index: 4, id: "stars", code: "04", label: "STARS", hash: "#stars", tone: "cyan" },
  { index: 5, id: "portal", code: "05", label: "PORTAL", hash: "#portal", tone: "emerald" },
];

export const HERO_DATA: HeroData = {
  wordmark: "MANAN SINGH",
  statusText: "ONLINE",
  location: "BENGALURU, IN // REMOTE",
  eyebrow: "FULL-STACK ENGINEER // PRODUCTION AI & PLATFORM ENGINEERING",
  name: "MANAN SINGH",
  role: "Senior Software Engineer I @ HCLSoftware",
  hook: "Forging luminous enterprise platforms — Module Federation micro-frontends, zero-trust IAM layers, and LangGraph + MCP multi-agent systems built to ship reliably.",
  metrics: [
    { value: "3 Yrs", label: "Experience", tone: "gold" },
    { value: "2x", label: "Promotions (<3 Yrs)", tone: "emerald" },
    { value: "446", label: "Core Commits", tone: "cyan" },
    { value: "Vite OSS", label: "Contributor", tone: "gold" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/MananSingh2001", external: true },
    { label: "LinkedIn", href: "https://linkedin.com/in/manan-singh-sde", external: true },
  ],
};

export const ARTIFACTS: ArtifactItem[] = [
  {
    id: "sourcebound",
    nodeCode: "ART_01",
    name: "sourcebound",
    heroMetric: "0.94 MRR",
    heroMetricLabel: "0.73 → 0.94 via Cohere Rerank",
    tagline: "Grounded RAG Assistant & Eval Harness",
    description:
      "Inline citations, honest no-coverage refusals, and a CI eval harness over pgvector.",
    tone: "gold",
    status: "LIVE",
    metrics: ["MRR 0.73 → 0.94", "hit-rate@k", "LLM-as-judge"],
    stack: ["Node.js", "pgvector", "Cohere Rerank", "Supabase"],
    links: [
      { label: "Live Demo", href: "https://sourcebound-one.vercel.app", kind: "live" },
      { label: "GitHub", href: "https://github.com/MananSingh2001/Sourcebound", kind: "github" },
    ],
  },
  {
    id: "figma-react-mcp-server",
    nodeCode: "ART_02",
    name: "figma-react-mcp-server",
    heroMetric: "Official MCP",
    heroMetricLabel: "Published on npm + MCP Registry",
    tagline: "Figma-to-React MFE Pipeline",
    description:
      "Transforms Figma frames into typed React micro-frontends and tokens for any MCP agent.",
    tone: "dual",
    status: "PUBLISHED",
    metrics: ["npm + Registry", "Typed MFE", "3 MCP Tools"],
    stack: ["MCP SDK", "TypeScript", "Figma API", "Node.js"],
    links: [
      { label: "MCP Registry", href: "https://registry.modelcontextprotocol.io", kind: "registry" },
      { label: "GitHub", href: "https://github.com/MananSingh2001/figma-react-mcp-server", kind: "github" },
    ],
  },
  {
    id: "project-atlas",
    nodeCode: "ART_03",
    name: "project-atlas",
    heroMetric: "3D Globe",
    heroMetricLabel: "WebGL + Real-Time Itineraries",
    tagline: "Luxury & Adventure Travel Planner",
    description:
      "Interactive Three.js globe, Mapbox discovery, GSAP motion, and Supabase itinerary state.",
    tone: "cyan",
    status: "SHIPPED",
    metrics: ["Next.js", "Three.js", "Mapbox GL"],
    stack: ["Next.js", "Three.js", "GSAP", "Mapbox", "Supabase"],
    links: [
      { label: "GitHub", href: "https://github.com/MananSingh2001/project-atlas", kind: "github" },
    ],
  },
];

export const OSS_HIGHLIGHTS: OssHighlight[] = [
  {
    id: "vite-oss",
    repo: "vitejs/vite",
    badge: "79k+ ★",
    summary: "Open-source PR contribution into Vite (PR #21917)",
    detail: "Expanded Node.js polyfill & browser-compatibility documentation alongside 20+ public repos.",
    href: "https://github.com/vitejs/vite/pull/21917",
    tone: "cyan",
  },
  {
    id: "mcp-registry",
    repo: "Model Context Protocol Registry",
    badge: "PUBLISHED",
    summary: "io.github.MananSingh2001/figma-react",
    detail: "Registered enterprise Figma-to-React MCP server on npm and the Official MCP Registry.",
    href: "https://registry.modelcontextprotocol.io",
    tone: "gold",
  },
];

export const ROOTS_COMPANY = {
  name: "HCLSoftware",
  role: "Senior Software Engineer I",
  period: "Oct 2023 – Present",
  tenureTag: "2 Promotions in <3 Yrs",
  orgMetrics: "#1 MFE Contributor (446 commits) · 20+ Repos",
};

export const ROOT_BRANCHES: RootBranch[] = [
  {
    id: "agentic-ai-mcp",
    nodeCode: "BRANCH_01",
    title: "Agentic AI & MCP Backend",
    shortTitle: "Agentic AI & MCP",
    domain: "Production AI Runtime",
    tone: "gold",
    headlineMetric: {
      value: "Multi-Agent",
      label: "Python / LangGraph + MCP",
      context: "Enterprise DevOps assistant operating live internal tooling over MCP servers.",
    },
    bullets: [
      "Engineered a Python/LangGraph multi-agent backend executing DevOps workflows safely through Model Context Protocol (MCP) servers.",
      "Implemented PostgreSQL and Liquibase persistence for multi-turn conversation history, task modes, and WebSocket/REST task metadata.",
      "Hardened resume-flow recovery and strict provider-validation boundaries for predictable production agent execution.",
    ],
    stack: ["Python", "LangGraph", "MCP Servers", "PostgreSQL", "Liquibase", "WebSocket", "REST"],
  },
  {
    id: "mfe-platform",
    nodeCode: "BRANCH_02",
    title: "Micro-Frontend Platform",
    shortTitle: "Micro-Frontends",
    domain: "Platform Architecture",
    tone: "cyan",
    headlineMetric: {
      value: "~75% Faster",
      label: "Release Coordination",
      context: "Compressed release cycles from 2–3 weeks down to 1–2 days across 10+ teams.",
    },
    bullets: [
      "#1 contributor (446 core commits) on the React, TypeScript, and Module Federation shell with registry-driven runtime widget loading.",
      "Enabled 10+ product teams to build, version, and deploy independently without triggering monolithic host rebuilds.",
      "Cut cross-team release coordination overhead by ~75% (from 2–3 weeks to 1–2 days) through standardized runtime contracts.",
    ],
    stack: ["React", "TypeScript", "Module Federation", "Widget Registry", "Jenkins CI/CD"],
  },
  {
    id: "enterprise-iam-bff",
    nodeCode: "BRANCH_03",
    title: "Enterprise IAM & BFF",
    shortTitle: "IAM & BFF",
    domain: "Identity, Security & APIs",
    tone: "cyan",
    headlineMetric: {
      value: "~30% Lower",
      label: "API Latency",
      context: "Unified security across 10+ distributed apps and boosted cross-team efficiency ~30%.",
    },
    bullets: [
      "Architected enterprise authentication across 10+ distributed apps using Keycloak, OIDC, SSO, and server-side RBAC enforcement.",
      "Built the Node.js & GraphQL Backend-for-Frontend (BFF) layer aggregating downstream services and reducing API latency by ~30%.",
      "Improved cross-team integration efficiency by ~30% via hardened session synchronization and clean typed API contracts.",
    ],
    stack: ["Keycloak", "OIDC", "OAuth2 / SSO", "Server RBAC", "Node.js", "GraphQL", "JWT"],
  },
  {
    id: "perf-ui-leadership",
    nodeCode: "BRANCH_04",
    title: "Performance & UI Leadership",
    shortTitle: "Perf & Leadership",
    domain: "Core Web Vitals & Acting Lead",
    tone: "emerald",
    headlineMetric: {
      value: "4.2s → 1.7s",
      label: "LCP (~60% Faster)",
      context: "Acting UI Lead (4-engineer squad) · Code review #1 contribution in 2026 (35%).",
    },
    bullets: [
      "Acting UI Lead guiding a 4-engineer squad; top contribution area in 2026 is code reviews (35%) alongside Jest/RTL testing standards.",
      "Optimized Next.js 15 Core Web Vitals, cutting LCP from 4.2s → 1.7s (~60%) and migrating state to Redux Toolkit (~50% lower interaction latency).",
      "Delivered the Release Management Visualization module end-to-end with high-throughput rendering and clean architectural ownership.",
    ],
    stack: ["Next.js 15", "Core Web Vitals", "Redux Toolkit", "Jest", "React Testing Library", "TypeScript"],
  },
];

export const CANOPY_CATEGORIES: CanopyCategory[] = [
  {
    id: "ai-agents",
    code: "CANOPY_01",
    title: "AI & Agents",
    tone: "gold",
    skills: [
      "LLM Tool Calling",
      "LangGraph",
      "MCP Server Dev",
      "RAG & pgvector",
      "Reranking",
      "LLM Evals (hit-rate@k, MRR, judge)",
      "Human-in-the-Loop",
    ],
  },
  {
    id: "frontend",
    code: "CANOPY_02",
    title: "Frontend",
    tone: "cyan",
    skills: [
      "React",
      "Next.js 15",
      "Redux Toolkit",
      "Tailwind CSS",
      "Material UI",
      "Module Federation",
      "Core Web Vitals",
    ],
  },
  {
    id: "backend",
    code: "CANOPY_03",
    title: "Backend",
    tone: "emerald",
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
    code: "CANOPY_04",
    title: "Cloud & DevOps",
    tone: "gold",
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
    id: "iam-security",
    code: "CANOPY_05",
    title: "Identity & Security",
    tone: "cyan",
    skills: [
      "Keycloak",
      "OIDC",
      "OAuth2",
      "SSO",
      "Server-side RBAC",
      "JWT",
    ],
  },
  {
    id: "languages",
    code: "CANOPY_06",
    title: "Languages",
    tone: "gold",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "SQL"],
  },
  {
    id: "testing",
    code: "CANOPY_07",
    title: "Testing",
    tone: "emerald",
    skills: ["Jest", "React Testing Library", "Cypress"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "anthropic-mcp",
    code: "STAR_01",
    title: "Anthropic MCP",
    issuer: "Anthropic",
    detail: "Core Introduction + Advanced Tooling & Architectures for Model Context Protocol systems.",
    year: "2025",
    tone: "gold",
  },
  {
    id: "gcp-genai",
    code: "STAR_02",
    title: "Google Cloud Gen AI Academy APAC 2026",
    issuer: "Google Cloud",
    detail: "Cohort 1 + Hackathon focused on production generative AI agents, tooling, and cloud runtimes.",
    year: "2026",
    tone: "cyan",
  },
  {
    id: "aws-ccp",
    code: "STAR_03",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    detail: "Validated foundations in cloud architecture, IAM security boundaries, compute, and reliability.",
    year: "2024",
    tone: "emerald",
  },
];

export const EDUCATION: EducationItem = {
  degree: "B.Tech., Computer Science & Engineering",
  institution: "Raj Kumar Goel Institute of Technology (AKTU)",
  year: "2023",
  score: "CGPA 8.58 / 10",
  location: "Ghaziabad, India",
};

export const CONTACT_DATA: ContactData = {
  badge: "PORTAL_OPEN // READY FOR NEXT CHAPTER",
  headline: "Let’s build something that ships.",
  subtext:
    "Open to Senior Full-Stack, Frontend Platform, and Production AI / Agent Engineering roles — Bengaluru, India (Remote).",
  email: "singhmanan2001@gmail.com",
  github: "https://github.com/MananSingh2001",
  linkedin: "https://linkedin.com/in/manan-singh-sde",
  resumePath: "/Manan_Singh_Resume.pdf",
};

export const ORACLE_PROMPTS: string[] = [
  "Tell me about Manan's MCP & LangGraph work",
  "What are Sourcebound's evaluation results?",
  "How did he improve Core Web Vitals & latency?",
  "What certifications does he hold?",
  "How can I reach Manan?",
];
