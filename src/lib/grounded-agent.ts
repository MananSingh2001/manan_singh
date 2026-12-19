import {
  ARTIFACTS,
  CANOPY_CATEGORIES,
  CERTIFICATIONS,
  CONTACT_DATA,
  EDUCATION,
  HERO_DATA,
  OSS_HIGHLIGHTS,
  REALMS,
  ROOT_BRANCHES,
  ROOTS_COMPANY,
} from "@/data/portfolio";

export interface OracleCitation {
  label: string;
  realmIndex: number;
  branchIndex?: number;
}

export interface OracleResponse {
  query: string;
  grounded: boolean;
  answer: string;
  highlights: string[];
  citations: OracleCitation[];
}

interface CorpusEntry {
  id: string;
  keywords: string[];
  answer: string;
  highlights: string[];
  citations: OracleCitation[];
}

const CORPUS: CorpusEntry[] = [
  {
    id: "mcp-langgraph",
    keywords: [
      "mcp",
      "model context protocol",
      "langgraph",
      "agent",
      "agentic",
      "python",
      "liquibase",
      "websocket",
      "figma",
      "anthropic",
      "ai",
      "tool",
    ],
    answer: `Manan builds production AI and MCP systems across ${ROOTS_COMPANY.name} and open source. At ${ROOTS_COMPANY.name}, he built a Python/LangGraph multi-agent backend operating DevOps tooling via MCP servers with PostgreSQL/Liquibase persistence. He also open-sourced @manansiingh/figma-react-mcp-server on npm and the Official MCP Registry.`,
    highlights: [
      "ROOTS · Branch 01: Python/LangGraph multi-agent runtime, WebSocket/REST task metadata & resume-flow hardening.",
      "ARTIFACTS · figma-react-mcp-server: generates typed React MFE components consumable by any MCP agent.",
      "STARS · Anthropic MCP (Core Intro + Advanced Tooling & Architectures).",
    ],
    citations: [
      { label: `${REALMS[2].code} ${REALMS[2].label} · Agentic AI & MCP`, realmIndex: 2, branchIndex: 0 },
      { label: `${REALMS[1].code} ${REALMS[1].label} · figma-react-mcp-server`, realmIndex: 1 },
      { label: `${REALMS[4].code} ${REALMS[4].label} · Anthropic MCP`, realmIndex: 4 },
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
      "judge",
      "citation",
      "hallucination",
      "refusal",
    ],
    answer:
      "sourcebound is a grounded RAG assistant (Node.js, pgvector, embeddings) answering strictly from a document corpus with inline citations and honest no-coverage refusals.",
    highlights: [
      "Cohere cross-encoder reranker lifts retrieval MRR from 0.73 → 0.94.",
      "Ships with a CI evaluation harness (hit-rate@k, MRR, LLM-as-judge) + reliability layer.",
      "Live demo: sourcebound-one.vercel.app.",
    ],
    citations: [
      { label: `${REALMS[1].code} ${REALMS[1].label} · sourcebound`, realmIndex: 1 },
    ],
  },
  {
    id: "perf-vitals-mfe",
    keywords: [
      "vitals",
      "lcp",
      "performance",
      "latency",
      "redux",
      "interaction",
      "next",
      "nextjs",
      "frontend",
      "mfe",
      "micro",
      "micro-frontend",
      "module federation",
      "release",
      "lead",
      "squad",
      "review",
      "commits",
    ],
    answer: `As #1 MFE contributor (446 commits) and Acting UI Lead (4-engineer squad) at ${ROOTS_COMPANY.name}, Manan drove major velocity and Web Vitals wins across 10+ product teams.`,
    highlights: [
      "Micro-Frontend Platform: ~75% faster release coordination (2–3 weeks → 1–2 days).",
      "Core Web Vitals (Next.js 15): LCP 4.2s → 1.7s (~60% faster).",
      "Redux Toolkit migration: ~50% lower interaction latency; code review #1 contribution in 2026 (35%).",
    ],
    citations: [
      { label: `${REALMS[2].code} ${REALMS[2].label} · Perf & Leadership`, realmIndex: 2, branchIndex: 3 },
      { label: `${REALMS[2].code} ${REALMS[2].label} · Micro-Frontends`, realmIndex: 2, branchIndex: 1 },
    ],
  },
  {
    id: "iam-bff",
    keywords: [
      "iam",
      "keycloak",
      "oidc",
      "oauth",
      "sso",
      "rbac",
      "jwt",
      "bff",
      "graphql",
      "security",
      "auth",
      "backend",
      "node",
      "api",
    ],
    answer: `Manan secured 10+ distributed apps at ${ROOTS_COMPANY.name} with Keycloak, OIDC, SSO, and server-side RBAC, paired with a Node.js/GraphQL BFF that cut API latency by ~30% and boosted cross-team efficiency by ~30%.`,
    highlights: [
      "Keycloak + OIDC + SSO + server-side RBAC across 10+ distributed apps.",
      "Node.js/GraphQL BFF reducing API latency ~30%.",
      "Backend stack also covers Express, Spring Boot, REST, WebSocket, PostgreSQL, Liquibase & Redis.",
    ],
    citations: [
      { label: `${REALMS[2].code} ${REALMS[2].label} · IAM & BFF`, realmIndex: 2, branchIndex: 2 },
      { label: `${REALMS[3].code} ${REALMS[3].label} · Backend & IAM`, realmIndex: 3 },
    ],
  },
  {
    id: "oss-atlas",
    keywords: [
      "oss",
      "open source",
      "vite",
      "vitejs",
      "registry",
      "npm",
      "atlas",
      "three",
      "mapbox",
      "globe",
      "project",
      "projects",
    ],
    answer:
      "Beyond sourcebound and figma-react-mcp-server, Manan shipped project-atlas (Next.js, Three.js, GSAP, Mapbox, Supabase) with a 3D globe and real-time itineraries, and contributed across open source including vitejs/vite (79k+ ★) and the MCP Registry.",
    highlights: [
      ...OSS_HIGHLIGHTS.map((o) => `${o.repo} (${o.badge}): ${o.summary}`),
      `Flagship artifacts: ${ARTIFACTS.map((a) => a.name).join(", ")}.`,
    ],
    citations: [
      { label: `${REALMS[1].code} ${REALMS[1].label} · Open Source`, realmIndex: 1 },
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
      "cgpa",
      "rkgit",
      "aktu",
      "aws",
      "gcp",
      "google cloud",
      "btech",
      "b.tech",
    ],
    answer: `Manan holds 3 certifications and a ${EDUCATION.degree} from ${EDUCATION.institution} (${EDUCATION.year}) with ${EDUCATION.score}.`,
    highlights: CERTIFICATIONS.map((c) => `${c.title} — ${c.issuer} (${c.year})`),
    citations: [
      { label: `${REALMS[4].code} ${REALMS[4].label} · Constellations`, realmIndex: 4 },
    ],
  },
  {
    id: "canopy-stack",
    keywords: [
      "stack",
      "skill",
      "skills",
      "tech",
      "language",
      "languages",
      "cloud",
      "docker",
      "kubernetes",
      "testing",
      "jest",
      "cypress",
    ],
    answer:
      "The Canopy spans 7 engineering domains: AI & Agents, Frontend, Backend, Cloud & DevOps, Identity & Security, Languages, and Testing.",
    highlights: CANOPY_CATEGORIES.slice(0, 4).map(
      (cat) => `${cat.title}: ${cat.skills.slice(0, 5).join(", ")}`
    ),
    citations: [
      { label: `${REALMS[3].code} ${REALMS[3].label} · Technical Arsenal`, realmIndex: 3 },
    ],
  },
  {
    id: "portal-contact",
    keywords: [
      "contact",
      "email",
      "reach",
      "hire",
      "role",
      "job",
      "open",
      "available",
      "resume",
      "linkedin",
      "github",
      "remote",
      "bengaluru",
    ],
    answer: `Manan is open to Senior Full-Stack, Frontend Platform, and Production AI / Agent Engineering roles (${HERO_DATA.location}). Reach him directly at ${CONTACT_DATA.email}.`,
    highlights: [
      `Email: ${CONTACT_DATA.email}`,
      `GitHub: ${CONTACT_DATA.github}`,
      `LinkedIn: ${CONTACT_DATA.linkedin}`,
    ],
    citations: [
      { label: `${REALMS[5].code} ${REALMS[5].label} · Contact`, realmIndex: 5 },
    ],
  },
  {
    id: "overview",
    keywords: ["who", "manan", "about", "hcl", "hclsoftware", "experience", "promotion", "summary"],
    answer: `${HERO_DATA.name} is a ${HERO_DATA.role} (${ROOTS_COMPANY.period}), promoted twice in under 3 years. ${HERO_DATA.hook}`,
    highlights: [
      "3 Yrs Exp · 2 Promotions (<3 Yrs) · 446 Core Commits (#1 MFE contributor).",
      `Branches: ${ROOT_BRANCHES.map((b) => b.shortTitle).join(", ")}.`,
    ],
    citations: [
      { label: `${REALMS[0].code} ${REALMS[0].label} · Overview`, realmIndex: 0 },
      { label: `${REALMS[2].code} ${REALMS[2].label} · The Roots`, realmIndex: 2, branchIndex: 0 },
    ],
  },
];

export function askOracle(rawQuery: string): OracleResponse {
  const query = rawQuery.trim();
  const normalized = query.toLowerCase();

  if (!normalized) {
    return {
      query,
      grounded: false,
      answer:
        "Ask The Oracle anything about Manan's MCP systems, Sourcebound evaluations, HCLSoftware impact, tech canopy, credentials, or contact portal.",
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
        "No coverage found in the Yggdrasil corpus. Like sourcebound, The Oracle refuses to speculate beyond Manan's verified resume and project data.",
      highlights: [
        "Try asking about MCP & LangGraph, Sourcebound evals, Core Web Vitals, Keycloak IAM, certifications, or how to reach Manan.",
      ],
      citations: [
        { label: `${REALMS[0].code} ${REALMS[0].label}`, realmIndex: 0 },
        { label: `${REALMS[1].code} ${REALMS[1].label}`, realmIndex: 1 },
        { label: `${REALMS[2].code} ${REALMS[2].label}`, realmIndex: 2 },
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
