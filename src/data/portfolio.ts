export type AccentTone = "cyan" | "gold" | "dual" | "emerald";

export interface PhaseMeta {
  index: number;
  id: string;
  code: string;
  label: string;
  hash: string;
  accent: AccentTone;
}

export interface QuickMetric {
  value: string;
  label: string;
  accent: AccentTone;
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface HeroData {
  systemName: string;
  statusText: string;
  location: string;
  eyebrow: string;
  name: string;
  role: string;
  hook: string;
  metrics: QuickMetric[];
  socials: SocialLink[];
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "github" | "registry";
}

export interface ProjectItem {
  id: string;
  callId: string;
  name: string;
  tagline: string;
  description: string;
  accent: AccentTone;
  status: string;
  metrics: string[];
  stack: string[];
  links: ProjectLink[];
}

export interface OssHighlight {
  id: string;
  repo: string;
  badge: string;
  summary: string;
  detail: string;
  href: string;
  accent: AccentTone;
}

export interface ExperienceSystem {
  id: string;
  nodeCode: string;
  title: string;
  shortTitle: string;
  domain: string;
  accent: AccentTone;
  headlineMetric: {
    value: string;
    label: string;
    context: string;
  };
  bullets: string[];
  stack: string[];
}

export interface TechCategory {
  id: string;
  code: string;
  title: string;
  accent: AccentTone;
  colSpan?: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  year: string;
  accent: AccentTone;
  focus: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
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

export const PHASES: PhaseMeta[] = [
  {
    index: 0,
    id: "init",
    code: "00",
    label: "INIT",
    hash: "#init",
    accent: "cyan",
  },
  {
    index: 1,
    id: "proof",
    code: "01",
    label: "TOOL_CALLS",
    hash: "#proof",
    accent: "gold",
  },
  {
    index: 2,
    id: "experience",
    code: "02",
    label: "EXECUTION_LOG",
    hash: "#experience",
    accent: "cyan",
  },
  {
    index: 3,
    id: "stack",
    code: "03",
    label: "DEPENDENCIES",
    hash: "#stack",
    accent: "gold",
  },
  {
    index: 4,
    id: "credentials",
    code: "04",
    label: "CREDENTIALS",
    hash: "#credentials",
    accent: "emerald",
  },
  {
    index: 5,
    id: "connect",
    code: "05",
    label: "CONNECT",
    hash: "#connect",
    accent: "emerald",
  },
];

export const HERO_DATA: HeroData = {
  systemName: "MANAN.SYS",
  statusText: "ONLINE",
  location: "BENGALURU, REMOTE",
  eyebrow: "FULL-STACK ENGINEER // PRODUCTION AI & PLATFORM ENGINEERING",
  name: "MANAN SINGH",
  role: "Senior Software Engineer I @ HCLSoftware",
  hook: "Building enterprise micro-frontend platforms, zero-trust IAM layers, and production MCP agent systems that ship with measurable reliability.",
  metrics: [
    { value: "3 Yrs", label: "Experience", accent: "cyan" },
    { value: "2x", label: "Promotions", accent: "emerald" },
    { value: "446", label: "Core Commits", accent: "gold" },
    { value: "Vite", label: "OSS Contributor", accent: "cyan" },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/MananSingh2001",
      external: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/manan-singh-sde/",
      external: true,
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "sourcebound",
    callId: "tool.rag_eval()",
    name: "sourcebound",
    tagline: "Grounded RAG Assistant with Evaluation Harness",
    description:
      "Answers strictly from an ingested document corpus with inline source citations, honest refusal when coverage is absent, and reproducible retrieval + LLM-judge scoring.",
    accent: "gold",
    status: "LIVE",
    metrics: ["100% hit-rate@5", "0.941 MRR (rerank)", "5.0/5 faithfulness"],
    stack: ["pgvector", "Cohere Rerank", "Groq LLM", "OpenRouter", "Supabase"],
    links: [
      {
        label: "Live Demo",
        href: "https://sourcebound-one.vercel.app",
        kind: "live",
      },
      {
        label: "GitHub",
        href: "https://github.com/MananSingh2001/Sourcebound",
        kind: "github",
      },
    ],
  },
  {
    id: "figma-react-mcp-server",
    callId: "tool.mcp_figma()",
    name: "figma-react-mcp-server",
    tagline: "Figma-to-React MCP Server for Design Systems",
    description:
      "Published Model Context Protocol server translating Figma frames into React components, standalone design tokens, widget registry manifests, and deployable MFE modules.",
    accent: "dual",
    status: "PUBLISHED",
    metrics: ["npm published", "MCP Registry", "3 core MCP tools"],
    stack: ["MCP SDK", "TypeScript", "Figma REST API", "Node.js", "MFE"],
    links: [
      {
        label: "MCP Registry",
        href: "https://registry.modelcontextprotocol.io",
        kind: "registry",
      },
      {
        label: "GitHub",
        href: "https://github.com/MananSingh2001/figma-react-mcp-server",
        kind: "github",
      },
    ],
  },
  {
    id: "project-atlas",
    callId: "tool.atlas_ui()",
    name: "project-atlas",
    tagline: "Luxury & Adventure Travel Platform",
    description:
      "Full-stack travel planner combining a Three.js starfield hero, Mapbox GL discovery, drag-and-drop itinerary builder, wishlists, reviews, and Supabase Auth.",
    accent: "cyan",
    status: "SHIPPED",
    metrics: ["Next.js 16", "Three.js + GSAP", "Supabase OAuth"],
    stack: ["Next.js", "Supabase", "Three.js", "GSAP", "Mapbox GL"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/MananSingh2001/project-atlas",
        kind: "github",
      },
    ],
  },
];

export const OSS_HIGHLIGHTS: OssHighlight[] = [
  {
    id: "vite-oss",
    repo: "vitejs/vite",
    badge: "79k+ ★",
    summary: "Node.js polyfill troubleshooting guide (PR #21917)",
    detail: "Expanded browser-compatibility docs covering community plugins & manual resolve.alias.",
    href: "https://github.com/vitejs/vite/pull/21917",
    accent: "cyan",
  },
  {
    id: "mcp-registry",
    repo: "Model Context Protocol Registry",
    badge: "PUBLISHED",
    summary: "io.github.MananSingh2001/figma-react",
    detail: "Registered enterprise Figma-to-React MCP server on the official MCP Registry & npm.",
    href: "https://registry.modelcontextprotocol.io",
    accent: "gold",
  },
];

export const EXPERIENCE_COMPANY = {
  name: "HCLSoftware",
  role: "Senior Software Engineer I",
  period: "Oct 2023 – Present",
  tenureTag: "2 Promotions in <3 Yrs",
  orgMetrics: "630+ Org Commits · 370+ PRs · 9 Repos",
};

export const EXPERIENCE_SYSTEMS: ExperienceSystem[] = [
  {
    id: "agentic-ai-mcp",
    nodeCode: "SYS_01",
    title: "Agentic AI & MCP Backend",
    shortTitle: "Agentic AI & MCP",
    domain: "Production AI Platform",
    accent: "gold",
    headlineMetric: {
      value: "Multi-Agent",
      label: "LangGraph + MCP Runtime",
      context: "Enterprise DevOps assistant operating live internal tooling with human-in-the-loop guardrails.",
    },
    bullets: [
      "Engineered a production LangGraph multi-agent DevOps assistant orchestrating internal tools cleanly over Model Context Protocol (MCP) servers.",
      "Designed structured tool-calling schemas, deterministic error recovery, and human-in-the-loop approval checkpoints for safe enterprise execution.",
      "Built Google ADK & Gemini agent workflows deployed on Cloud Run for grounded summarization, repository operations, and automated triage.",
    ],
    stack: ["LangGraph", "MCP", "Google ADK", "Gemini", "Node.js", "Python", "Cloud Run"],
  },
  {
    id: "mfe-platform",
    nodeCode: "SYS_02",
    title: "Micro-Frontend Platform",
    shortTitle: "Micro-Frontend Platform",
    domain: "Distributed Frontend Architecture",
    accent: "cyan",
    headlineMetric: {
      value: "10+ Teams",
      label: "Independent Deployments",
      context: "Zero host rebuilds across enterprise product teams shipping on one unified shell.",
    },
    bullets: [
      "Architected a Module Federation micro-frontend shell and registry contract enabling 10+ product teams to build, version, and ship independently.",
      "Standardized shared UI primitives, cross-app routing, and runtime configuration injection to eliminate version drift across federated modules.",
      "Authored reusable developer scaffolding and CI validation pipelines, sustaining 446 core commits with predictable release velocity.",
    ],
    stack: ["React", "TypeScript", "Module Federation", "Next.js", "Redux Toolkit", "Jenkins"],
  },
  {
    id: "enterprise-iam-bff",
    nodeCode: "SYS_03",
    title: "Enterprise IAM & BFF",
    shortTitle: "Enterprise IAM & BFF",
    domain: "Identity, Security & Services",
    accent: "emerald",
    headlineMetric: {
      value: "Zero-Trust",
      label: "Keycloak + OIDC + RBAC",
      context: "Unified authentication and server-side session enforcement across federated enterprise apps.",
    },
    bullets: [
      "Implemented the platform identity layer integrating Keycloak, OIDC, OAuth2, and SSO with hardened, synchronized cross-MFE session management.",
      "Built Backend-for-Frontend (BFF) gateways enforcing server-side RBAC, JWT validation, and least-privilege API proxying with Node.js and Spring Boot.",
      "Collaborated across security and infrastructure teams to keep auth flows resilient in containerized Docker and Kubernetes deployments.",
    ],
    stack: ["Keycloak", "OIDC", "OAuth2", "JWT / RBAC", "Node.js", "Spring Boot", "PostgreSQL"],
  },
  {
    id: "perf-ui-leadership",
    nodeCode: "SYS_04",
    title: "Performance & UI Leadership",
    shortTitle: "Perf & UI Leadership",
    domain: "Core Web Vitals & Squad Lead",
    accent: "dual",
    headlineMetric: {
      value: "4-Eng Squad",
      label: "Led to Delivery",
      context: "2 promotions in under 3 years driving platform quality, performance budgets, and mentoring.",
    },
    bullets: [
      "Led a 4-engineer squad across architecture reviews, sprint execution, and cross-team RFCs spanning 9 org-wide repositories (370+ PRs).",
      "Optimized Core Web Vitals via code-splitting, route-level prefetching, lean bundle budgets, and render-path profiling for data-dense dashboards.",
      "Instituted automated testing standards with Jest, React Testing Library, and Cypress alongside strict TypeScript and accessible design tokens.",
    ],
    stack: ["Core Web Vitals", "TypeScript", "Tailwind CSS", "MUI", "Jest", "Cypress", "K8s"],
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "ai-agents",
    code: "DEP_01",
    title: "AI, Agents & MCP",
    accent: "gold",
    colSpan: "md:col-span-2",
    skills: [
      "Model Context Protocol (MCP)",
      "LangGraph",
      "Google ADK",
      "Gemini API",
      "RAG & pgvector",
      "Cohere Rerank",
      "LLM Tool Calling",
      "Eval Harnesses",
    ],
  },
  {
    id: "frontend",
    code: "DEP_02",
    title: "Frontend & UI Systems",
    accent: "cyan",
    colSpan: "md:col-span-2",
    skills: [
      "React 19",
      "Next.js (App Router)",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Material UI",
      "GSAP",
      "Three.js",
    ],
  },
  {
    id: "platform-mfe",
    code: "DEP_03",
    title: "Platform & Architecture",
    accent: "cyan",
    skills: [
      "Micro-Frontends",
      "Module Federation",
      "Design Tokens",
      "Core Web Vitals",
      "BFF Pattern",
      "System Design",
    ],
  },
  {
    id: "backend",
    code: "DEP_04",
    title: "Backend & APIs",
    accent: "emerald",
    skills: [
      "Node.js",
      "Java",
      "Spring Boot",
      "Python",
      "REST APIs",
      "GraphQL",
      "Fastify / NestJS",
    ],
  },
  {
    id: "data",
    code: "DEP_05",
    title: "Data & Messaging",
    accent: "gold",
    skills: [
      "PostgreSQL",
      "Redis",
      "Supabase",
      "AlloyDB",
      "MongoDB",
      "SQL Optimization",
    ],
  },
  {
    id: "iam-security",
    code: "DEP_06",
    title: "Identity & Security",
    accent: "emerald",
    skills: [
      "Keycloak",
      "OIDC",
      "OAuth2",
      "SSO",
      "JWT",
      "Server-Side RBAC",
    ],
  },
  {
    id: "cloud-quality",
    code: "DEP_07",
    title: "Cloud, DevOps & Quality",
    accent: "cyan",
    skills: [
      "Google Cloud (Cloud Run)",
      "AWS",
      "Docker",
      "Kubernetes",
      "Jenkins CI/CD",
      "Jest / RTL / Cypress",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "anthropic-mcp",
    code: "CERT_01",
    title: "Anthropic MCP",
    issuer: "Anthropic",
    year: "2025",
    accent: "gold",
    focus: "Model Context Protocol architecture, tool servers, resources, and secure client-host integration.",
  },
  {
    id: "gcp-genai",
    code: "CERT_02",
    title: "Google Cloud Gen AI Academy APAC 2026",
    issuer: "Google Cloud",
    year: "2026",
    accent: "cyan",
    focus: "Production generative AI systems, Google ADK agents, AlloyDB vector search, and Cloud Run deployment.",
  },
  {
    id: "aws-ccp",
    code: "CERT_03",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2024",
    accent: "emerald",
    focus: "Cloud architecture fundamentals, IAM security boundaries, compute, networking, and reliability.",
  },
];

export const EDUCATION: EducationItem = {
  degree: "B.Tech., Computer Science & Engineering",
  institution: "Raj Kumar Goel Institute of Technology (AKTU)",
  period: "2019 – 2023",
  score: "CGPA 8.58 / 10",
  location: "Ghaziabad, India",
};

export const CONTACT_DATA: ContactData = {
  badge: "READY_FOR_NEXT_NODE",
  headline: "Let’s build something that ships.",
  subtext:
    "Open to Senior Full-Stack, Frontend Platform, and Production AI / Agent Engineering roles — Bengaluru or Remote.",
  email: "singhmanan2001@gmail.com",
  github: "https://github.com/MananSingh2001",
  linkedin: "https://www.linkedin.com/in/manan-singh-sde/",
  resumePath: "/Manan_Singh_Resume.pdf",
};

export const AGENT_PROMPTS: string[] = [
  "Tell me about Manan's MCP work",
  "What are Sourcebound's eval results?",
  "How does he scale Micro-Frontends?",
  "What certifications does he hold?",
  "How can I contact Manan?",
];
