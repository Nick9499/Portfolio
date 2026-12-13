"use client"

import React from "react"
import {
  TrendingDown,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Boxes,
  FileCode2,
  Layers,
  ShieldCheck,
  Clock,
  Laptop,
} from "lucide-react"
import { HairlineCaseStudyFigure } from "@/components/visuals/HairlineCaseStudyFigure"

interface StatMetric {
  label: string
  value: string
  detail: string
  icon: React.ComponentType<{ className?: string }>
}

interface ComparisonPoint {
  title: string
  description: string
}

interface CaseStudySpec {
  badge: string
  headline: string
  summary: React.ReactNode
  metricsSublabel: string
  metrics: StatMetric[]
  comparisonSublabel: string
  bottleneckTitle: string
  bottlenecks: ComparisonPoint[]
  solutionTitle: string
  solutions: ComparisonPoint[]
}

const CASE_STUDY_SPECS: Record<string, CaseStudySpec> = {
  "multi-app-design-system-migration": {
    badge: "Zero-Downtime Rollout",
    headline:
      "Modernizing a fragmented multi-app ecosystem from legacy Material-UI into a zero-runtime Tailwind design system to unblock React 19 and eliminate style collision.",
    summary: (
      <>
        Replaced <span className="text-ink font-medium">Material-UI v4&apos;s 45ms style injection</span> and{" "}
        <span className="text-ink font-medium">Quill RTE</span> across{" "}
        <span className="text-ink font-medium">4 production apps</span> with an in-house{" "}
        <span className="text-ink font-medium">Figma-to-Tailwind component architecture</span> (
        <code className="text-xs font-mono px-1 py-0.5 rounded bg-paper-2 border border-rule text-cool">
          @internal/ui
        </code>
        ), achieving <span className="text-ink font-medium">0ms CSS overhead</span>, a{" "}
        <span className="text-ink font-medium">-58.9% bundle reduction</span>, and a{" "}
        <span className="text-ink font-medium">zero-downtime React 19 rollout</span>.
      </>
    ),
    metricsSublabel: "Audited via react-scan",
    metrics: [
      { label: "Bundle Size", value: "-58.9%", detail: "310 KB ➔ 127 KB Gzip", icon: TrendingDown },
      { label: "CSS Overhead", value: "0ms", detail: "Eliminated 45ms JSS injection", icon: Zap },
      { label: "Typing Latency", value: "4.7x", detail: "<8ms keystroke response", icon: Clock },
      { label: "Rollout", value: "React 19", detail: "4 apps (1 web + 3 extensions)", icon: Layers },
    ],
    comparisonSublabel: "4-Sprint Strangler Migration",
    bottleneckTitle: "Legacy Bottlenecks (Material-UI v4 + Quill)",
    bottlenecks: [
      {
        title: "Dynamic Runtime Style Injection",
        description:
          "MUI v4 injected dynamic JSS style tags on every page mount, introducing a ~45ms layout recalculation penalty.",
      },
      {
        title: "Cross-Extension Specificity Collisions",
        description:
          "3 distinct Chrome extensions injected competing style sheets into host websites, causing unpredictable CSS overrides.",
      },
      {
        title: "Direct DOM Thrashing in RTE",
        description:
          "Legacy Quill mutated host DOM nodes directly rather than an AST, causing React reconciliation thrashing and input lag.",
      },
      {
        title: "React 17 Compiler Lock-in",
        description:
          "Incompatible JSS runtimes prevented upgrading to React 18/19 concurrent rendering and server actions.",
      },
    ],
    solutionTitle: "Engineered Architecture (@internal/ui)",
    solutions: [
      {
        title: "Pure Tailwind + TypeScript Components",
        description:
          "Directly converted Figma design components into pure, zero-runtime Tailwind CSS components with zero style injection.",
      },
      {
        title: "Primitives & Composites Separation",
        description:
          "Structured into atomic primitives (Buttons, Modals, Inputs) and reusable domain composites (Data Tables, Filter Bars).",
      },
      {
        title: "Headless TipTap with ProseMirror AST",
        description:
          "Replaced Quill with TipTap AST, enabling slash commands, task checklists, and 4.7x faster typing response (<8ms).",
      },
      {
        title: "Unblocked React 19 Ecosystem",
        description:
          "Scoped JSS preflight overrides allowed safe multi-sprint coexistence, enabling zero-downtime React 19 upgrade.",
      },
    ],
  },
  "genai-document-visualization-workspace": {
    badge: "Zero-Trust Architecture",
    headline:
      "Designing a Multi-Modal AI Analytics Agent that enables enterprise teams to query complex business data with zero math hallucinations and zero-trust dashboard execution.",
    summary: (
      <>
        Engineered a 3-tier routing pipeline combining{" "}
        <span className="text-zinc-950 dark:text-zinc-100 font-medium">chunked SSE streaming (&lt;180ms TTFT)</span>,{" "}
        <span className="text-zinc-950 dark:text-zinc-100 font-medium">semantic Cube.js queries</span> for verified math accuracy, and{" "}
        <span className="text-zinc-950 dark:text-zinc-100 font-medium">opaque-origin sandboxed iframes</span> with a{" "}
        <span className="text-zinc-950 dark:text-zinc-100 font-medium">postMessage IPC firewall</span> to eliminate XSS and prompt-injection risks.
      </>
    ),
    metricsSublabel: "Cube.js & Sandbox Telemetry",
    metrics: [
      { label: "Math Accuracy", value: "100%", detail: "Verified via Cube.js layer", icon: ShieldCheck },
      { label: "Stream TTFT", value: "<180ms", detail: "Chunked HTTP/SSE pipeline", icon: Zap },
      { label: "Security Boundary", value: "100%", detail: "Token & DOM insulated iframe", icon: Layers },
      { label: "IPC Firewall", value: "Dual-Tier", detail: "Host IPC + Backend Gateway drop", icon: ShieldCheck },
    ],
    comparisonSublabel: "Multi-Modal GenBI Pipeline",
    bottleneckTitle: "Enterprise GenAI Vulnerabilities & Bottlenecks",
    bottlenecks: [
      {
        title: "LLM Mathematical Hallucinations",
        description:
          "Directly asking LLMs to aggregate financial numbers yields inaccurate, fabricated metrics with zero mathematical auditability.",
      },
      {
        title: "XSS via AI-Generated HTML",
        description:
          "Rendering AI-generated dashboard HTML directly in the host DOM creates prompt-injection vectors that can expose auth tokens and cookies.",
      },
      {
        title: "Unauthenticated Direct Egress",
        description:
          "Allowing client-generated scripts to execute arbitrary fetch requests risks unauthorized data exfiltration and internal API abuse.",
      },
    ],
    solutionTitle: "Zero-Trust Architecture & Semantic Querying",
    solutions: [
      {
        title: "Semantic Cube.js JSON Layer",
        description:
          "LLMs emit validated schema measures and dimensions. Aggregations run directly on verified SQL data.",
      },
      {
        title: "Opaque-Origin Sandboxed iFrame",
        description:
          "AI code runs inside sandbox=\"allow-scripts\" with zero access to parent DOM, localStorage, or session cookies.",
      },
      {
        title: "Defense-in-Depth postMessage IPC",
        description:
          "Host validates iframe calls against strict endpoint allowlists, attaches bearer tokens, and drops unauthorized egress.",
      },
    ],
  },
  "enterprise-hierarchical-state-engine": {
    badge: "Normalized Store",
    headline:
      "Eliminating UI thread freezes in deeply nested 1,000+ task hierarchies to enable instantaneous bulk entity updates and real-time cross-platform sync.",
    summary: (
      <>
        Architected an <span className="text-zinc-950 dark:text-zinc-100 font-medium">entity-normalized client store (O(1) lookups)</span> with{" "}
        <span className="text-zinc-950 dark:text-zinc-100 font-medium">reversible optimistic transaction queues</span>, cutting tree re-render latency from{" "}
        <span className="text-zinc-950 dark:text-zinc-100 font-medium">420ms to &lt;12ms</span> and ensuring{" "}
        <span className="text-zinc-950 dark:text-zinc-100 font-medium">schema parity</span> across React web, iOS, and Android.
      </>
    ),
    metricsSublabel: "1,000+ Node Stress Test",
    metrics: [
      { label: "Render Time", value: "<12ms", detail: "Down from 420ms (1,000+ nodes)", icon: Zap },
      { label: "Lookup Complexity", value: "O(1)", detail: "Relational indexing by entity ID", icon: Layers },
      { label: "Cross-Platform", value: "100+", detail: "Seats across Web, iOS, Android", icon: Laptop },
      { label: "Desync Rate", value: "0", detail: "Reversible transaction queues", icon: ShieldCheck },
    ],
    comparisonSublabel: "Normalized State Architecture",
    bottleneckTitle: "Legacy Tree Bottlenecks",
    bottlenecks: [
      {
        title: "Naive Recursive Tree Mutation",
        description:
          "Updating a single subtask leaf node triggered recursive O(N) re-renders across ancestor branches, freezing the browser on 1,000+ node trees.",
      },
      {
        title: "Cross-Platform Schema Drift",
        description:
          "Divergent state contracts between React web and Dart Flutter apps caused frequent deserialization bugs and sync conflicts.",
      },
    ],
    solutionTitle: "Engineered Normalized Store",
    solutions: [
      {
        title: "Relational ID Normalization",
        description:
          "Entities stored in flat lookup tables indexed by ID with memoized selector graphs, cutting re-render latency from 420ms to <12ms.",
      },
      {
        title: "Reversible Transaction Queues",
        description:
          "Optimistic updates apply instantaneously with a client-side rollback journal guaranteeing zero data loss.",
      },
    ],
  },
  "chrome-extension-architecture": {
    badge: "MV3 Architecture",
    headline:
      "Hardening a cross-extension architecture against host page DOM/CSS pollution while maintaining high-speed automation across 3 production Chrome extensions.",
    summary: (
      <>
        Built an <span className="text-zinc-950 dark:text-zinc-100 font-medium">isolated sandboxed iframe runtime</span> with a{" "}
        <span className="text-zinc-950 dark:text-zinc-100 font-medium">typed postMessage IPC bridge (&lt;4ms latency)</span> and{" "}
        <span className="text-zinc-950 dark:text-zinc-100 font-medium">stateless session rehydration</span>, guaranteeing immune style boundaries and{" "}
        <span className="text-zinc-950 dark:text-zinc-100 font-medium">Manifest V3 compliance</span> across 3 Chrome extensions.
      </>
    ),
    metricsSublabel: "Security & Runtime Audits",
    metrics: [
      { label: "DOM Insulation", value: "100%", detail: "Zero CSS/prototype leakage", icon: ShieldCheck },
      { label: "Extensions", value: "3", detail: "Shared core framework", icon: Layers },
      { label: "Spec", value: "MV3", detail: "Full Manifest V3 compliance", icon: FileCode2 },
      { label: "IPC Latency", value: "<4ms", detail: "Typed postMessage bridge", icon: Zap },
    ],
    comparisonSublabel: "Hardened Extension Runtime",
    bottleneckTitle: "Extension Vulnerabilities",
    bottlenecks: [
      {
        title: "Host Page CSS & DOM Pollution",
        description:
          "Injecting UI directly into Gmail or LinkedIn caused global CSS resets to break layouts and risked script tampering.",
      },
      {
        title: "MV3 Worker Inactivity Shutdown",
        description:
          "Manifest V3 terminates idle service workers after 30 seconds, dropping active sessions and in-flight streams.",
      },
    ],
    solutionTitle: "Hardened Isolation Architecture",
    solutions: [
      {
        title: "Sandboxed iFrame Container",
        description:
          "All extension views render inside an isolated iframe, ensuring immune style boundaries and preventing prototype pollution.",
      },
      {
        title: "Stateless Session Rehydration",
        description:
          "State hydration backed by chrome.storage.session guarantees immediate wake-up without dropping in-flight operations.",
      },
    ],
  },
}

