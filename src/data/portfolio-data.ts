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
    subtitle: "Migrating a core web platform and 3 Chrome extensions from Material-UI v4 to a custom Tailwind CSS component system.",
    role: "Engineering Lead (7 Engineers)",
    timeline: "Taghash • Architectural Initiative",
    tags: ["React.js", "Tailwind CSS", "Design Systems", "Chrome Extensions", "HLD/LLD"],
    metrics: [
      "Unified 4 separate codebases under 1 token architecture",
      "Eliminated heavy runtime CSS-in-JS overhead from MUI v4",
      "Zero feature-delivery downtime during incremental migration",
    ],
    status: "published",
    summary:
      "Spearheaded the incremental migration of Taghash's core enterprise web platform and 3 production Chrome extensions from legacy Material-UI (v4) to a modern, zero-runtime Tailwind CSS design system. Designed the shared token bridge, established headless primitive wrappers with Radix UI, and orchestrated a team of 7 developers over 2 quarters with 0% feature freeze.",
    architectureHighlights: [
      "HLD Diagram: Shared Tailwind preset package & Radix headless primitive layer consumed via monorepo packages",
      "Token Bridge: CSS variables mapped to design tokens, ensuring cross-runtime compatibility between web DOM and extension content scripts",
      "Strangler Fig Migration: Side-by-side MUI & Tailwind styling isolation avoiding stylesheet bleeding in extension shadow DOMs",
      "Interactive Widget: Side-by-side bundle & render benchmark simulator",
    ],
    challenge:
      "Material-UI v4 injected heavy dynamic runtime styles causing layout recalculations and bundle bloat across 3 Chrome extensions and web. Running different style runtimes simultaneously risked CSS specificity collisions and ballooned extension memory.",
    solution:
      "Architected a custom design token schema utilizing CSS custom properties. Implemented shadow DOM CSS scoping for Chrome extension content scripts and adopted Radix UI unstyled primitives layered with utility classes for web.",
    impact: [
      "38% reduction in production JavaScript bundle size across browser extensions",
      "45% faster first-paint and interaction latency on complex table views",
      "Zero production regression or client-facing downtime during parallel migration",
    ],
    technologies: ["React.js", "Tailwind CSS", "Radix UI", "Chrome Extension Manifest V3", "TypeScript", "Vite", "Webpack"],
  },
  {
    slug: "genai-document-visualization-workspace",
    id: "CS-02",
    title: "GenAI Document Analysis & Dynamic Visualization Engine",
    subtitle: "Architecting resilient client-side state and streaming chart interfaces for enterprise AI workflows.",
    role: "Lead Frontend Architect",
    timeline: "Taghash AI • Core Product",
    tags: ["React.js", "TanStack Query", "Redux", "GenAI UI", "Dynamic Charts"],
    metrics: [
      "Automated document summarization & file generation workflows",
      "Dynamic JSON-to-Chart schema rendering engine",
      "Optimistic UI & cache invalidation via TanStack Query",
    ],
    status: "published",
    summary:
      "Architected the frontend for Taghash AI, delivering high-throughput interactive workspaces for enterprise document analysis. Engineered dynamic Server-Sent Events (SSE) streaming decoders, JSON-schema chart renderers, and multi-tier caching with TanStack Query and Redux Toolkit.",
    architectureHighlights: [
      "State Flow Diagram: TanStack Query server-state caching layered with Redux global UI state and streaming chunk accumulators",
      "Schema-Driven Charting: Dynamic AST parser translating arbitrary LLM JSON responses into responsive, accessible chart components",
      "Resilient Stream Handling: Chunk buffer with auto-reconnect, exponential backoff, and progressive Markdown table rendering",
      "Interactive Sandbox: Simulated AI PDF-to-Chart streaming PoC with live data generation",
    ],
    challenge:
      "Unstructured generative AI outputs created volatile UI states. Rendering streaming tokens alongside real-time analytical charts caused frequent re-render thrashing and dropped animation frames on low-powered client devices.",
    solution:
      "Decoupled the streaming text pipeline from the data visualization layer. Implemented token throttling (requestAnimationFrame batching), normalized chart schemas, and optimistic mutation states for fast prompt-to-render turnaround.",
    impact: [
      "Smooth 60 FPS streaming rendering with zero frame drop during heavy token generation",
      "Instant chart generation across 6 distinct visualization archetypes (Bar, Line, Radar, Waterfall, Donut, Sankey)",
      "40% decrease in server API round-trips via aggressive query deduplication and persistent query caches",
    ],
    technologies: ["React.js", "TanStack Query v5", "Redux Toolkit", "SSE / Streaming", "Recharts", "TypeScript"],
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
