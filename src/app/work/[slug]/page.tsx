import { notFound } from "next/navigation"
import Link from "next/link"
import { CASE_STUDIES_PLACEHOLDER } from "@/data/portfolio-data"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DesignSystemDemo } from "@/components/demos/DesignSystemDemo"
import { GenAiStreamDemo } from "@/components/demos/GenAiStreamDemo"
import { HierarchyStateDemo } from "@/components/demos/HierarchyStateDemo"
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
  Cpu,
  Boxes,
} from "lucide-react"

export async function generateStaticParams() {
  return CASE_STUDIES_PLACEHOLDER.map((study) => ({
    slug: study.slug,
  }))
}

export default async function CaseStudyPage({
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
    <main className="min-h-screen bg-zinc-950 text-zinc-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/#case-studies"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Case Studies</span>
          </Link>
        </div>

        {/* Case Study Header */}
        <div className="border-b border-zinc-800 pb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
            <span className="font-semibold text-emerald-400">{study.id}</span>
            <span>•</span>
            <span className="flex items-center gap-1.5 text-zinc-300">
              <Briefcase className="h-3.5 w-3.5 text-zinc-500" />
              {study.role}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5 text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              {study.timeline}
            </span>
            <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 bg-emerald-500/10 text-[11px]">
              Architecture Case Study
            </Badge>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-zinc-100 leading-tight">
            {study.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-3xl leading-relaxed">
            {study.subtitle}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {study.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Case Study Content Tabs */}
        <Tabs defaultValue="overview" className="mt-8">
          <TabsList className="bg-zinc-900/80 border border-zinc-800/80 w-full sm:w-auto">
            <TabsTrigger value="overview">1. Problem & Impact</TabsTrigger>
            <TabsTrigger value="architecture">2. HLD / LLD Architecture</TabsTrigger>
            <TabsTrigger value="demo">3. Interactive PoC Sandbox</TabsTrigger>
          </TabsList>

          {/* TAB 1: Problem & Impact */}
          <TabsContent value="overview" className="mt-6 space-y-6">
            <Card className="bg-zinc-900/40 border-zinc-800/80">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Executive Summary</CardTitle>
                  <span className="text-xs font-mono text-zinc-500">Architecture Spec</span>
                </div>
              </CardHeader>
              <CardContent className="text-zinc-300 space-y-5 leading-relaxed text-sm">
                <p>{study.summary}</p>

                {study.challenge && (
                  <div className="rounded-lg border border-red-950/60 bg-red-950/20 p-4 space-y-1.5">
                    <span className="text-xs font-mono uppercase font-bold text-red-400 flex items-center gap-1.5">
                      <span>Engineering Challenge</span>
                    </span>
                    <p className="text-zinc-300 text-xs sm:text-sm">{study.challenge}</p>
                  </div>
                )}

                {study.solution && (
                  <div className="rounded-lg border border-emerald-950/60 bg-emerald-950/20 p-4 space-y-1.5">
                    <span className="text-xs font-mono uppercase font-bold text-emerald-400 flex items-center gap-1.5">
                      <span>Architectural Solution</span>
                    </span>
                    <p className="text-zinc-300 text-xs sm:text-sm">{study.solution}</p>
                  </div>
                )}

                <div className="pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3 font-semibold">
                    Key Performance Metrics & Delivery Impact
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    {study.metrics.map((metric, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 rounded-lg border border-zinc-800/60 bg-zinc-900/30 p-3">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-zinc-300 text-xs">{metric}</span>
                      </li>
                    ))}
                    {study.impact?.map((imp, idx) => (
                      <li key={`imp-${idx}`} className="flex items-start gap-2.5 rounded-lg border border-zinc-800/60 bg-zinc-900/30 p-3">
                        <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-zinc-300 text-xs">{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 2: HLD / LLD Architecture */}
          <TabsContent value="architecture" className="mt-6 space-y-6">
            <Card className="bg-zinc-900/40 border-zinc-800/80">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">System Design Specifications (HLD / LLD)</CardTitle>
                    <CardDescription className="text-xs text-zinc-400 mt-1">
                      Structural topology, isolation boundaries, and runtime state flow
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 font-mono text-[10px]">
                    System Architecture
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Visual Architecture Diagram Box */}
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-300 font-semibold">
                      <Workflow className="h-4 w-4 text-emerald-400" />
                      <span>Architecture Topology Breakdown</span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500">Production Blueprint</span>
                  </div>

                  {/* Architecture Diagram Representation */}
                  {slug === "multi-app-design-system-migration" && (
                    <div className="space-y-4 font-mono text-xs">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3.5 rounded-lg border border-amber-500/30 bg-amber-500/5 text-zinc-300">
                          <div className="text-amber-400 font-bold mb-1">1. Token Core</div>
                          <div>Shared CSS Custom Properties + Tailwind preset monorepo module</div>
                        </div>
                        <div className="p-3.5 rounded-lg border border-cyan-500/30 bg-cyan-500/5 text-zinc-300">
                          <div className="text-cyan-400 font-bold mb-1">2. Headless Primitives</div>
                          <div>Radix UI unstyled primitives + twMerge utility variant layer</div>
                        </div>
                        <div className="p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/5 text-zinc-300">
                          <div className="text-emerald-400 font-bold mb-1">3. Shadow DOM Bridge</div>
                          <div>Isolated CSS injection inside 3 Chrome extension content scripts</div>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-zinc-900/80 border border-zinc-800/80 text-zinc-400 text-xs leading-relaxed font-sans">
                        <strong>Strangler Fig Pattern:</strong> Material-UI v4 components were wrapped in Tailwind-themed adapter facades. During the 2-quarter migration, feature teams consumed the new Tailwind API while legacy screens migrated page-by-page with 0% bundle overlap.
                      </div>
                    </div>
                  )}

                  {slug === "genai-document-visualization-workspace" && (
                    <div className="space-y-4 font-mono text-xs">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3.5 rounded-lg border border-cyan-500/30 bg-cyan-500/5 text-zinc-300">
                          <div className="text-cyan-400 font-bold mb-1">1. SSE Stream Decoder</div>
                          <div>Buffer chunking via requestAnimationFrame batching loop</div>
                        </div>
                        <div className="p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/5 text-zinc-300">
                          <div className="text-emerald-400 font-bold mb-1">2. TanStack Query Cache</div>
                          <div>Optimistic query invalidation & indexed schema deduplication</div>
                        </div>
                        <div className="p-3.5 rounded-lg border border-purple-500/30 bg-purple-500/5 text-zinc-300">
                          <div className="text-purple-400 font-bold mb-1">3. Dynamic Chart AST</div>
                          <div>Real-time JSON schema parser rendering dynamic SVG visualizations</div>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-zinc-900/80 border border-zinc-800/80 text-zinc-400 text-xs leading-relaxed font-sans">
                        <strong>Decoupled Pipeline:</strong> The stream ingestion runs on an isolated micro-event loop. Text tokens update without triggering layout reflows on the charting canvas, ensuring constant 60 FPS rendering on high-density document workflows.
                      </div>
                    </div>
                  )}

                  {slug === "enterprise-hierarchical-state-engine" && (
                    <div className="space-y-4 font-mono text-xs">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/5 text-zinc-300">
                          <div className="text-emerald-400 font-bold mb-1">1. Normalized byId Store</div>
                          <div>Flattened relational entity records accessed in O(1) time</div>
                        </div>
                        <div className="p-3.5 rounded-lg border border-cyan-500/30 bg-cyan-500/5 text-zinc-300">
                          <div className="text-cyan-400 font-bold mb-1">2. Optimistic Mutation Queue</div>
                          <div>Reversible client transactions with automatic rollback on network drop</div>
                        </div>
                        <div className="p-3.5 rounded-lg border border-amber-500/30 bg-amber-500/5 text-zinc-300">
                          <div className="text-amber-400 font-bold mb-1">3. Cross-Platform Parity</div>
                          <div>Shared serialization schemas between React web & Flutter mobile</div>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-zinc-900/80 border border-zinc-800/80 text-zinc-400 text-xs leading-relaxed font-sans">
                        <strong>Relational State Architecture:</strong> Rather than passing nested subtree trees that trigger cascaded re-renders, each node component subscribes only to its unique ID in the Redux store. Tree re-render latency dropped from 420ms to &lt;12ms for 1,000+ items.
                      </div>
                    </div>
                  )}
                </div>

                {/* Highlights List */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                    Architectural Invariants & Design Principles
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {study.architectureHighlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="rounded-lg border border-zinc-800/60 bg-zinc-900/30 p-3 text-xs text-zinc-300 flex items-start gap-2.5"
                      >
                        <Boxes className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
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
            <Card className="bg-zinc-900/40 border-zinc-800/80">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Interactive Case Study Sandbox</CardTitle>
                    <CardDescription className="text-xs text-zinc-400 mt-1">
                      Live client-side proof-of-concept simulating real production mechanics
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 font-mono text-[10px]">
                    Interactive PoC
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {slug === "multi-app-design-system-migration" && <DesignSystemDemo />}
                {slug === "genai-document-visualization-workspace" && <GenAiStreamDemo />}
                {slug === "enterprise-hierarchical-state-engine" && <HierarchyStateDemo />}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
