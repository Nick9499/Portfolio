# Subhajit Sarkar — Engineering Lead & Senior Frontend Portfolio (PRD & Base Architecture)

## 1. Project Overview

A high-performance, developer-centric portfolio engineered to showcase **5+ years of frontend architecture, cross-platform delivery (Web, Mobile, Chrome Extensions), and engineering leadership (7+ devs)**.

Because production work at prior organizations is protected under NDA, this platform uses an **Interactive Case Study Architecture**—combining system design diagrams (HLD/LLD), technical deep-dives, and isolated `"use client"` interactive sandboxes.

---

## 2. Recommended Tech Stack & Setup

### Core Stack

- **Framework:** Next.js (App Router) with TypeScript (or Vite + React SPA if single-page modal flow is preferred)
- **Styling & UI Primitives:** Tailwind CSS + `shadcn/ui` (Radix UI primitives)
- **Animations:** Framer Motion (using `LazyMotion` + `domAnimation` for minimal bundle footprint)
- **Interactive Sandbox State:** TanStack Query (v5) + Redux Toolkit (isolated to interactive case study widgets)
- **Icons & Typography:** `lucide-react`, `Geist Sans` / `Plus Jakarta Sans` (headings/body), `JetBrains Mono` (metrics, badges, code blocks)

### Quick Initialization Commands

```bash
# 1. Initialize Next.js with TypeScript and Tailwind
npx create-next-app@latest subhajit-portfolio --typescript --tailwind --eslint --app --src-dir

# 2. Initialize shadcn/ui
npx shadcn@latest init

# 3. Add essential shadcn components for the base shell
npx shadcn@latest add button badge card tabs dialog sheet command separator

# 4. Install Framer Motion & Lucide Icons
npm install framer-motion lucide-react
```

---

## 3. Directory & File Architecture

```text
src/
├── app/
│   ├── layout.tsx                 # Root layout, fonts, CommandMenu provider, LazyMotion wrapper
│   ├── page.tsx                   # Home page: Hero, Impact Metrics, Case Study Grid, Experience, Skills
│   └── work/
│       └── [slug]/
│           └── page.tsx           # Dynamic route for NDA-safe Case Studies (Placeholders for now)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx             # Sticky glassmorphic header + Cmd+K trigger button
│   │   ├── CommandMenu.tsx        # shadcn Command (Cmd+K) for quick navigation & resume download
│   │   └── Footer.tsx             # Colophon ("Built with Next.js, Tailwind, shadcn/ui, Framer Motion")
│   ├── sections/
│   │   ├── Hero.tsx               # Value proposition, status badge, CTAs
│   │   ├── MetricsBar.tsx         # High-impact career numbers in monospace font
│   │   ├── CaseStudyGrid.tsx      # 3 featured case study cards with placeholder routing
│   │   ├── ExperienceTimeline.tsx # Taghash & Consulting roles with expandable HLD/LLD highlights
│   │   └── TechArchitecture.tsx   # Categorized skills matrix (Frontend, Mobile/Extensions, Leadership)
│   ├── demos/                     # [PHASE 2] Isolated interactive PoC widgets for case studies
│   │   ├── GenAiStreamDemo.tsx    # Placeholder component
│   │   └── DesignSystemDemo.tsx   # Placeholder component
│   └── ui/                        # Auto-generated shadcn/ui components
└── data/
    └── portfolio-data.ts          # Strongly-typed single source of truth for resume & placeholder data
```

---

## 4. Design Tokens & Senior Polish Guidelines

- **Color Palette:** Deep Zinc/Slate dark-first theme (`bg-zinc-950`, cards in `bg-zinc-900/50`, subtle `border-zinc-800/80` borders with `hover:border-zinc-700` transitions).
- **Animation Budget (Framer Motion):**
  - Use `layoutId` for active navigation pills and tab switches.
  - Keep initial hero load animations under `300ms` with subtle `y: 12 -> 0` spring physics.
  - Never block scroll readability with slow fade-ins.
- **Command Palette (`Cmd + K`):** Include quick actions for:
  - `Jump to Case Studies`
  - `Download Resume (PDF)`
  - `Copy Email Address (sarkarsubhajit9499@gmail.com)`
  - `Switch Theme (Dark / Light)`

---

## 5. Single Source of Truth Data (`src/data/portfolio-data.ts`)

