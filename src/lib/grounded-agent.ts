import {
  CERTIFICATIONS,
  CONTACT_DATA,
  EDUCATION,
  EXPERIENCE_COMPANY,
  EXPERIENCE_SYSTEMS,
  HERO_DATA,
  OSS_HIGHLIGHTS,
  PHASES,
  PROJECTS,
  TECH_CATEGORIES,
} from "@/data/portfolio";

export interface AgentCitation {
  label: string;
  phaseIndex: number;
  systemIndex?: number;
}

export interface AgentResponse {
  query: string;
  grounded: boolean;
  answer: string;
  highlights: string[];
  citations: AgentCitation[];
}

interface CorpusEntry {
  id: string;
  keywords: string[];
  answer: string;
  highlights: string[];
  citations: AgentCitation[];
}

const CORPUS: CorpusEntry[] = [
  {
    id: "mcp-work",
    keywords: [
      "mcp",
      "model context protocol",
      "agent",
      "agentic",
      "langgraph",
      "adk",
      "gemini",
      "figma",
      "anthropic",
      "tool",
      "ai",
    ],
    answer: `Manan builds production AI and MCP systems across both enterprise and open source. At ${EXPERIENCE_COMPANY.name}, he engineered a LangGraph multi-agent DevOps assistant powered by MCP servers with human-in-the-loop guardrails, and he published @manansiingh/figma-react-mcp-server on npm and the official MCP Registry.`,
    highlights: [
      "HCLSoftware SYS_01: LangGraph + MCP multi-agent runtime with Google ADK & Gemini on Cloud Run.",
      "figma-react-mcp-server: 3 core MCP tools generating React components, design tokens & MFE modules.",
      "Credential: Anthropic MCP certification (2025) & Google Cloud Gen AI Academy APAC 2026.",
    ],
    citations: [
      { label: `${PHASES[2].code} ${PHASES[2].label} · Agentic AI`, phaseIndex: 2, systemIndex: 0 },
      { label: `${PHASES[1].code} ${PHASES[1].label} · figma-react-mcp-server`, phaseIndex: 1 },
      { label: `${PHASES[4].code} ${PHASES[4].label} · Anthropic MCP`, phaseIndex: 4 },
    ],
  },
  {
    id: "sourcebound",
    keywords: [
      "sourcebound",
      "rag",
      "eval",
      "evaluation",
      "rerank",
      "cohere",
      "pgvector",
      "mrr",
      "hit",
      "faithfulness",
      "citation",
      "hallucination",
      "groq",
      "retrieval",
    ],
    answer:
      "sourcebound is Manan's grounded RAG assistant built with pgvector, Cohere rerank-v3.5, Groq LLM, and OpenRouter embeddings. It answers strictly from retrieved documents with inline citations, refuses honestly when coverage is absent, and ships with a reproducible evaluation harness.",
    highlights: [
      "100% hit-rate@5 and 0.941 MRR with Cohere rerank-v3.5 across the 37-pair golden set.",
      "5.0 / 5 faithfulness scored via a separate LLM-as-judge evaluation run.",
      "Live demo deployed at sourcebound-one.vercel.app.",
    ],
    citations: [
      { label: `${PHASES[1].code} ${PHASES[1].label} · sourcebound`, phaseIndex: 1 },
    ],
  },
  {
    id: "mfe-frontend",
    keywords: [
      "mfe",
      "micro",
      "micro-frontend",
      "module federation",
      "frontend",
      "react",
      "next",
      "nextjs",
      "web vitals",
      "performance",
      "ui",
      "design system",
      "typescript",
      "tailwind",
      "gsap",
      "atlas",
      "squad",
      "lead",
    ],
    answer: `Manan architected a Module Federation micro-frontend platform at ${EXPERIENCE_COMPANY.name} enabling 10+ product teams to deploy independently with zero host rebuilds. He also led a 4-engineer squad focused on Core Web Vitals, automated testing, and strict TypeScript standards.`,
    highlights: [
      `${EXPERIENCE_SYSTEMS[1].headlineMetric.value}: ${EXPERIENCE_SYSTEMS[1].headlineMetric.label} on one unified shell.`,
      "446 core commits and 2 promotions in under 3 years (630+ org commits, 370+ PRs across 9 repos).",
      "Built project-atlas (Next.js 16, Supabase, Three.js, GSAP, Mapbox GL) and contributed to vitejs/vite.",
    ],
    citations: [
      { label: `${PHASES[2].code} ${PHASES[2].label} · Micro-Frontend`, phaseIndex: 2, systemIndex: 1 },
      { label: `${PHASES[2].code} ${PHASES[2].label} · Perf & UI Lead`, phaseIndex: 2, systemIndex: 3 },
      { label: `${PHASES[1].code} ${PHASES[1].label} · project-atlas`, phaseIndex: 1 },
    ],
  },
  {
    id: "iam-backend",
    keywords: [
      "iam",
      "auth",
      "keycloak",
      "oidc",
      "oauth",
      "rbac",
      "jwt",
      "sso",
      "bff",
      "security",
      "backend",
      "node",
      "spring",
      "java",
      "postgres",
      "redis",
      "api",
    ],
    answer:
      "At HCLSoftware, Manan built the unified identity and BFF layer securing federated enterprise apps using Keycloak, OIDC, OAuth2, SSO, JWT validation, and server-side RBAC across Node.js and Spring Boot services.",
    highlights: [
      "Zero-trust cross-MFE synchronized session management.",
      "Least-privilege BFF API proxying backed by PostgreSQL, Redis, Docker & Kubernetes.",
      "Experience spans REST, GraphQL, Fastify/NestJS, Python, and Spring Boot.",
    ],
    citations: [
      { label: `${PHASES[2].code} ${PHASES[2].label} · IAM & BFF`, phaseIndex: 2, systemIndex: 2 },
      { label: `${PHASES[3].code} ${PHASES[3].label} · Dependencies`, phaseIndex: 3 },
    ],
  },
  {
    id: "oss",
    keywords: ["open source", "oss", "vite", "vitejs", "pr", "pull request", "registry", "npm"],
    answer:
      "Manan contributes to widely used developer ecosystems, including vitejs/vite documentation and publishing an official MCP server to both npm and the Model Context Protocol Registry.",
    highlights: OSS_HIGHLIGHTS.map((o) => `${o.repo} (${o.badge}): ${o.summary}`),
    citations: [
      { label: `${PHASES[1].code} ${PHASES[1].label} · Open Source`, phaseIndex: 1 },
    ],
  },
  {
    id: "credentials",
    keywords: [
      "cert",
      "certification",
      "certified",
      "education",
      "degree",
      "college",
      "university",
      "cgpa",
      "aws",
      "gcp",
      "google cloud",
      "rkgit",
      "aktu",
      "btech",
      "b.tech",
    ],
    answer: `Manan holds 3 verified certifications and a ${EDUCATION.degree} from ${EDUCATION.institution} (${EDUCATION.period}) with ${EDUCATION.score}.`,
    highlights: CERTIFICATIONS.map((c) => `${c.title} — ${c.issuer} (${c.year})`),
    citations: [
      { label: `${PHASES[4].code} ${PHASES[4].label} · Credentials`, phaseIndex: 4 },
    ],
  },
  {
    id: "stack",
    keywords: [
      "stack",
      "skill",
      "skills",
      "tech",
      "technology",
      "language",
      "framework",
      "toolset",
      "docker",
      "kubernetes",
      "k8s",
      "cloud",
    ],
    answer:
      "Manan works end-to-end across 7 technical domains: AI/Agents & MCP, Frontend & UI Systems, Platform & Architecture, Backend & APIs, Data & Messaging, Identity & Security, and Cloud/DevOps & Quality.",
    highlights: TECH_CATEGORIES.slice(0, 4).map(
      (cat) => `${cat.title}: ${cat.skills.slice(0, 5).join(", ")}`
    ),
    citations: [
      { label: `${PHASES[3].code} ${PHASES[3].label} · Technical Arsenal`, phaseIndex: 3 },
    ],
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "email",
      "hire",
      "hiring",
      "role",
      "job",
      "open",
      "available",
      "availability",
      "resume",
      "linkedin",
      "github",
      "location",
      "remote",
      "bengaluru",
      "relocate",
    ],
    answer: `Manan is open to Senior Full-Stack, Frontend Platform, and Production AI / Agent Engineering roles (${HERO_DATA.location}). Reach out directly at ${CONTACT_DATA.email} or review his resume and profiles.`,
    highlights: [
      `Email: ${CONTACT_DATA.email}`,
      `GitHub: ${CONTACT_DATA.github}`,
      `Resume: ${CONTACT_DATA.resumePath}`,
    ],
    citations: [
      { label: `${PHASES[5].code} ${PHASES[5].label} · Contact`, phaseIndex: 5 },
      { label: `${PHASES[0].code} ${PHASES[0].label} · Summary`, phaseIndex: 0 },
    ],
  },
  {
    id: "experience-overview",
    keywords: [
      "experience",
      "hcl",
      "hclsoftware",
      "work",
      "career",
      "promotion",
      "promotions",
      "years",
      "commit",
      "commits",
      "senior",
      "who",
      "manan",
      "about",
      "summary",
    ],
    answer: `${HERO_DATA.name} is a ${HERO_DATA.role} (${EXPERIENCE_COMPANY.period}) with 2 promotions in under 3 years. ${HERO_DATA.hook}`,
    highlights: [
      "3 Yrs Experience · 2 Promotions · 446 Core Commits · 630+ Org Commits.",
      `Systems: ${EXPERIENCE_SYSTEMS.map((s) => s.shortTitle).join(", ")}.`,
      `Projects: ${PROJECTS.map((p) => p.name).join(", ")}.`,
    ],
    citations: [
      { label: `${PHASES[0].code} ${PHASES[0].label} · Overview`, phaseIndex: 0 },
      { label: `${PHASES[2].code} ${PHASES[2].label} · HCLSoftware`, phaseIndex: 2, systemIndex: 0 },
    ],
  },
];

