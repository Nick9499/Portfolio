export interface CaseStudyItem {
  slug: string;
  id: string;
  title: string;
  subtitle: string;
  role: string;
  timeline: string;
  tags: string[];
  metrics: string[];
  status: "placeholder" | "published";
  summary: string;
  architectureHighlights: string[];
  challenge?: string;
  solution?: string;
  impact?: string[];
  technologies?: string[];
}

export interface PersonalProjectItem {
  slug: string;
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: string;
  liveUrl: string;
  apiHealthUrl: string;
  frontendRepo: string;
  backendRepo: string;
  stack: {
    frontend: string[];
    backend: string[];
    infra: string[];
  };
  highlights: string[];
  metrics: { label: string; value: string; detail: string }[];
}

export const PROFILE_DATA = {
  name: "Subhajit Sarkar",
  title: "Engineering Lead & Senior Frontend Engineer",
  location: "Cooch Behar, West Bengal, India (Remote-Ready)",
  email: "sarkarsubhajit9499@gmail.com",
  phone: "+91-8116878502",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  summary:
    "Engineering Lead & Senior Frontend Engineer with 5+ years of experience architecting and scaling web, mobile (Flutter), and Chrome extension ecosystems. Proven track record leading cross-functional teams of up to 7 engineers from HLD/LLD system design to production deployment.",
  heroMetrics: [
    { label: "Years Experience", value: "5+" },
    { label: "Team Size Led", value: "7 Devs" },
    { label: "Apps Migrated to Tailwind", value: "4 Platforms" },
    { label: "Multi-Store Releases", value: "Web, iOS, Android, Chrome" },
  ],
};