Copy this directly into your base project so your UI components are immediately populated with your real resume data and structured **Case Study Placeholders**:

```typescript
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
}

export const PROFILE_DATA = {
  name: "Subhajit Sarkar",
  title: "Engineering Lead & Senior Frontend Engineer",
  location: "Cooch Behar, West Bengal, India (Remote-Ready)",
  email: "sarkarsubhajit9499@gmail.com",
  phone: "+91-8116878502",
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
    subtitle:
      "Migrating a core web platform and 3 Chrome extensions from Material-UI v4 to a custom Tailwind CSS component system.",
    role: "Engineering Lead (7 Engineers)",
    timeline: "Taghash • Architectural Initiative",
    tags: [
      "React.js",
      "Tailwind CSS",
      "Design Systems",
      "Chrome Extensions",
      "HLD/LLD",
    ],
    metrics: [
      "Unified 4 separate codebases under 1 token architecture",
      "Eliminated heavy runtime CSS-in-JS overhead from MUI v4",
      "Zero feature-delivery downtime during incremental migration",
    ],
    status: "placeholder",
    summary:
      "[PLACEHOLDER FOR PHASE 2] This case study will detail the strangler-fig migration pattern, design token architecture, and shared component API used across the web app and 3 browser extensions.",
    architectureHighlights: [
      "[Placeholder] HLD Diagram: Shared Tailwind preset & Radix primitive layer",
      "[Placeholder] Interactive Widget: Side-by-side bundle & render benchmark",
    ],
  },
  {
    slug: "genai-document-visualization-workspace",
    id: "CS-02",
    title: "GenAI Document Analysis & Dynamic Visualization Engine",
    subtitle:
      "Architecting resilient client-side state and streaming chart interfaces for enterprise AI workflows.",
    role: "Lead Frontend Architect",
    timeline: "Taghash AI • Core Product",
    tags: ["React.js", "TanStack Query", "Redux", "GenAI UI", "Dynamic Charts"],
    metrics: [
      "Automated document summarization & file generation workflows",
      "Dynamic JSON-to-Chart schema rendering engine",
      "Optimistic UI & cache invalidation via TanStack Query",
    ],
    status: "placeholder",
    summary:
      "[PLACEHOLDER FOR PHASE 2] This case study will cover how asynchronous AI streaming states, server-state caching (TanStack Query), and global UI state (Redux) were orchestrated to render live data dashboards.",
    architectureHighlights: [
      "[Placeholder] State Flow Diagram: TanStack Query + Redux synchronization",
      "[Placeholder] Interactive Sandbox: Simulated AI PDF-to-Chart streaming PoC",
    ],
  },
  {
    slug: "enterprise-hierarchical-state-engine",
    id: "CS-03",
    title: "High-Density Task Hierarchy & Permission-Based Bookmarking",
    subtitle:
      "Designing normalized state management for deeply nested subtasks, batch operations, and cross-platform sync.",
    role: "Senior Frontend & Mobile Lead",
    timeline: "Taghash • Core Enterprise Systems",
    tags: [
      "React.js",
      "TanStack Query",
      "Redux",
      "Flutter",
      "Normalized State",
    ],
    metrics: [
      "100+ active enterprise users across Web, iOS, and Android",
      "Complex hierarchical data (subtasks, attachments, dynamic assignments)",
      "Batch entity cloning, permission sharing, and filtered dataset persistence",
    ],
    status: "placeholder",
    summary:
      "[PLACEHOLDER FOR PHASE 2] This case study will explore the Low-Level Design (LLD) of normalized client state to prevent cascading re-renders in deeply nested enterprise tables and lists.",
    architectureHighlights: [
      "[Placeholder] LLD Diagram: Normalized entity store & optimistic batch mutations",
      "[Placeholder] Interactive Sandbox: High-density hierarchical task tree demo",
    ],
  },
];

export const EXPERIENCE_DATA = [
  {
    company: "Taghash",
    location: "Remote",
    role: "Engineering Lead / Senior Frontend & Mobile Engineer",
    period: "Aug 2021 – Present",
    highlights: [
      "Lead a cross-functional team of 7 frontend and mobile developers; author PRDs, define HLD/LLD specifications, and enforce code quality via rigorous code reviews.",
      "Spearheaded the architectural migration of the core web platform and 3 Chrome extensions from Material-UI (v4) to an in-house Tailwind CSS system.",
      "Architected the frontend for Taghash AI, delivering interactive workflows for document analysis, automatic file summarization, and dynamic data visualizations.",
      "Engineered client-side state architecture combining TanStack Query for server-state caching with Redux for global application state.",
      "Maintained and shipped production releases for the cross-platform Flutter mobile app and Chrome extensions across Chrome Web Store, Google Play, and iOS App Store.",
    ],
  },
  {
    company: "Independent Consulting / Freelance",
    location: "Remote",
    role: "Lead Software Consultant (Web & Mobile)",
    period: "Aug 2025 – Aug 2026",
    highlights: [
      "Directed an agile team of 5 engineers from initial discovery through production delivery for a full-scale e-commerce and CRM platform.",
      "Built high-converting checkout funnels, reporting dashboards, and integrated telephony workflows.",
      "Designed and deployed a companion cross-platform Flutter mobile application for real-time sales metrics and lead pipeline management.",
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
```