export function askPortfolioAgent(rawQuery: string): AgentResponse {
  const query = rawQuery.trim();
  const normalized = query.toLowerCase();

  if (!normalized) {
    return {
      query,
      grounded: false,
      answer: "Ask a question about Manan's projects, MCP systems, HCLSoftware experience, tech stack, certifications, or contact details.",
      highlights: [],
      citations: [],
    };
  }

  const tokens = normalized
    .replace(/[^a-z0-9\s.-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  let bestEntry: CorpusEntry | null = null;
  let bestScore = 0;

  for (const entry of CORPUS) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.includes(" ") ? 3 : 2;
      } else if (tokens.some((tok) => kw.includes(tok) && tok.length >= 3)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (!bestEntry || bestScore < 2) {
    return {
      query,
      grounded: false,
      answer:
        "No grounded match found in MANAN.SYS corpus. Like sourcebound, this agent refuses to guess outside verified portfolio data.",
      highlights: [
        "Try asking about MCP work, Sourcebound eval results, Micro-Frontends, Keycloak IAM, certifications, or how to contact Manan.",
      ],
      citations: [
        { label: `${PHASES[0].code} ${PHASES[0].label}`, phaseIndex: 0 },
        { label: `${PHASES[1].code} ${PHASES[1].label}`, phaseIndex: 1 },
        { label: `${PHASES[2].code} ${PHASES[2].label}`, phaseIndex: 2 },
      ],
    };
  }

  return {
    query,
    grounded: true,
    answer: bestEntry.answer,
    highlights: bestEntry.highlights,
    citations: bestEntry.citations,
  };
}