export const CASE_STUDIES_PLACEHOLDER: CaseStudyItem[] = [
  {
    slug: "multi-app-design-system-migration",
    id: "CS-01",
    title: "Multi-App UI Modernization & Design System Architecture",
    subtitle: "Migrating 4 Production Apps from Material-UI v4 to Tailwind Primitives, Building a Headless TipTap RTE, and Unblocking React 19 with Zero-Downtime Rollouts.",
    role: "Engineering Lead & Frontend Architect",
    timeline: "Taghash • 1 Core Web Platform + 3 Chrome Extensions",
    tags: ["React 19", "Tailwind CSS", "Figma Design Tokens", "Custom Primitives", "TipTap RTE", "react-scan"],
    metrics: [
      "-58.9% Vendor JS bundle size reduction (310 KB to 127 KB Gzip)",
      "0ms Runtime CSS injection overhead (eliminated 45ms JSS mount)",
      "4.7x Faster typing responsiveness (<8ms keystroke latency in RTE)",
      "-85.7% Render redundancy (eliminated via react-scan telemetry)",
      "Unblocked React 19 compiler & server actions across 4 production apps",
    ],
    status: "published",
    summary:
      "Spearheaded the architectural migration of Taghash's core enterprise web platform and 3 production Chrome extensions from legacy Material-UI (v4) to an in-house design system (@internal/ui) powered by pure Tailwind CSS and TypeScript. Converted Figma design tokens and component specs into reusable foundational primitives (buttons, inputs, modals) and composite domain widgets (tables, filter bars). Replaced legacy Quill with a headless TipTap rich text engine with custom slash commands and task checklists. Instrumented react-scan profiling to eliminate render cascades and unblocked upgrading the entire multi-app ecosystem to React 19 with zero downtime.",
    architectureHighlights: [
      "Interactive Pipeline Graph: 6-phase node topology rendered via ReactFlow (@xyflow/react)",
      "Figma-to-Code Architecture: Direct token extraction mapped to Tailwind presets and typed component interfaces",
      "Primitives & Non-Primitives Hierarchy: Clean separation between atomic building blocks and composite domain widgets",
      "Multi-Sprint Coexistence: 4-sprint strangler rollout isolating JSS resets via StylesProvider injectFirst",
      "TipTap RTE Sandbox: Headless ProseMirror document AST with custom slash commands and task checklists",
      "react-scan Profiling: Audit telemetry eliminating render cascades across high-density tables",
    ],
    challenge:
      "Material-UI v4 injected heavy dynamic runtime styles causing layout recalculations and bundle bloat across 3 Chrome extensions and web. Running different style runtimes simultaneously risked CSS specificity collisions and pinned the codebase to React 17. Furthermore, legacy Quill mutated host DOM nodes directly, causing React reconciliation thrashing in nested views.",
    solution:
      "Architected an in-house design system (@internal/ui) translating Figma components into zero-runtime Tailwind CSS + TypeScript components, structured into atomic primitives (Button, Input, Dialog, Tooltip) and non-primitive composites (Data Tables, Filter Bars, Entity Cards). Executed a 4-sprint coexistence migration using scoped JSS preflight overrides. Replaced legacy Quill with a headless TipTap editor backed by ProseMirror ASTs, and instrumented react-scan profiling to eliminate wasted render cascades.",
    impact: [
      "-58.9% Reduction in vendor JS bundle size across web and browser extensions",
      "0ms Runtime CSS overhead: eliminated dynamic JSS style injection on page mount",
      "4.7x Faster typing input responsiveness (<8ms keystroke latency in Rich Text Editor)",
      "Upgraded entire production ecosystem to React 19 with zero regression",
    ],
    technologies: ["React 19", "Next.js (App Router)", "Tailwind CSS", "Custom Primitives & Composites", "Class Variance Authority (CVA)", "@xyflow/react", "TipTap (ProseMirror)", "react-scan", "TypeScript"],
  },
  {
    slug: "genai-document-visualization-workspace",
    id: "CS-02",
    title: "Multi-Modal GenBI Engine & Zero-Trust Dashboard Execution",
    subtitle: "Multi-path LLM stream routing, semantic Cube.js querying, sandboxed iframe dashboard execution, and defense-in-depth API proxying.",
    role: "Engineering Lead / Principal Frontend Architect",
    timeline: "Taghash AI • Analytics & Dashboards",
    tags: ["React 19", "Cube.js", "TanStack Query", "@xyflow/react", "postMessage IPC", "Tailwind CSS", "Zero-Trust Security"],
    metrics: [
      "Zero math hallucinations via semantic Cube.js aggregation schema",
      "100% token insulation: AI code executes in opaque-origin iframe",
      "<180ms TTFT via chunked HTTP/SSE multi-path token stream",
      "Dual allowlist firewall: Host postMessage IPC + Backend Gateway",
    ],
    status: "published",
    summary:
      "Engineered a production Multi-Modal GenBI analytics engine that solves LLM math hallucinations and safe client-side execution of untrusted AI-generated dashboards. Implemented a 3-tier routing pipeline: chunked SSE conversational streaming, semantic Cube.js JSON queries for mathematically guaranteed inline charts, and an opaque-origin sandboxed iframe (<iframe sandbox=\"allow-scripts\">) for dynamic AI dashboard bundles. Enforced zero-trust defense-in-depth where all iframe network calls are intercepted via a typed postMessage IPC bridge, validated against strict endpoint allowlists, and authenticated with host bearer tokens.",
    architectureHighlights: [
      "Interactive Flow Diagram: 4-tier multi-modal architecture with ReactFlow (@xyflow/react)",
      "Semantic Query Translation: LLM generates verified Cube.js JSON measures/dimensions instead of raw numbers",
      "Zero-Trust iFrame Isolation: Dynamic AI dashboards isolated without allow-same-origin to prevent DOM/cookie theft",
      "Defense-in-Depth Host IPC Proxy: Typed postMessage bridge with dual host and backend endpoint allowlists",
      "Interactive PoC Sandbox: 3-mode simulator testing SSE text, Cube.js charts, and prompt-injection firewall blocks",
    ],
    challenge:
      "Enterprise BI interfaces face two fatal risks: (1) LLMs hallucinate calculations when aggregating large datasets directly in text streams; (2) Rendering AI-generated multi-widget dashboard HTML directly in the application DOM (dangerouslySetInnerHTML) creates severe Cross-Site Scripting (XSS) and prompt-injection risks that expose session tokens, localStorage, and internal endpoints.",
    solution:
      "Architected a 3-tier pipeline: Path A routes conversational tokens via chunked SSE. Path B extracts structured Cube.js JSON queries, validates schemas, and fetches verified aggregations. Path C executes AI dashboard bundles inside an opaque-origin <iframe sandbox=\"allow-scripts\"> without allow-same-origin. Built a bidirectional postMessage IPC proxy on the host React app that validates payloads against an endpoint allowlist and attaches auth credentials.",
    impact: [
      "Eliminated 100% of LLM mathematical hallucinations by offloading aggregation to semantic Cube.js layers",
      "Zero security vulnerabilities: AI-generated scripts completely insulated from parent DOM, cookies, and tokens",
      "Sub-180ms Time-To-First-Token (TTFT) with fluid 60 FPS streaming",
      "Allowed enterprise clients to safely generate and run dynamic multi-widget dashboards in production",
    ],
    technologies: ["React 19", "TypeScript", "Cube.js", "TanStack Query", "@xyflow/react", "postMessage IPC", "Tailwind CSS", "shadcn/ui"],
  },
  {
    slug: "enterprise-hierarchical-state-engine",
    id: "CS-03",
    title: "High-Density Task Hierarchy & Permission-Based Bookmarking",
    subtitle: "Designing normalized state management for deeply nested subtasks, batch operations, and cross-platform sync.",
    role: "Senior Frontend & Mobile Lead",
    timeline: "Taghash • Core Enterprise Systems",
    tags: ["React.js", "TanStack Query", "Redux", "Flutter", "Normalized State"],
    metrics: [
      "100+ active enterprise users across Web, iOS, and Android",
      "Complex hierarchical data (subtasks, attachments, dynamic assignments)",
      "Batch entity cloning, permission sharing, and filtered dataset persistence",
    ],
    status: "published",
    summary:
      "Designed the normalized client state architecture powering deeply nested task management, recursive subtasks, batch mutations, and cross-platform mobile synchronization across Web, iOS, and Android.",
    architectureHighlights: [
      "LLD Diagram: Normalized entity store with relational ID lookups preventing O(N) tree re-renders",
      "Optimistic Batch Mutations: Reversible client-side transaction logs for bulk task reassignments and status updates",
      "Cross-Platform Schema Parity: Shared state contracts between TypeScript React frontend and Dart Flutter mobile app",
      "Interactive Sandbox: High-density hierarchical task tree demo with instant filtering and drag/drop re-ordering",
    ],
    challenge:
      "Enterprise clients with 1,000+ deeply nested task hierarchies experienced UI freezes when updating single leaf nodes due to naive recursive tree state architectures and un-indexed list re-renders.",
    solution:
      "Engineered an entity-normalized store (entities indexed by ID, relations managed via arrays of IDs). Created memoized selector pipelines and optimistic client transaction rollback queues.",
    impact: [
      "Reduced tree re-render time from 420ms to under 12ms for 1,000+ node hierarchies",
      "Shared business logic and serialization schemas between React web and Flutter mobile apps",
      "Zero data desynchronization incidents reported across distributed enterprise deployments",
    ],
    technologies: ["React.js", "Redux Toolkit", "Flutter / Dart", "TanStack Query", "IndexedDB", "WebSockets"],
  },
  {
    slug: "chrome-extension-architecture",
    id: "CS-04",
    title: "Sandboxed iFrame Isolation & In-Browser API Firewalling",
    subtitle: "Architecting a zero-trust Manifest V3 Chrome extension ecosystem with sandboxed UI frames and background proxy firewalls.",
    role: "Engineering Lead & Extension Architect",
    timeline: "Taghash • 3 Production Chrome Extensions",
    tags: ["Chrome Extensions (MV3)", "Sandboxed iFrames", "Service Workers", "API Firewall", "IPC Communication", "Security"],
    metrics: [
      "Zero-trust DOM isolation preventing host-page script poisoning",
      "100% token insulation: auth tokens strictly contained in background SW",
      "Under 8ms IPC roundtrip latency across 4-hop security pipeline",
      "100+ active enterprise users across Chrome Web Store deployments",
    ],
    status: "published",
    summary:
      "Architected a secure, resilient Manifest V3 Chrome extension ecosystem across 3 production enterprise extensions. Eliminated DOM stylesheet contamination and XSS exposure by running the entire React + Tailwind application inside an isolated sandboxed iframe. Implemented an in-browser API firewall within the Manifest V3 service worker that enforces endpoint allowlists, sanitizes payloads, and isolates enterprise bearer tokens so untrusted host webpages (like LinkedIn or Salesforce DOMs) can never intercept credentials.",
    architectureHighlights: [
      "Interactive Flow Diagram: 4-tier isolation architecture rendered via ReactFlow (@xyflow/react)",
      "Strict Origin Verification: Cryptographic handshake and origin check on every window.postMessage payload",
      "API Firewall & Token Vault: Manifest V3 service worker injects encrypted Bearer tokens with zero DOM exposure",
      "Interactive Sandbox: Live IPC packet tracer and threat exfiltration firewall simulator",
    ],
    challenge:
      "Modern browser extensions injected directly into host pages suffer from style bleeding, CSS collision, and critical security vulnerabilities: third-party scripts on the host page can inspect memory, tamper with DOM inputs, or intercept authorization headers sent directly from content scripts.",
    solution:
      "Engineered a 4-tier isolation architecture: an unobtrusive Content Script observer running in the host context, a strictly Sandboxed iFrame embedding the React UI with zero DOM access to the host page, and a Manifest V3 Background Service Worker acting as an in-browser reverse proxy and API firewall with strict origin verification.",
    impact: [
      "Zero CSS inheritance leaks or host page style collisions across all host domains",
      "Eliminated credential theft vectors: Content Scripts never possess API keys or Bearer tokens",
      "Passed Google Chrome Web Store Manifest V3 security and privacy audits with zero review flags",
    ],
    technologies: ["Chrome Extension Manifest V3", "React.js", "Tailwind CSS", "TypeScript", "Service Workers", "postMessage IPC", "Security Architecture"],
  },
];

