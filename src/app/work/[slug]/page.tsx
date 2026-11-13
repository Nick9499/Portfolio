import { Suspense } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { CASE_STUDIES_PLACEHOLDER } from "@/data/portfolio-data"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DesignSystemDemo } from "@/components/demos/DesignSystemDemo"
import { GenAiStreamDemo } from "@/components/demos/GenAiStreamDemo"
import { HierarchyStateDemo } from "@/components/demos/HierarchyStateDemo"
import { ArchitectureFlow } from "@/components/case-studies/architecture-flow"
import { FirewallSimulator } from "@/components/case-studies/firewall-simulator"
import { DesignSystemFlow } from "@/components/case-studies/design-system-flow"
import { TipTapPlayground } from "@/components/case-studies/tiptap-playground"
import { GenBIArchitectureFlow } from "@/components/case-studies/genbi-architecture-flow"
import { GenBISimulator } from "@/components/case-studies/genbi-simulator"
import {
  ChevronLeft,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  Workflow,
  Boxes,
} from "lucide-react"

export async function generateStaticParams() {
  return CASE_STUDIES_PLACEHOLDER.map((study) => ({
    slug: study.slug,
  }))
}

function CaseStudySkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6 sm:pb-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <div className="h-4 w-28 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <div className="h-4 w-20 bg-zinc-200 dark:bg-zinc-800 rounded" />
        </div>
        <div className="h-9 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded-lg" />
        <div className="h-5 w-full max-w-2xl bg-zinc-200 dark:bg-zinc-800 rounded" />
        <div className="flex gap-2 pt-1">
          <div className="h-6 w-20 bg-zinc-200 dark:bg-zinc-800 rounded-md" />
          <div className="h-6 w-24 bg-zinc-200 dark:bg-zinc-800 rounded-md" />
          <div className="h-6 w-16 bg-zinc-200 dark:bg-zinc-800 rounded-md" />
        </div>
      </div>
      <div className="h-10 w-full bg-zinc-200 dark:bg-zinc-800 rounded-lg" />
      <div className="h-64 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
    </div>
  )
}

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="mx-auto max-w-5xl">
        {/* Back Link */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/#case-studies"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Case Studies</span>
          </Link>
        </div>

        <Suspense fallback={<CaseStudySkeleton />}>
          <CaseStudyContent params={params} />
        </Suspense>
      </div>
    </main>
  )
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = CASE_STUDIES_PLACEHOLDER.find((item) => item.slug === slug)

  if (!study) {
    notFound()
  }

  return (
    <>
      {/* Case Study Header */}
        <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6 sm:pb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">{study.id}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-zinc-700 dark:text-zinc-300">
              <BriefcaseBusiness className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
              <span>{study.role}</span>
            </span>
            <span className="hidden xs:inline">•</span>
            <span className="hidden xs:flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
              <span>{study.timeline}</span>
            </span>
            <Badge variant="outline" className="border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 text-[11px] ml-auto xs:ml-0 whitespace-nowrap shrink-0">
              Architecture Case Study
            </Badge>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight">
            {study.title}
          </h1>

          <p className="text-sm sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
            {study.subtitle}
          </p>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
            {study.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-zinc-100 border border-zinc-200 text-zinc-800 transition-all duration-200 cursor-default select-none hover:bg-black hover:text-white hover:border-black dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-black dark:hover:text-white dark:hover:border-zinc-700 font-mono text-xs"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Case Study Content Tabs */}
        <Tabs defaultValue="overview" className="mt-6 sm:mt-8">
          <TabsList className="bg-zinc-100 border border-zinc-200 text-zinc-700 dark:bg-zinc-900/80 dark:border-zinc-800/80 dark:text-zinc-400 w-full overflow-x-auto justify-start h-auto p-1 gap-1">
            <TabsTrigger value="overview" className="shrink-0 text-xs sm:text-sm py-2 px-3">1. Problem & Impact</TabsTrigger>
            <TabsTrigger value="architecture" className="shrink-0 text-xs sm:text-sm py-2 px-3">2. HLD / LLD Architecture</TabsTrigger>
            <TabsTrigger value="demo" className="shrink-0 text-xs sm:text-sm py-2 px-3">3. Interactive PoC Sandbox</TabsTrigger>
          </TabsList>

          {/* TAB 1: Problem & Impact */}
          <TabsContent value="overview" className="mt-6 space-y-6">
            <Card className="bg-white border-zinc-200 shadow-sm dark:bg-zinc-900/40 dark:border-zinc-800/80 dark:shadow-none">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Executive Summary</CardTitle>
                  <span className="text-xs font-mono text-zinc-500">Architecture Spec</span>
                </div>
              </CardHeader>
              <CardContent className="text-zinc-700 dark:text-zinc-300 space-y-5 leading-relaxed text-sm">
                <p>{study.summary}</p>

                {study.challenge && (
                  <div className="rounded-lg border border-red-200 bg-red-50/70 p-4 space-y-1.5 dark:border-red-950/60 dark:bg-red-950/20">
                    <span className="text-xs font-mono uppercase font-bold text-red-600 dark:text-red-400 flex items-center gap-1.5">
                      <span>Engineering Challenge</span>
                    </span>
                    <p className="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm">{study.challenge}</p>
                  </div>
                )}

                {study.solution && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 space-y-1.5 dark:border-emerald-950/60 dark:bg-emerald-950/20">
                    <span className="text-xs font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                      <span>Architectural Solution</span>
                    </span>
                    <p className="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm">{study.solution}</p>
                  </div>
                )}

                <div className="pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold mb-3">
                    Key Performance Metrics & Delivery Impact
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    {study.metrics.map((metric, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 rounded-lg border border-zinc-200 bg-zinc-50/80 p-3 dark:border-zinc-800/60 dark:bg-zinc-900/30">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-zinc-700 dark:text-zinc-300 text-xs">{metric}</span>
                      </li>
                    ))}
                    {study.impact?.map((imp, idx) => (
                      <li key={`imp-${idx}`} className="flex items-start gap-2.5 rounded-lg border border-zinc-200 bg-zinc-50/80 p-3 dark:border-zinc-800/60 dark:bg-zinc-900/30">
                        <CheckCircle2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-zinc-700 dark:text-zinc-300 text-xs">{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: HLD / LLD Architecture */}
          <TabsContent value="architecture" className="mt-6 space-y-6">
            <Card className="bg-white border-zinc-200 shadow-sm dark:bg-zinc-900/40 dark:border-zinc-800/80 dark:shadow-none">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">System Design Specifications (HLD / LLD)</CardTitle>
                    <CardDescription className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      Structural topology, isolation boundaries, and runtime state flow
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="border-cyan-500/40 text-cyan-600 dark:text-cyan-300 font-mono text-[10px]">
                    System Architecture
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Visual Architecture Diagram Box */}
                <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 space-y-4 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-800 dark:text-zinc-300 font-semibold">
                      <Workflow className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Architecture Topology Breakdown</span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500">Production Blueprint</span>
                  </div>

                  {/* Architecture Diagram Representation */}
                  {slug === "multi-app-design-system-migration" && (
                    <div className="space-y-6">
                      <DesignSystemFlow />

                      {/* Multi-Sprint Coexistence Strategy Table */}
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 shadow-xs space-y-3 font-sans">
                        <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                            Multi-Sprint Coexistence Strategy (Material-UI v4 to Tailwind)
                          </h4>
                          <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                            Zero-Downtime Rollout
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-mono text-zinc-500 uppercase">
                                <th className="pb-2 font-semibold">Sprint</th>
                                <th className="pb-2 font-semibold">Scope</th>
                                <th className="pb-2 font-semibold">Isolation Strategy</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60 font-mono text-[11px]">
                              <tr>
                                <td className="py-2.5 font-bold text-sky-600 dark:text-sky-400">Sprint 1</td>
                                <td className="py-2.5 text-zinc-700 dark:text-zinc-300">Design token contract + Base Primitives (Button, Input, Dialog, Checkbox)</td>
                                <td className="py-2.5 text-zinc-500">Published to in-house private registry. Tailwind Preflight wrapped in scoped root class.</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 font-bold text-amber-600 dark:text-amber-400">Sprint 2</td>
                                <td className="py-2.5 text-zinc-700 dark:text-zinc-300">Secondary pages (Settings, User Profiles, Auth views)</td>
                                <td className="py-2.5 text-zinc-500">Coexisted with MUI JSS via StylesProvider injectFirst to prevent CSS collisions.</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">Sprint 3</td>
                                <td className="py-2.5 text-zinc-700 dark:text-zinc-300">High-density core screens (Data tables, Task views, Rich Text inputs)</td>
                                <td className="py-2.5 text-zinc-500">Migrated tables and inputs to in-house components; replaced Quill with TipTap.</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 font-bold text-emerald-600 dark:text-emerald-400">Sprint 4</td>
                                <td className="py-2.5 text-zinc-700 dark:text-zinc-300">Complete MUI eradication & Engine Upgrade</td>
                                <td className="py-2.5 text-zinc-500">Removed @material-ui/core and JSS dependencies. Upgraded project to React 19.</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Quantifiable Engineering Wins & Benchmarks */}
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 shadow-xs space-y-3 font-sans">
                        <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                            Quantifiable Engineering Wins & Benchmarks
                          </h4>
                          <span className="text-[10px] font-mono text-zinc-500">
                            Verified Production Telemetry
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-mono text-zinc-500 uppercase">
                                <th className="pb-2 font-semibold">Metric</th>
                                <th className="pb-2 font-semibold">Before (MUI v4 + Quill)</th>
                                <th className="pb-2 font-semibold">After (Tailwind + TipTap + React 19)</th>
                                <th className="pb-2 font-semibold">Improvement</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60 font-mono text-[11px]">
                              <tr>
                                <td className="py-2.5 font-bold text-zinc-800 dark:text-zinc-200">Vendor JS Bundle (Gzip)</td>
                                <td className="py-2.5 text-red-500">~310 KB</td>
                                <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">~127 KB</td>
                                <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">-58.9% Reduction</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 font-bold text-zinc-800 dark:text-zinc-200">Runtime CSS Injection</td>
                                <td className="py-2.5 text-red-500">45ms / page mount (JSS)</td>
                                <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">0ms (Static Utilities)</td>
                                <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">100% Eliminated</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 font-bold text-zinc-800 dark:text-zinc-200">Keystroke Latency (RTE)</td>
                                <td className="py-2.5 text-red-500">38ms average</td>
                                <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">&lt;8ms average</td>
                                <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">4.7x Faster Input</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 font-bold text-zinc-800 dark:text-zinc-200">Dashboard Re-renders</td>
                                <td className="py-2.5 text-red-500">14 renders on task toggle</td>
                                <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">2 renders (isolated subtree)</td>
                                <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">-85.7% Redundancy</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 font-bold text-zinc-800 dark:text-zinc-200">React Core Version</td>
                                <td className="py-2.5 text-amber-500">React 17 (Pinned by MUI)</td>
                                <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">React 19</td>
                                <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">Modernized Runtime</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}

                  {slug === "genai-document-visualization-workspace" && (
                    <div className="space-y-6">
                      <GenBIArchitectureFlow />

                      {/* 3-Tier Execution Architecture */}
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 shadow-xs space-y-4 font-sans">
                        <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                            Three-Tier Multi-Modal Routing Pipeline
                          </h4>
                          <span className="text-[10px] font-mono text-zinc-500">
                            Zero-Trust Execution Strategy
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
                          <div className="p-3.5 rounded-lg border border-sky-500/30 bg-sky-500/10 text-zinc-800 dark:text-zinc-300">
                            <div className="text-sky-600 dark:text-sky-400 font-bold mb-1">Path A: Conversational Stream</div>
                            <div className="text-[11px] leading-relaxed">Chunked HTTP/SSE token streaming for instant narrative insights and follow-up prompts (&lt;180ms TTFT).</div>
                          </div>
                          <div className="p-3.5 rounded-lg border border-violet-500/30 bg-violet-500/10 text-zinc-800 dark:text-zinc-300">
                            <div className="text-violet-600 dark:text-violet-400 font-bold mb-1">Path B: Semantic Inline Charts</div>
                            <div className="text-[11px] leading-relaxed">Emits structured Cube.js JSON query schema. Validated on frontend, aggregated by Cube.js (Zero math hallucination).</div>
                          </div>
                          <div className="p-3.5 rounded-lg border border-amber-500/30 bg-amber-500/10 text-zinc-800 dark:text-zinc-300">
                            <div className="text-amber-600 dark:text-amber-400 font-bold mb-1">Path C: Zero-Trust Sandbox</div>
                            <div className="text-[11px] leading-relaxed">Dynamic HTML/JS dashboards run in opaque &lt;iframe sandbox=&quot;allow-scripts&quot;&gt; mediated by Host IPC proxy.</div>
                          </div>
                        </div>
                      </div>

                      {/* Key Architectural Decisions & Trade-offs Table */}
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 shadow-xs space-y-3 font-sans">
                        <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                            Key Architectural Decisions & Trade-offs
                          </h4>
                          <span className="text-[10px] font-mono text-zinc-500">
                            Engineering Rationale
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-mono text-zinc-500 uppercase">
                                <th className="pb-2 font-semibold">Architectural Decision</th>
                                <th className="pb-2 font-semibold">Why We Chose It</th>
                                <th className="pb-2 font-semibold">Trade-off Managed</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60 font-mono text-[11px]">
                              <tr>
                                <td className="py-2.5 font-bold text-violet-600 dark:text-violet-400">
                                  Cube.js Query Emission vs. LLM Raw Numbers
                                </td>
                                <td className="py-2.5 text-zinc-700 dark:text-zinc-300">
                                  Ensures 100% mathematical accuracy and leverages semantic caching and role-based permissions on the data layer.
                                </td>
                                <td className="py-2.5 text-zinc-500">
                                  Requires strict TypeScript/Zod schema validation on frontend before passing LLM-generated query JSON to chart renderer.
                                </td>
                              </tr>
                              <tr>
                                <td className="py-2.5 font-bold text-amber-600 dark:text-amber-400">
                                  sandbox=&quot;allow-scripts&quot; without allow-same-origin
                                </td>
                                <td className="py-2.5 text-zinc-700 dark:text-zinc-300">
                                  Guarantees AI-generated dashboard HTML/JS cannot access parent localStorage, cookies, or React state even if prompt-injected.
                                </td>
                                <td className="py-2.5 text-zinc-500">
                                  Prevents iframe from making direct authenticated fetch() calls, requiring a custom postMessage IPC bridge.
                                </td>
                              </tr>
                              <tr>
                                <td className="py-2.5 font-bold text-emerald-600 dark:text-emerald-400">
                                  Dual Allowlist (Host IPC + Backend Gateway)
                                </td>
                                <td className="py-2.5 text-zinc-700 dark:text-zinc-300">
                                  Defense-in-depth ensures that even if a malformed message bypasses client checks, the backend drops unauthorized egress endpoints.
                                </td>
                                <td className="py-2.5 text-zinc-500">
                                  Slightly higher latency (~5–10ms) for postMessage serialization, offset by TanStack Query caching on the host.
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Production Security Pattern: Host IPC Proxy Contract */}
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 shadow-xs space-y-3 font-sans">
                        <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                            Production Security Pattern: Host IPC Proxy Contract
                          </h4>
                          <span className="text-[10px] font-mono text-zinc-500">
                            src/lib/genbi-ipc-bridge.ts
                          </span>
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400">
                          When rendering LLM-generated dashboard HTML inside an isolated <code className="text-amber-600 dark:text-amber-400 font-mono">&lt;iframe&gt;</code>, direct network calls are blocked by opaque origin rules. The parent React application validates every incoming IPC message before proxying with credentials:
                        </p>
                        <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-3.5 font-mono text-[11px] text-zinc-800 dark:text-zinc-300 overflow-x-auto">
                          <pre className="leading-relaxed">
{`// 1. Verify message strictly originates from mounted sandbox iframe window
if (!iframeRef.current || event.source !== iframeRef.current.contentWindow) return;

// 2. Host-side pre-flight allowlist check
const isPermitted = FRONTEND_ALLOWED_PREFIXES.some((p) => data.endpoint.startsWith(p));
if (!isPermitted) {
  iframeRef.current.contentWindow?.postMessage({
    requestId: data.requestId,
    ok: false,
    status: 403,
    error: \`Blocked by Host IPC Guard: Endpoint "\${data.endpoint}" is not allowlisted.\`,
  }, "*");
  return;
}

// 3. Attach Bearer token & proxy to Backend Gateway (Secondary Allowlist Enforced)
const res = await fetch(data.endpoint, {
  method: data.method,
  headers: { "Content-Type": "application/json", Authorization: \`Bearer \${getAuthToken()}\` },
  body: data.queryPayload ? JSON.stringify(data.queryPayload) : undefined,
});`}
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}

                  {slug === "enterprise-hierarchical-state-engine" && (
                    <div className="space-y-4 font-mono text-xs">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-zinc-800 dark:text-zinc-300">
                          <div className="text-emerald-600 dark:text-emerald-400 font-bold mb-1">1. Normalized byId Store</div>
                          <div>Flattened relational entity records accessed in O(1) time</div>
                        </div>
                        <div className="p-3.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-zinc-800 dark:text-zinc-300">
                          <div className="text-cyan-600 dark:text-cyan-400 font-bold mb-1">2. Optimistic Mutation Queue</div>
                          <div>Reversible client transactions with automatic rollback on network drop</div>
                        </div>
                        <div className="p-3.5 rounded-lg border border-amber-500/30 bg-amber-500/10 text-zinc-800 dark:text-zinc-300">
                          <div className="text-amber-600 dark:text-amber-400 font-bold mb-1">3. Cross-Platform Parity</div>
                          <div>Shared serialization schemas between React web & Flutter mobile</div>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs leading-relaxed font-sans">
                        <strong>Relational State Architecture:</strong> Rather than passing nested subtree trees that trigger cascaded re-renders, each node component subscribes only to its unique ID in the Redux store. Tree re-render latency dropped from 420ms to &lt;12ms for 1,000+ items.
                      </div>
                    </div>
                  )}

                  {slug === "chrome-extension-architecture" && (
                    <ArchitectureFlow />
                  )}
                </div>

                {/* Highlights List */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                    Architectural Invariants & Design Principles
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {study.architectureHighlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="rounded-lg border border-zinc-200 bg-zinc-50/80 p-3 text-xs text-zinc-700 dark:border-zinc-800/60 dark:bg-zinc-900/30 dark:text-zinc-300 flex items-start gap-2.5"
                      >
                        <Boxes className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: Interactive PoC Sandbox */}
          <TabsContent value="demo" className="mt-6 space-y-6">
            <Card className="bg-white border-zinc-200 shadow-sm dark:bg-zinc-900/40 dark:border-zinc-800/80 dark:shadow-none">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Interactive Case Study Sandbox</CardTitle>
                    <CardDescription className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      Live client-side proof-of-concept simulating real production mechanics
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-700 dark:text-emerald-300 font-mono text-[10px]">
                    Interactive PoC
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {slug === "multi-app-design-system-migration" && (
                  <div className="space-y-8">
                    <TipTapPlayground />
                    <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                      <div className="mb-3">
                        <span className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider">
                          Companion Simulator: Token & Bundle Benchmark Engine
                        </span>
                      </div>
                      <DesignSystemDemo />
                    </div>
                  </div>
                )}
                {slug === "genai-document-visualization-workspace" && (
                  <div className="space-y-8">
                    <GenBISimulator />
                    <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                      <div className="mb-3">
                        <span className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider">
                          Companion Simulator: Token Stream & Query Cache Engine
                        </span>
                      </div>
                      <GenAiStreamDemo />
                    </div>
                  </div>
                )}
                {slug === "enterprise-hierarchical-state-engine" && <HierarchyStateDemo />}
                {slug === "chrome-extension-architecture" && <FirewallSimulator />}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
    </>
  )
}