interface ProblemImpactProps {
  slug: string
  title: string
  role: string
  timeline: string
}

export function ProblemImpactSection({ slug, title }: ProblemImpactProps) {
  const spec = CASE_STUDY_SPECS[slug]

  if (!spec) {
    return (
      <div className="rounded-[10px] border border-rule bg-paper-2 p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-console-accent">
            Architectural Outcome
          </span>
          <span className="console-chip console-chip-cool console-measured">
            Production Architecture
          </span>
        </div>
        <p className="text-sm sm:text-base text-ink leading-relaxed font-medium">
          {title}
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-8 font-sans">
      {/* Problem Statement Card */}
      <div className="rounded-[10px] border border-rule bg-paper-2 p-4 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-console-accent">
            Problem Statement &amp; Scope
          </span>
          <span className="console-chip console-chip-cool console-measured shrink-0">
            {spec.badge}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-medium tracking-[-0.02em] text-ink leading-snug">
          {spec.headline}
        </h3>

        <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
          {spec.summary}
        </p>
      </div>

      {/* Metrics Grid */}
      <div>
        <div className="flex items-center justify-between mb-3 px-0.5">
          <span className="text-xs font-medium text-muted-ink">
            Verified Production Metrics
          </span>
          <span className="console-measured text-[11px] text-cool">{spec.metricsSublabel}</span>
        </div>

        <div className="console-panels grid-cols-2 lg:grid-cols-4">
          {spec.metrics.map((m) => {
            const Icon = m.icon
            return (
              <div
                key={m.label}
                className="console-panel-cell p-3.5 sm:p-5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-muted-ink mb-2">
                  <Icon className="w-4 h-4 text-cool shrink-0" />
                  <span className="text-[11px] text-muted-ink">{m.label}</span>
                </div>
                <div className="console-measured text-xl sm:text-3xl font-normal tracking-[-0.03em] text-ink">
                  {m.value}
                </div>
                <div className="text-xs text-ink-2 mt-1">
                  {m.detail}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Pointer-Reactive Isometric Overview (CS-01, CS-02, CS-04) */}
      <HairlineCaseStudyFigure slug={slug} />

      {/* Before vs After Comparison */}
      <div>
        <div className="flex items-center justify-between mb-3 px-0.5">
          <span className="text-xs font-medium text-muted-ink">
            Before vs After Architecture
          </span>
          <span className="console-measured text-[11px] text-cool">{spec.comparisonSublabel}</span>
        </div>

        <div className="console-panels grid-cols-1 md:grid-cols-2">
          {/* Bottlenecks */}
          <div className="console-panel-cell p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2 text-ink text-xs font-medium">
              <AlertTriangle className="w-4 h-4 text-console-accent shrink-0" />
              <span>{spec.bottleneckTitle}</span>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-ink-2">
              {spec.bottlenecks.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5">
                  <span className="console-measured text-console-accent shrink-0 mt-0.5">–</span>
                  <div>
                    <span className="text-ink font-medium block">
                      {item.title}
                    </span>
                    <p className="text-muted-ink text-xs mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution */}
          <div className="console-well p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2 text-cool text-xs font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{spec.solutionTitle}</span>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-ink-2">
              {spec.solutions.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cool shrink-0 mt-1" />
                  <div>
                    <span className="text-ink font-medium block">
                      {item.title}
                    </span>
                    <p className="text-muted-ink text-xs mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Extra Figma-to-Code visual breakdown for CS-01 */}
      {slug === "multi-app-design-system-migration" && (
        <div className="rounded-[10px] border border-rule bg-paper-2 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rule pb-3">
            <div className="flex items-center gap-2">
              <Boxes className="w-4 h-4 text-cool" />
              <h4 className="text-xs font-medium text-ink">
                Figma-to-Code: In-House Component Hierarchy
              </h4>
            </div>
            <span className="console-measured text-[11px] text-muted-ink">
              Shared across Web + 3 Chrome Extensions
            </span>
          </div>

          <div className="console-panels grid-cols-1 md:grid-cols-3">
            <div className="console-panel-cell p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-ink">
                <span>1. Figma Tokens &amp; Specs</span>
                <span className="console-measured text-[11px] text-muted-ink">Presets</span>
              </div>
              <p className="text-xs text-ink-2 leading-relaxed">
                Design system tokens (colors, spacing scale, typography, elevation) exported from Figma into Tailwind configuration presets.
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                <span className="console-chip console-measured">Colors</span>
                <span className="console-chip console-measured">Spacing</span>
                <span className="console-chip console-measured">Radii</span>
              </div>
            </div>

            <div className="console-well p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-ink">
                <span>2. Primitive Atoms</span>
                <span className="console-measured text-[11px] text-cool">0ms Runtime</span>
              </div>
              <p className="text-xs text-ink-2 leading-relaxed">
                Pure Tailwind CSS + TypeScript atomic components with zero external UI dependencies and zero specificity clashes.
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                <span className="console-chip console-chip-cool console-measured">Button</span>
                <span className="console-chip console-chip-cool console-measured">Input</span>
                <span className="console-chip console-chip-cool console-measured">Modal</span>
                <span className="console-chip console-chip-cool console-measured">Tooltip</span>
              </div>
            </div>

            <div className="console-panel-cell p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-ink">
                <span>3. Composite Widgets</span>
                <span className="console-measured text-[11px] text-muted-ink">Domain UI</span>
              </div>
              <p className="text-xs text-ink-2 leading-relaxed">
                Complex business components combining multiple primitives for reuse across web and Chrome extension views.
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                <span className="console-chip console-measured">Data Tables</span>
                <span className="console-chip console-measured">Filter Bars</span>
                <span className="console-chip console-measured">TipTap RTE</span>
              </div>
            </div>
          </div>

          <div className="pt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] console-measured text-muted-ink border-t border-rule">
            <span>Targets: Web Platform, Extension A (Gmail), Extension B (LinkedIn), Extension C (Portal)</span>
            <span className="text-cool font-medium">100% Shared UI Package</span>
          </div>
        </div>
      )}
    </div>
  )
}
