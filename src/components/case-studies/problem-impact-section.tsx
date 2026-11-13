"use client"

import React from "react"
import {
  TrendingDown,
  Zap,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Boxes,
  FileCode2,
  Puzzle,
  Laptop,
  Layers,
  ShieldCheck,
  Flame,
  Clock,
  Sparkles,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface StatMetric {
  value: string
  label: string
  detail: string
  highlight?: boolean
  trend?: "down" | "up" | "neutral"
}

interface BottleneckItem {
  title: string
  description: string
  metric?: string
}

interface SolutionItem {
  title: string
  description: string
  metric?: string
}

interface ProblemImpactProps {
  slug: string
  title: string
  role: string
  timeline: string
}

export function ProblemImpactSection({ slug, title, role, timeline }: ProblemImpactProps) {
  // Case Study 1: Multi-App Design System Migration
  if (slug === "multi-app-design-system-migration") {
    return (
      <div className="space-y-8 font-sans">
        {/* Problem Statement Card */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Core Mission &amp; Problem Statement</span>
            </span>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 text-[10px] font-mono">
              Zero-Downtime Rollout
            </Badge>
          </div>

          <h3 className="text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-snug font-sans">
            Modernizing a fragmented multi-app ecosystem from legacy Material-UI into a zero-runtime Tailwind design system to unblock React 19 and eliminate style collision.
          </h3>

          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
            Replaced <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Material-UI v4&apos;s 45ms style injection</strong> and <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Quill RTE</strong> across <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">4 production apps</strong> with an in-house <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Figma-to-Tailwind component architecture</strong> (<code className="text-xs font-mono px-1 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400">@internal/ui</code>), achieving <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">0ms CSS overhead</strong>, a <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">-58.9% bundle reduction</strong>, and a <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">zero-downtime React 19 rollout</strong>.
          </p>
        </div>

        {/* High-Impact Stat Grid */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
              Verified Production Metrics
            </span>
            <span className="text-[11px] font-mono text-zinc-400">Audited via react-scan</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <TrendingDown className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Bundle Size</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                -58.9%
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                310 KB ➔ <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">127 KB</span> Gzip
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">CSS Overhead</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                0ms
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Eliminated <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">45ms</span> JSS style injection
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Typing Latency</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                4.7x
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">&lt;8ms</span> keystroke response in RTE
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Rollout</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                React 19
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Unified <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">4 Apps</span> (1 Web + 3 Extensions)
              </div>
            </div>
          </div>
        </div>

        {/* Side-by-Side: Before vs After Architectural Comparison */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
              Architectural Transformation (Before vs After)
            </span>
            <span className="text-[11px] font-mono text-zinc-400">4-Sprint Strangler Migration</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* The Bottlenecks (Problem) */}
            <div className="rounded-xl border border-red-200 dark:border-red-950/60 bg-red-50/40 dark:bg-red-950/15 p-5 space-y-4">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-mono text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>Legacy Bottlenecks (Material-UI v4 + Quill)</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Dynamic Runtime Style Injection:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">MUI v4 injected dynamic JSS style tags on every page mount, introducing a ~45ms layout recalculation penalty.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Cross-Extension Specificity Collisions:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">3 distinct Chrome extensions injected competing style sheets into host websites, causing unpredictable CSS overrides.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Direct DOM Thrashing in RTE:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Legacy Quill mutated host DOM nodes directly rather than an AST, causing React reconciliation thrashing and input lag.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">React 17 Compiler Lock-in:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Incompatible JSS runtimes prevented upgrading to React 18/19 concurrent rendering and server actions.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* The Solution */}
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-950/60 bg-emerald-50/40 dark:bg-emerald-950/15 p-5 space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Engineered Architecture (@internal/ui)</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Pure Tailwind + TypeScript Components:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Directly converted Figma design components into pure, zero-runtime Tailwind CSS components with zero runtime style injection.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Primitives & Composites Separation:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Structured into atomic primitives (Buttons, Modals, Inputs) and reusable domain composites (Data Tables, Filter Bars).</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Headless TipTap with ProseMirror AST:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Replaced Quill with TipTap AST, enabling slash commands, task checklists, and 4.7x faster typing response (&lt;8ms).</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Unblocked React 19 Ecosystem:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Scoped JSS preflight overrides allowed safe multi-sprint coexistence, enabling zero-downtime React 19 upgrade.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Visual Figma-to-Code Component Architecture Breakdown */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/30 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <Boxes className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                Figma-to-Code: In-House Component Hierarchy
              </h4>
            </div>
            <span className="text-[10px] font-mono text-zinc-500">
              Shared across Web + 3 Chrome Extensions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
            {/* Stage 1: Figma Design Specs */}
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-semibold text-zinc-800 dark:text-zinc-200">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-zinc-400" />
                  <span>1. Figma Tokens &amp; Specs</span>
                </span>
                <span className="text-[10px] text-zinc-400 font-mono">Design System</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                Design system tokens (colors, spacing scale, typography, elevation) exported directly from Figma into Tailwind configuration presets.
              </p>
              <div className="flex flex-wrap gap-1 pt-1 font-mono text-[10px] text-zinc-600 dark:text-zinc-400">
                <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">Color Palette</span>
                <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">Spacing Scale</span>
                <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">Border Radii</span>
              </div>
            </div>

            {/* Stage 2: In-House Primitive Components */}
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-50/30 dark:bg-emerald-950/10 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>2. Primitive Atoms</span>
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold">0ms Runtime</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                Pure Tailwind CSS + TypeScript atomic components with zero external UI dependencies. High performance and zero specificity clash.
              </p>
              <div className="flex flex-wrap gap-1 pt-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15">Button</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15">Input / Select</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15">Modal / Dialog</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15">Badge</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15">Tooltip</span>
              </div>
            </div>

            {/* Stage 3: Non-Primitive Composite Components */}
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  <span>3. Non-Primitive Composites</span>
                </span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono font-bold">Domain Widgets</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                Complex, cross-cutting business components combining multiple primitives for high reusability across web and Chrome extension views.
              </p>
              <div className="flex flex-wrap gap-1 pt-1 font-mono text-[10px] text-zinc-700 dark:text-zinc-300">
                <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">Data Tables</span>
                <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">Filter Bars</span>
                <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">Multi-Step Modals</span>
                <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">TipTap RTE</span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 border-t border-zinc-200 dark:border-zinc-800">
            <span>Production Targets: Web Platform, Extension A (Gmail), Extension B (LinkedIn), Extension C (Portal)</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">100% Shared UI Package</span>
          </div>
        </div>
      </div>
    )
  }

  // Case Study 2: Multi-Modal GenBI
  if (slug === "genai-document-visualization-workspace") {
    return (
      <div className="space-y-8 font-sans">
        {/* Problem Statement Card */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Core Mission &amp; Problem Statement</span>
            </span>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 text-[10px] font-mono">
              Zero-Trust Architecture
            </Badge>
          </div>

          <h3 className="text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-snug font-sans">
            Designing a Multi-Modal AI Analytics Agent that enables enterprise teams to query complex business data with zero math hallucinations and zero-trust dashboard execution.
          </h3>

          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
            Engineered a 3-tier routing pipeline combining <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">chunked SSE streaming (&lt;180ms TTFT)</strong>, <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">semantic Cube.js queries</strong> for 100% verified math accuracy, and <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">opaque-origin sandboxed iframes</strong> with a <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">postMessage IPC firewall</strong> to eliminate XSS and prompt-injection risks.
          </p>
        </div>

        {/* High-Impact Stat Grid */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
              Verified Production Metrics
            </span>
            <span className="text-[11px] font-mono text-zinc-400">Cube.js &amp; Sandbox Telemetry</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Math Accuracy</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                100%
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Zero hallucinations via <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">Cube.js</span> semantic layer
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Stream TTFT</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                &lt;180ms
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Sub-200ms <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">TTFT</span> chunked HTTP/SSE pipeline
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Security Boundary</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                100%
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Token &amp; DOM insulated in <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">sandboxed iframe</span>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">IPC Firewall</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                Dual-Tier
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Host IPC allowlist + <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">Backend Gateway</span> drop
              </div>
            </div>
          </div>
        </div>

        {/* Side-by-Side: Before vs After Architectural Comparison */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
              Architectural Transformation (Before vs After)
            </span>
            <span className="text-[11px] font-mono text-zinc-400">Multi-Modal GenBI Pipeline</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* The Bottlenecks (Problem) */}
            <div className="rounded-xl border border-red-200 dark:border-red-950/60 bg-red-50/40 dark:bg-red-950/15 p-5 space-y-4">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-mono text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>Enterprise GenAI Vulnerabilities &amp; Bottlenecks</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">LLM Mathematical Hallucinations:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Directly asking LLMs to aggregate financial numbers yields inaccurate, fabricated metrics with zero mathematical auditability.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">XSS via AI-Generated HTML:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Rendering AI-generated dashboard HTML directly in the host DOM creates prompt-injection vectors that can steal auth tokens and cookies.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Unauthenticated Direct Egress:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Allowing client-generated scripts to execute arbitrary fetch requests risks unauthorized data exfiltration and internal API abuse.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* The Solution */}
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-950/60 bg-emerald-50/40 dark:bg-emerald-950/15 p-5 space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Zero-Trust Architecture &amp; Semantic Querying</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Semantic Cube.js JSON Layer:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">LLMs emit validated schema measures/dimensions. Aggregations run directly on verified SQL data with 100% mathematical guarantee.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Opaque-Origin Sandboxed iFrame:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">AI code runs in an isolated sandbox (<code className="font-mono text-xs">allow-scripts</code> only). Zero access to parent DOM, localStorage, or cookies.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Defense-in-Depth postMessage IPC:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Host validates iframe network calls against strict endpoint allowlists, attaches bearer tokens, and blocks unauthorized requests.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Case Study 3: Enterprise Hierarchical State Engine
  if (slug === "enterprise-hierarchical-state-engine") {
    return (
      <div className="space-y-8 font-sans">
        {/* Problem Statement Card */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Core Mission &amp; Problem Statement</span>
            </span>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 text-[10px] font-mono">
              Normalized Store
            </Badge>
          </div>

          <h3 className="text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-snug font-sans">
            Eliminating UI thread freezes in deeply nested 1,000+ task hierarchies to enable instantaneous bulk entity updates and real-time cross-platform sync.
          </h3>

          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
            Architected an <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">entity-normalized client store (O(1) lookups)</strong> with <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">reversible optimistic transaction queues</strong>, cutting tree re-render latency from <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">420ms to &lt;12ms</strong> and ensuring <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">100% schema parity</strong> across React web, iOS, and Android.
          </p>
        </div>

        {/* High-Impact Stat Grid */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
              Verified Production Metrics
            </span>
            <span className="text-[11px] font-mono text-zinc-400">1,000+ Node Stress Test</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Render Time</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                &lt;12ms
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Down from <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">420ms</span> on 1,000+ nodes
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Lookup Complexity</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                O(1)
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Relational <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">entity indexing</span> by ID
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <Laptop className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Cross-Platform</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                100+
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Enterprise seats on <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">Web, iOS, Android</span>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Desync Rate</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                0
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Reversible <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">transaction queues</span>
              </div>
            </div>
          </div>
        </div>

        {/* Side-by-Side: Before vs After Architectural Comparison */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
              Architectural Transformation (Before vs After)
            </span>
            <span className="text-[11px] font-mono text-zinc-400">Normalized State Architecture</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* The Bottlenecks */}
            <div className="rounded-xl border border-red-200 dark:border-red-950/60 bg-red-50/40 dark:bg-red-950/15 p-5 space-y-4">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-mono text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>Legacy Tree Bottlenecks</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Naive Recursive Tree Mutation:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Updating a single subtask leaf node triggered recursive O(N) re-renders across all ancestor branches, freezing the browser on 1,000+ node trees.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Cross-Platform Schema Drift:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Divergent state contracts between React web and Dart Flutter apps caused frequent deserialization bugs and intermittent sync conflicts.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* The Solution */}
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-950/60 bg-emerald-50/40 dark:bg-emerald-950/15 p-5 space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Engineered Normalized Store</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Relational ID Normalization:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Entities stored in flat lookup tables indexed by ID with memoized selector graphs, reducing re-render latency from 420ms to &lt;12ms.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Reversible Transaction Queues:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Optimistic updates apply instantly in the UI with a client-side transaction rollback journal guaranteeing zero data loss.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Case Study 4: Chrome Extension Architecture
  if (slug === "chrome-extension-architecture") {
    return (
      <div className="space-y-8 font-sans">
        {/* Problem Statement Card */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Core Mission &amp; Problem Statement</span>
            </span>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 text-[10px] font-mono">
              MV3 Architecture
            </Badge>
          </div>

          <h3 className="text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-snug font-sans">
            Hardening a cross-extension architecture against host page DOM/CSS pollution while maintaining high-speed automation across 3 production Chrome extensions.
          </h3>

          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
            Built an <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">isolated sandboxed iframe runtime</strong> with a <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">cryptographic postMessage IPC bridge (&lt;4ms latency)</strong> and <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">stateless session rehydration</strong>, guaranteeing <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">100% immune style boundaries</strong> and full <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Manifest V3 compliance</strong> across 3 Chrome extensions.
          </p>
        </div>

        {/* High-Impact Stat Grid */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
              Verified Production Metrics
            </span>
            <span className="text-[11px] font-mono text-zinc-400">Security &amp; Runtime Audits</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">DOM Insulation</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                100%
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Zero <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">CSS/prototype</span> leakage
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Extensions</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                3
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Shared <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">core framework</span> codebase
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <FileCode2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Spec</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                MV3
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Full <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">Manifest V3</span> compliance
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
                <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">IPC Latency</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                &lt;4ms
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                High-throughput <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">typed bridge</span>
              </div>
            </div>
          </div>
        </div>

        {/* Side-by-Side: Before vs After */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
              Architectural Transformation (Before vs After)
            </span>
            <span className="text-[11px] font-mono text-zinc-400">Hardened Extension Runtime</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* The Bottlenecks */}
            <div className="rounded-xl border border-red-200 dark:border-red-950/60 bg-red-50/40 dark:bg-red-950/15 p-5 space-y-4">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-mono text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>Extension Vulnerabilities</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Host Page CSS &amp; DOM Pollution:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Injecting HTML directly into Gmail or LinkedIn suffered from global CSS resets breaking extension layouts and risking malicious script tampering.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">MV3 Worker Inactivity Shutdown:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Manifest V3 kills service workers after 30 seconds of inactivity, corrupting active user sessions and long-lived SSE connections.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* The Solution */}
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-950/60 bg-emerald-50/40 dark:bg-emerald-950/15 p-5 space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Hardened Isolation Architecture</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Sandboxed iFrame Container:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">All extension views render inside an isolated iframe, providing 100% immune style boundaries and preventing prototype pollution.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <div>
                    <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Stateless Session Rehydration:</strong>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5">Structured state hydration backed by <code className="font-mono text-xs">chrome.storage.session</code> ensures immediate wake-up without dropping in-flight operations.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Generic fallback for other case studies
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Executive Brief • Architectural Outcome</span>
          </span>
          <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 text-[10px] font-mono">
            Production Architecture
          </Badge>
        </div>
        <p className="text-sm sm:text-base text-zinc-800 dark:text-zinc-200 leading-relaxed font-medium">
          {title}
        </p>
      </div>
    </div>
  )
}
