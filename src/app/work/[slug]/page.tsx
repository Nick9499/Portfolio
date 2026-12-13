import { Suspense } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { CASE_STUDIES_PLACEHOLDER } from "@/data/portfolio-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CaseStudyNav } from "@/components/case-studies/case-study-nav"
import { ProblemImpactSection } from "@/components/case-studies/problem-impact-section"
import { DesignSystemDemo } from "@/components/demos/DesignSystemDemo"
import { GenAiStreamDemo } from "@/components/demos/GenAiStreamDemo"
import { HierarchyStateDemo } from "@/components/demos/HierarchyStateDemo"
import { ArchitectureFlow } from "@/components/case-studies/architecture-flow"
import { FirewallSimulator } from "@/components/case-studies/firewall-simulator"
import { DesignSystemFlow } from "@/components/case-studies/design-system-flow"
import { TipTapPlayground } from "@/components/case-studies/tiptap-playground"
import { GenBIArchitectureFlow } from "@/components/case-studies/genbi-architecture-flow"
import { GenBISimulator } from "@/components/case-studies/genbi-simulator"
import { HairlineNormalizedStateFigure } from "@/components/visuals/HairlineNormalizedStateFigure"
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
    <div className="flex-1 flex flex-col min-h-0 space-y-6 animate-pulse">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5 space-y-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <div className="h-4 w-28 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <div className="h-4 w-20 bg-zinc-200 dark:bg-zinc-800 rounded" />
        </div>
        <div className="h-8 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded-lg" />
        <div className="h-4 w-full max-w-2xl bg-zinc-200 dark:bg-zinc-800 rounded" />
        <div className="flex gap-2 pt-1">
          <div className="h-6 w-20 bg-zinc-200 dark:bg-zinc-800 rounded-md" />
          <div className="h-6 w-24 bg-zinc-200 dark:bg-zinc-800 rounded-md" />
          <div className="h-6 w-16 bg-zinc-200 dark:bg-zinc-800 rounded-md" />
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-8 xl:gap-12 mt-6">
        <div className="hidden lg:block w-64 space-y-3 shrink-0">
          <div className="h-16 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
          <div className="h-16 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
          <div className="h-16 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
        <div className="flex-1 space-y-8 w-full">
          <div className="h-64 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
          <div className="h-96 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
      </div>
    </div>
  )
}

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink py-6 sm:py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="mx-auto max-w-6xl xl:max-w-7xl w-full flex-1 flex flex-col min-h-0">
        {/* Back Link */}
        <div className="mb-4 shrink-0">
          <Link
            href="/#case-studies"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-ink hover:text-console-accent transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Case Studies</span>
          </Link>
        </div>

        <Suspense fallback={<CaseStudySkeleton />}>
          <CaseStudyContent params={params} />
        </Suspense>
      </div>
    </div>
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
    <div className="flex-1 flex flex-col min-h-0">
      {/* Case Study Header */}
      <div className="border-b border-rule pb-5 space-y-3 shrink-0">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-ink">
          <span className="console-chip console-chip-cool console-measured">{study.id}</span>
          <span className="flex items-center gap-1.5 text-ink-2">
            <BriefcaseBusiness className="h-3.5 w-3.5 text-console-accent shrink-0" />
            <span>{study.role}</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5 text-muted-ink">
            <Clock className="h-3.5 w-3.5 text-cool shrink-0" />
            <span>{study.timeline}</span>
          </span>
          <span className="console-chip console-chip-amber ml-auto sm:ml-0 whitespace-nowrap shrink-0">
            Architecture Case Study
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink leading-tight">
          {study.title}
        </h1>

        <p className="text-xs sm:text-sm text-ink-2 max-w-3xl leading-relaxed">
          {study.subtitle}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {study.tags.map((tag) => (
            <span key={tag} className="console-chip console-measured">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Vertical Tabs Navigation & Unified Single-Page Sections */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-8 xl:gap-12 items-stretch lg:items-start mt-6">
        <CaseStudyNav />

        <div
          id="case-study-content-container"
          className="flex-1 min-w-0 w-full space-y-12 sm:space-y-16 pb-12 scroll-smooth"
        >
          {/* SECTION 1: Problem & Impact (Visual Architecture Breakdown) */}
          <section id="overview" className="scroll-mt-28 lg:scroll-mt-24 space-y-6">
            <ProblemImpactSection
              slug={study.slug}
              title={study.title}
              role={study.role}
              timeline={study.timeline}
            />
          </section>

          {/* SECTION 2: HLD / LLD Architecture */}
          <section id="architecture" className="scroll-mt-28 lg:scroll-mt-24 space-y-6">
            <Card className="bg-paper-2 border-rule shadow-none rounded-[10px]">
              <CardHeader className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
                  <div>
                    <CardTitle className="text-lg font-medium text-ink">System Design Specifications (HLD / LLD)</CardTitle>
                    <CardDescription className="text-xs text-muted-ink mt-1">
                      Structural topology, isolation boundaries, and runtime state flow
                    </CardDescription>
                  </div>
                  <span className="console-chip console-chip-cool console-measured w-fit shrink-0">
                    System Architecture
                  </span>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0 sm:p-6 sm:pt-0 space-y-5 sm:space-y-6">
                {/* Visual Architecture Diagram Box */}
                <div className="rounded-[10px] border border-rule console-well p-3.5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-ink">
                      <Workflow className="h-4 w-4 text-cool" />
                      <span>Architecture Topology Breakdown</span>
                    </div>
                    <span className="console-measured text-[11px] text-muted-ink">Production Blueprint</span>
                  </div>

                  {/* Architecture Diagram Representation */}
                  {slug === "multi-app-design-system-migration" && (
                    <div className="space-y-6">
                      <DesignSystemFlow />

                      {/* Multi-Sprint Coexistence Strategy Table */}
                      <div className="rounded-[10px] border border-rule bg-paper-2 p-3.5 sm:p-5 space-y-3 font-sans">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-rule">
                          <h4 className="text-xs font-medium text-ink">
                            Multi-Sprint Coexistence Strategy (Material-UI v4 to Tailwind)
                          </h4>
                          <span className="console-chip console-chip-cool console-measured">
                            Zero-Downtime Rollout
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[480px] text-left text-xs">
                            <thead>
                              <tr className="border-b border-rule text-xs font-medium text-muted-ink">
                                <th className="pb-2 pr-4 font-medium whitespace-nowrap">Sprint</th>
                                <th className="pb-2 pr-4 font-medium">Scope</th>
                                <th className="pb-2 font-medium">Isolation Strategy</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-rule console-measured text-[12px]">
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-ink whitespace-nowrap align-top">Sprint 1</td>
                                <td className="py-2.5 pr-4 text-ink-2 align-top">Design token contract + Base Primitives (Button, Input, Dialog, Checkbox)</td>
                                <td className="py-2.5 text-muted-ink align-top">Published to in-house private registry. Tailwind Preflight wrapped in scoped root class.</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-ink whitespace-nowrap align-top">Sprint 2</td>
                                <td className="py-2.5 pr-4 text-ink-2 align-top">Secondary pages (Settings, User Profiles, Auth views)</td>
                                <td className="py-2.5 text-muted-ink align-top">Coexisted with MUI JSS via StylesProvider injectFirst to prevent CSS collisions.</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-ink whitespace-nowrap align-top">Sprint 3</td>
                                <td className="py-2.5 pr-4 text-ink-2 align-top">High-density core screens (Data tables, Task views, Rich Text inputs)</td>
                                <td className="py-2.5 text-muted-ink align-top">Migrated tables and inputs to in-house components; replaced Quill with TipTap.</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-console-accent whitespace-nowrap align-top">Sprint 4</td>
                                <td className="py-2.5 pr-4 text-ink-2 align-top">Complete MUI eradication &amp; Engine Upgrade</td>
                                <td className="py-2.5 text-muted-ink align-top">Removed @material-ui/core and JSS dependencies. Upgraded project to React 19.</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Quantifiable Engineering Wins & Benchmarks */}
                      <div className="rounded-[10px] border border-rule bg-paper-2 p-3.5 sm:p-5 space-y-3 font-sans">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-rule">
                          <h4 className="text-xs font-medium text-ink">
                            Production Telemetry Benchmarks
                          </h4>
                          <span className="console-measured text-[11px] text-cool">
                            Verified via react-scan
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[520px] text-left text-xs">
                            <thead>
                              <tr className="border-b border-rule text-xs font-medium text-muted-ink">
                                <th className="pb-2 pr-4 font-medium">Metric</th>
                                <th className="pb-2 pr-4 font-medium">Before (MUI v4 + Quill)</th>
                                <th className="pb-2 pr-4 font-medium">After (Tailwind + TipTap + React 19)</th>
                                <th className="pb-2 font-medium whitespace-nowrap">Improvement</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-rule console-measured text-[12px]">
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-ink">Vendor JS Bundle (Gzip)</td>
                                <td className="py-2.5 pr-4 text-muted-ink">~310 KB</td>
                                <td className="py-2.5 pr-4 text-ink font-medium">~127 KB</td>
                                <td className="py-2.5 text-cool font-medium whitespace-nowrap">-58.9%</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-ink">Runtime CSS Injection</td>
                                <td className="py-2.5 pr-4 text-muted-ink">45ms / mount (JSS)</td>
                                <td className="py-2.5 pr-4 text-ink font-medium">0ms (Static Utilities)</td>
                                <td className="py-2.5 text-cool font-medium whitespace-nowrap">Eliminated</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-ink">Keystroke Latency (RTE)</td>
                                <td className="py-2.5 pr-4 text-muted-ink">38ms average</td>
                                <td className="py-2.5 pr-4 text-ink font-medium">&lt;8ms average</td>
                                <td className="py-2.5 text-cool font-medium whitespace-nowrap">4.7x faster</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-ink">Dashboard Re-renders</td>
                                <td className="py-2.5 pr-4 text-muted-ink">14 renders / toggle</td>
                                <td className="py-2.5 pr-4 text-ink font-medium">2 renders (isolated)</td>
                                <td className="py-2.5 text-cool font-medium whitespace-nowrap">-85.7%</td>
                              </tr>
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-ink">React Core Version</td>
                                <td className="py-2.5 pr-4 text-muted-ink">React 17 (MUI-pinned)</td>
                                <td className="py-2.5 pr-4 text-ink font-medium">React 19</td>
                                <td className="py-2.5 text-cool font-medium whitespace-nowrap">Upgraded</td>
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
                      <div className="rounded-[10px] border border-rule bg-paper-2 p-3.5 sm:p-5 space-y-4 font-sans">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-rule">
                          <h4 className="text-xs font-medium text-ink">
                            Three-Tier Multi-Modal Routing Pipeline
                          </h4>
                          <span className="console-measured text-[11px] text-cool">
                            Zero-Trust Execution
                          </span>
                        </div>

                        <div className="console-panels grid-cols-1 md:grid-cols-3 text-xs">
                          <div className="console-panel-cell p-3.5">
                            <div className="text-ink font-medium mb-1">Path A: Conversational Stream</div>
                            <div className="text-xs text-ink-2 leading-relaxed">Chunked HTTP/SSE token streaming for narrative insights and follow-up prompts (&lt;180ms TTFT).</div>
                          </div>
                          <div className="console-panel-cell p-3.5">
                            <div className="text-ink font-medium mb-1">Path B: Semantic Inline Charts</div>
                            <div className="text-xs text-ink-2 leading-relaxed">Emits structured Cube.js JSON query schema. Validated on frontend, aggregated by Cube.js.</div>
                          </div>
                          <div className="console-well p-3.5">
                            <div className="text-cool font-medium mb-1">Path C: Zero-Trust Sandbox</div>
                            <div className="text-xs text-ink-2 leading-relaxed">Dynamic HTML/JS dashboards run in opaque &lt;iframe sandbox=&quot;allow-scripts&quot;&gt; mediated by Host IPC proxy.</div>
                          </div>
                        </div>
                      </div>

                      {/* Key Architectural Decisions & Trade-offs Table */}
                      <div className="rounded-[10px] border border-rule bg-paper-2 p-3.5 sm:p-5 space-y-3 font-sans">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-rule">
                          <h4 className="text-xs font-medium text-ink">
                            Key Architectural Decisions &amp; Trade-offs
                          </h4>
                          <span className="console-measured text-[11px] text-muted-ink">
                            Engineering Rationale
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[540px] text-left text-xs">
                            <thead>
                              <tr className="border-b border-rule text-xs font-medium text-muted-ink">
                                <th className="pb-2 pr-4 font-medium">Architectural Decision</th>
                                <th className="pb-2 pr-4 font-medium">Why We Chose It</th>
                                <th className="pb-2 font-medium">Trade-off Managed</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-rule console-measured text-[12px]">
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-ink align-top">
                                  Cube.js Query Emission vs. LLM Raw Numbers
                                </td>
                                <td className="py-2.5 pr-4 text-ink-2 align-top">
                                  Ensures 100% mathematical accuracy and leverages semantic caching and role-based permissions on the data layer.
                                </td>
                                <td className="py-2.5 text-muted-ink align-top">
                                  Requires strict TypeScript/Zod schema validation on frontend before passing LLM-generated query JSON to chart renderer.
                                </td>
                              </tr>
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-ink align-top">
                                  sandbox=&quot;allow-scripts&quot; without allow-same-origin
                                </td>
                                <td className="py-2.5 pr-4 text-ink-2 align-top">
                                  Guarantees AI-generated dashboard HTML/JS cannot access parent localStorage, cookies, or React state even if prompt-injected.
                                </td>
                                <td className="py-2.5 text-muted-ink align-top">
                                  Prevents iframe from making direct authenticated fetch() calls, requiring a custom postMessage IPC bridge.
                                </td>
                              </tr>
                              <tr>
                                <td className="py-2.5 pr-4 font-medium text-cool align-top">
                                  Dual Allowlist (Host IPC + Backend Gateway)
                                </td>
                                <td className="py-2.5 pr-4 text-ink-2 align-top">
                                  Defense-in-depth ensures that even if a malformed message bypasses client checks, the backend drops unauthorized egress endpoints.
                                </td>
                                <td className="py-2.5 text-muted-ink align-top">
                                  Slightly higher latency (~5–10ms) for postMessage serialization, offset by TanStack Query caching on the host.
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Production Security Pattern: Host IPC Proxy Contract */}
                      <div className="rounded-[10px] border border-rule bg-paper-2 p-3.5 sm:p-5 space-y-3 font-sans">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-rule">
                          <h4 className="text-xs font-medium text-ink">
                            Host IPC Proxy Contract
                          </h4>
                          <span className="console-measured text-[11px] text-cool">
                            src/lib/genbi-ipc-bridge.ts
                          </span>
                        </div>
                        <p className="text-xs text-ink-2">
                          When rendering LLM-generated dashboard HTML inside an isolated <code className="console-measured text-cool">&lt;iframe&gt;</code>, direct network calls are blocked by opaque origin rules. The parent React application validates every incoming IPC message before proxying with credentials:
                        </p>
                        <div className="rounded-[8px] console-well border border-rule p-3.5 console-measured text-xs text-ink overflow-x-auto">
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
                    <div className="space-y-4 text-xs">
                      <HairlineNormalizedStateFigure />

                      <div className="console-panels grid-cols-1 md:grid-cols-3">
                        <div className="console-well p-3.5">
                          <div className="text-cool font-medium mb-1">1. Normalized byId Store</div>
                          <div className="text-xs text-ink-2">Flattened relational entity records accessed in O(1) time</div>
                        </div>
                        <div className="console-panel-cell p-3.5">
                          <div className="text-ink font-medium mb-1">2. Optimistic Mutation Queue</div>
                          <div className="text-xs text-ink-2">Reversible client transactions with automatic rollback on network drop</div>
                        </div>
                        <div className="console-panel-cell p-3.5">
                          <div className="text-ink font-medium mb-1">3. Cross-Platform Parity</div>
                          <div className="text-xs text-ink-2">Shared serialization schemas between React web &amp; Flutter mobile</div>
                        </div>
                      </div>

                      <div className="p-4 rounded-[8px] console-well border border-rule text-ink-2 text-xs leading-relaxed">
                        <strong className="text-ink">Relational State Architecture:</strong> Rather than passing nested subtree trees that trigger cascaded re-renders, each node component subscribes only to its unique ID in the Redux store. Tree re-render latency dropped from 420ms to &lt;12ms for 1,000+ items.
                      </div>
                    </div>
                  )}

                  {slug === "chrome-extension-architecture" && (
                    <ArchitectureFlow />
                  )}
                </div>

                {/* Highlights List */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-medium text-muted-ink">
                    Architectural Invariants &amp; Design Principles
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {study.architectureHighlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="rounded-[8px] border border-rule bg-paper-3 p-3 text-xs text-ink-2 flex items-start gap-2.5"
                      >
                        <Boxes className="h-4 w-4 text-cool shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* SECTION 3: Interactive PoC Sandbox */}
          <section id="demo" className="scroll-mt-28 lg:scroll-mt-24 space-y-6">
            <Card className="bg-paper-2 border-rule shadow-none rounded-[10px]">
              <CardHeader className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
                  <div>
                    <CardTitle className="text-lg font-medium text-ink">Interactive Case Study Sandbox</CardTitle>
                    <CardDescription className="text-xs text-muted-ink mt-1">
                      Live client-side proof-of-concept simulating production mechanics
                    </CardDescription>
                  </div>
                  <span className="console-chip console-chip-amber w-fit shrink-0">
                    Interactive PoC
                  </span>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0 sm:p-6 sm:pt-0">
                {slug === "multi-app-design-system-migration" && (
                  <div className="space-y-8">
                    <TipTapPlayground />
                    <div className="pt-4 border-t border-rule">
                      <div className="mb-3">
                        <span className="text-xs font-medium text-muted-ink">
                          Companion Simulator: Token &amp; Bundle Benchmark Engine
                        </span>
                      </div>
                      <DesignSystemDemo />
                    </div>
                  </div>
                )}
                {slug === "genai-document-visualization-workspace" && (
                  <div className="space-y-8">
                    <GenBISimulator />
                    <div className="pt-4 border-t border-rule">
                      <div className="mb-3">
                        <span className="text-xs font-medium text-muted-ink">
                          Companion Simulator: Token Stream &amp; Query Cache Engine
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
          </section>
        </div>
      </div>
    </div>
  )
}