export const EXPERIENCE_DATA = [
  {
    company: "Taghash",
    location: "Remote",
    role: "Engineering Lead / Senior Frontend & Mobile Engineer",
    period: "Aug 2021 – Present",
    highlights: [
      "Engineering Leadership & Delivery: Lead a team of 7 frontend and mobile developers; drive sprint planning, write PRDs, define High-Level (HLD) and Low-Level Designs (LLD), and enforce high engineering standards via code reviews.",
      "UI Modernization & Design System: Spearheaded the architectural migration of the core web platform and 3 Chrome extensions from Material-UI (v4) to an in-house Tailwind CSS component system, establishing a unified design language and reducing third-party dependency overhead across 4 apps.",
      "GenAI Interface Development: Architected the front-end for Taghash AI, implementing interactive workflows for document analysis, automatic file generation/summarization, and dynamic rendering of data visualizations, charts, and dashboards.",
      "Data Fetching & State Architecture: Engineered reliable, performant client-side architecture using TanStack Query for asynchronous server-state caching/synchronization and Redux for global application state.",
      "Core Product Systems: Designed and built an enterprise Task Management System with complex hierarchical data (statuses, progress indicators, subtasks, file attachments) and a versatile List & Bookmarking System for batch-organizing entities.",
      "Mobile & Extension Releases: Maintained and expanded the company’s cross-platform Flutter mobile app for over a year; continuously handled production release cycles for 100+ active enterprise users across the Chrome Web Store, Google Play Store, and iOS App Store.",
    ],
  },
  {
    company: "Independent Consulting / Freelance",
    location: "Remote",
    role: "Lead Software Consultant (Web & Mobile)",
    period: "Aug 2025 – Aug 2026",
    highlights: [
      "Team Direction & Delivery: Directed an agile team of 5 engineers from initial discovery through production delivery for a full-scale e-commerce and CRM platform.",
      "CRM & Telephony Platform: Built high-converting checkout funnels, comprehensive reporting dashboards, and integrated telephony workflows inspired by platforms like Checkout Champ.",
      "Companion Mobile Application: Designed and deployed a cross-platform Flutter application for the CRM, enabling remote access to live sales metrics, customer communications, and lead pipelines.",
    ],
  },
];