---

## 6. Placeholder Case Study Detail Page (`src/app/work/[slug]/page.tsx`)

Use this clean template for `/work/[slug]` right now so every link on your portfolio works smoothly and looks intentional while you build out the base website:

```tsx
import { notFound } from "next/navigation";
import { CASE_STUDIES_PLACEHOLDER } from "@/data/portfolio-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const study = CASE_STUDIES_PLACEHOLDER.find(
    (item) => item.slug === params.slug,
  );
  if (!study) return notFound();

  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-zinc-100">
      <div className="mb-4 flex items-center gap-3 font-mono text-xs text-zinc-400">
        <span>{study.id}</span>
        <span>•</span>
        <span>{study.timeline}</span>
        <Badge variant="outline" className="border-amber-500/40 text-amber-300">
          Architecture Case Study (Placeholder)
        </Badge>
      </div>

      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {study.title}
      </h1>
      <p className="mt-3 text-lg text-zinc-400">{study.subtitle}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {study.tags.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="bg-zinc-800 text-zinc-200"
          >
            {tag}
          </Badge>
        ))}
      </div>

      <Tabs defaultValue="overview" className="mt-10">
        <TabsList className="bg-zinc-900 border border-zinc-800">
          <TabsTrigger value="overview">1. Problem & Impact</TabsTrigger>
          <TabsTrigger value="architecture">
            2. HLD / LLD Architecture
          </TabsTrigger>
          <TabsTrigger value="demo">3. Interactive PoC Sandbox</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          <Card className="bg-zinc-900/60 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-lg">Executive Summary</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-300 space-y-4">
              <p>{study.summary}</p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-400">
                {study.metrics.map((metric) => (
                  <li key={metric}>{metric}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="architecture" className="mt-6">
          <Card className="bg-zinc-900/60 border-zinc-800 border-dashed p-12 text-center">
            <p className="font-mono text-sm text-zinc-400">
              [HLD / LLD System Diagram Placeholder — To be populated in Phase
              2]
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="demo" className="mt-6">
          <Card className="bg-zinc-900/60 border-zinc-800 border-dashed p-12 text-center">
            <p className="font-mono text-sm text-zinc-400">
              [Interactive React + TanStack Query PoC Widget Placeholder — Phase
              2]
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  );
}
```

---

## 7. Implementation Checklist (Phase 1: Base Project)

- [ ] **Step 1:** Scaffold Next.js App Router project + `shadcn/ui` + `framer-motion`.
- [ ] **Step 2:** Create `src/data/portfolio-data.ts` with the resume and placeholder data above.
- [ ] **Step 3:** Build the **Hero & Metrics Bar** (highlighting 5+ yrs, 7 devs led, Web/Mobile/Extensions).
- [ ] **Step 4:** Build the **Case Study Grid** cards linking to `/work/[slug]` with `shadcn/ui` Tabs placeholders.
- [ ] **Step 5:** Add the **Experience Timeline** & **Skills Matrix** sections.
- [ ] **Step 6:** Wire up the `Cmd + K` (`CommandMenu`) for instant navigation and resume download.
- [ ] **Step 7 (Phase 2):** Deep-dive into each case study's prose, Mermaid/Excalidraw diagrams, and interactive PoC widgets.