export const SKILLS_MATRIX = {
  frontend: [
    "React.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Redux Toolkit",
    "TanStack Query (React Query)",
    "Tailwind CSS",
    "shadcn/ui",
    "Material-UI (MUI)",
    "HTML5 / CSS3",
  ],
  mobileAndExtensions: [
    "Flutter",
    "Dart",
    "Chrome Extension APIs (Manifest V3)",
    "Cross-Platform Architecture",
    "Google Play Console",
    "Apple App Store Connect",
  ],
  architectureAndSystems: [
    "High-Level Design (HLD)",
    "Low-Level Design (LLD)",
    "Design Systems & Component Libraries",
    "State Normalization & Cache Invalidation",
    "RESTful API Integration",
  ],
  leadership: [
    "Team Leadership (7+ Engineers)",
    "Technical Spec & PRD Authoring",
    "Sprint Planning & Agile/Scrum",
    "Code Reviews & Mentorship",
  ],
};

export const PERSONAL_PROJECTS_DATA: PersonalProjectItem[] = [
  {
    slug: "searchy",
    id: "PROJ-01",
    name: "Searchy",
    tagline: "Multi-Tenant AI Workspace, Cloud Drive & Agentic Document Engine",
    description:
      "End-to-end full-stack platform I designed, built, and deployed across Vercel and AWS EC2. Combines an S3-backed cloud file drive, background Google Drive BullMQ imports, an AI agent with tool calling & multi-format document generation (PDF, DOCX, XLSX, PPTX), OpenBao Transit encryption, and multi-tenant organizations.",
    status: "Live • Vercel + AWS EC2",
    liveUrl: "https://searchy-frontend.vercel.app/",
    apiHealthUrl: "https://searchy-frontend.vercel.app/health",
    frontendRepo: "https://github.com/Nick9499/searchy-frontend",
    backendRepo: "https://github.com/Nick9499/Searchy",
    stack: {
      frontend: [
        "React 19",
        "TypeScript",
        "Vite 6",
        "TanStack Router",
        "Tailwind CSS",
        "Radix UI",
        "Recharts",
      ],
      backend: [
        "Node.js 24",
        "Express 5",
        "PostgreSQL 17",
        "Drizzle ORM",
        "Redis 7 + BullMQ",
        "Vercel AI SDK",
        "OpenBao (Vault)",
      ],
      infra: [
        "AWS EC2 (t3.micro)",
        "AWS S3",
        "Caddy 2 (Auto HTTPS)",
        "Vercel Edge Rewrites",
        "Docker Compose",
        "GitHub Actions + GHCR",
      ],
    },
    highlights: [
      "Vercel SPA proxying /api/* and /health via edge rewrites to Caddy TLS termination on AWS EC2",
      "5-container t3.micro Docker Compose stack: Caddy, Node 24 API, Postgres 17, Redis 7, and memory-capped OpenBao (192MB)",
      "Zero-trust secret handling via OpenBao AppRole auth, KV v2 secrets, and Transit key encryption (searchy-app-key)",
      "Multi-model AI Agent (Gemini + Groq + Tavily) streaming NDJSON responses with Drive tools & native PDF/DOCX/XLSX/PPTX synthesis",
    ],
    metrics: [
      { label: "Hosting", value: "AWS + Vercel", detail: "EC2 t3.micro & S3 + Vercel" },
      { label: "Secrets", value: "OpenBao", detail: "AppRole + Transit Key" },
      { label: "Containers", value: "5 Services", detail: "Caddy TLS + isolated DB/Redis" },
      { label: "CI/CD", value: "GH Actions", detail: "Lint, Vitest, GHCR & Rollout" },
    ],
  },
];
