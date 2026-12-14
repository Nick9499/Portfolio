import { Suspense } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { PERSONAL_PROJECTS_DATA } from "@/data/portfolio-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CaseStudyNav, type SectionItem } from "@/components/case-studies/case-study-nav"
import { SearchyArchitectureFlow } from "@/components/projects/searchy-architecture-flow"
import { SearchyDemoModalTrigger, SearchyDemoPlayer } from "@/components/projects/searchy-demo-player"
import { SearchySpecExplorer } from "@/components/projects/searchy-spec-explorer"
import { HairlineInfraStackFigure } from "@/components/visuals/HairlineInfraStackFigure"
import {
  ArrowUpRight,
  ChevronLeft,
  Cloud,
  ExternalLink,
  FolderGit2,
  Globe,
  KeyRound,
  Layers,
  Server,
  ShieldCheck,
  Video,
  Workflow,
} from "lucide-react"

const PROJECT_SECTIONS: SectionItem[] = [
  {
    id: "overview",
    number: "01",
    title: "Overview & Stack",
    shortTitle: "Overview",
  },
  {
    id: "walkthrough",
    number: "02",
    title: "Platform Demo Video",
    shortTitle: "Demo",
  },
  {
    id: "architecture",
    number: "03",
    title: "AWS & Full-Stack HLD",
    shortTitle: "HLD / Flow",
  },
  {
    id: "explorer",
    number: "04",
    title: "Infra, AI & Live API",
    shortTitle: "Explorer",
  },
]

export async function generateStaticParams() {
  return PERSONAL_PROJECTS_DATA.map((project) => ({
    slug: project.slug,
  }))
}

function ProjectSkeleton() {
  return (
    <div className="flex-1 flex flex-col min-h-0 space-y-6 animate-pulse">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5 space-y-3 shrink-0">
        <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded" />
        <div className="h-8 w-2/3 bg-zinc-200 dark:bg-zinc-800 rounded-lg" />
        <div className="h-4 w-full max-w-2xl bg-zinc-200 dark:bg-zinc-800 rounded" />
      </div>
      <div className="flex-1 flex flex-col lg:flex-row gap-8 xl:gap-12 mt-6">
        <div className="hidden lg:block w-64 space-y-3 shrink-0">
          <div className="h-12 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
          <div className="h-12 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
          <div className="h-12 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
        <div className="flex-1 space-y-8 w-full">
          <div className="h-64 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
          <div className="h-96 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
      </div>
    </div>
  )
}

export default function ProjectDetailPage({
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
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-ink hover:text-console-accent transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
        </div>

        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectContent params={params} />
        </Suspense>
      </div>
    </div>
  )
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = PERSONAL_PROJECTS_DATA.find((item) => item.slug === slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Header */}
      <div className="border-b border-rule pb-5 space-y-3 shrink-0">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-ink">
          <span className="console-chip console-chip-cool console-measured">{project.id}</span>
          <span className="text-ink-2">
            {project.status}
          </span>
          <span className="console-chip console-chip-amber ml-auto sm:ml-0 whitespace-nowrap shrink-0">
            Full-Stack Personal Build
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink leading-tight">
              {project.name} — {project.tagline}
            </h1>
            <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <SearchyDemoModalTrigger
              label="Watch Demo"
              variant="primary"
              className="h-8 px-3.5 text-xs"
            />

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="console-btn-secondary inline-flex h-8 px-3.5 text-xs items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Globe className="h-3.5 w-3.5 text-cool" />
              <span>Live App</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>

            <a
              href={project.frontendRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="console-btn-secondary inline-flex h-8 px-3 text-xs items-center gap-1 whitespace-nowrap shrink-0"
            >
              <FolderGit2 className="h-3.5 w-3.5 text-cool" />
              <span>Frontend</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>

            <a
              href={project.backendRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="console-btn-secondary inline-flex h-8 px-3 text-xs items-center gap-1 whitespace-nowrap shrink-0"
            >
              <FolderGit2 className="h-3.5 w-3.5 text-cool" />
              <span>Backend</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
          </div>
        </div>
      </div>

      {/* Left Sticky Vertical Navigation + Content */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-8 xl:gap-12 items-stretch lg:items-start mt-6">
        <CaseStudyNav sections={PROJECT_SECTIONS} label="Project Spec" />

        <div
          id="case-study-content-container"
          className="flex-1 min-w-0 w-full space-y-12 sm:space-y-16 pb-12 scroll-smooth"
        >
          {/* SECTION 1: Overview & Full-Stack Capabilities */}
          <section id="overview" className="scroll-mt-28 lg:scroll-mt-24 space-y-6">
            {/* Problem & Product Statement Card */}
            <div className="rounded-[10px] border border-rule bg-paper-2 p-4 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-console-accent">
                  Full-Stack Product Scope
                </span>
                <span className="console-chip console-chip-cool console-measured">
                  Open-Source Architecture
                </span>
              </div>

              <h2 className="text-base sm:text-lg font-medium tracking-[-0.02em] text-ink leading-snug">
                Building a multi-tenant AI workspace and cloud drive on a single AWS EC2 t3.micro + Vercel Edge setup without managed PaaS overhead.
              </h2>

              <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                Searchy pairs a <span className="text-ink font-medium">React 19 + TanStack Router SPA</span> on Vercel with a <span className="text-ink font-medium">Node 24 + Express 5 + Drizzle + BullMQ backend</span> on AWS EC2. Files live in <span className="text-ink font-medium">AWS S3</span>, TLS terminates at <span className="text-ink font-medium">Caddy 2</span>, and OAuth/runtime secrets are protected by <span className="text-ink font-medium">OpenBao Transit &amp; KV v2</span>.
              </p>
            </div>

            {/* Key Infrastructure Stats */}
            <div className="console-panels grid-cols-2 lg:grid-cols-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="console-panel-cell p-4 sm:p-5 flex flex-col justify-between"
                >
                  <div className="text-[11px] font-medium text-muted-ink mb-2">
                    {m.label}
                  </div>
                  <div className="console-measured text-xl sm:text-2xl font-normal tracking-[-0.03em] text-ink">
                    {m.value}
                  </div>
                  <div className="text-xs text-cool mt-1">
                    {m.detail}
                  </div>
                </div>
              ))}
            </div>

            {/* Three-Column Stack Breakdown */}
            <div className="console-panels grid-cols-1 md:grid-cols-3">
              <div className="console-panel-cell p-4 sm:p-5 space-y-3">
                <div className="text-sm flex items-center gap-2 font-medium text-ink">
                  <Layers className="h-4 w-4 text-cool" />
                  <span>Frontend (Vercel)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.frontend.map((tech) => (
                    <span key={tech} className="console-chip console-measured">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="console-panel-cell p-4 sm:p-5 space-y-3">
                <div className="text-sm flex items-center gap-2 font-medium text-ink">
                  <Server className="h-4 w-4 text-cool" />
                  <span>Backend Engine</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.backend.map((tech) => (
                    <span key={tech} className="console-chip console-measured">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="console-panel-cell p-4 sm:p-5 space-y-3">
                <div className="text-sm flex items-center gap-2 font-medium text-ink">
                  <Cloud className="h-4 w-4 text-console-accent" />
                  <span>AWS &amp; DevOps</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.infra.map((tech) => (
                    <span key={tech} className="console-chip console-chip-cool console-measured">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Hairline 4-Tier AWS + Vercel Layer Stack */}
            <HairlineInfraStackFigure href="#architecture" className="w-full" />
          </section>

          {/* SECTION 2: Platform Demo Video Walkthrough */}
          <section id="walkthrough" className="scroll-mt-28 lg:scroll-mt-24 space-y-6">
            <Card className="bg-paper-2 border-rule shadow-none rounded-[10px]">
              <CardHeader className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
                  <div>
                    <CardTitle className="text-lg font-medium text-ink flex items-center gap-2">
                      <Video className="h-4 w-4 text-cool shrink-0" />
                      <span>Platform Walkthrough (Gated Auth Preview)</span>
                    </CardTitle>
                    <CardDescription className="text-xs text-muted-ink mt-1">
                      Full tour behind authentication: TOTP 2FA login, S3 Drive/Trash &amp; Google Drive sync, AI XLSX/DOCX/PDF/Image generation, and Recharts usage analytics
                    </CardDescription>
                  </div>
                  <span className="console-chip console-chip-amber console-measured w-fit shrink-0">
                    4m 14s • No Login Required
                  </span>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0 sm:p-6 sm:pt-0">
                <SearchyDemoPlayer />
              </CardContent>
            </Card>
          </section>

          {/* SECTION 3: AWS & Full-Stack HLD */}
          <section id="architecture" className="scroll-mt-28 lg:scroll-mt-24 space-y-6">
            <Card className="bg-paper-2 border-rule shadow-none rounded-[10px]">
              <CardHeader className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
                  <div>
                    <CardTitle className="text-lg font-medium text-ink">Full-Stack &amp; AWS Cloud Architecture (HLD)</CardTitle>
                    <CardDescription className="text-xs text-muted-ink mt-1">
                      Edge rewrites on Vercel, Caddy TLS proxy on AWS EC2 t3.micro, OpenBao Vault, S3 object storage, and BullMQ background queues
                    </CardDescription>
                  </div>
                  <span className="console-chip console-chip-cool console-measured w-fit shrink-0">
                    AWS + Vercel
                  </span>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0 sm:p-6 sm:pt-0 space-y-5 sm:space-y-6">
                <div className="rounded-[10px] border border-rule console-well p-3.5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-ink">
                      <Workflow className="h-4 w-4 text-cool" />
                      <span>Production Request &amp; Infra Graph</span>
                    </div>
                    <span className="console-measured text-[11px] text-muted-ink">Live Architecture</span>
                  </div>

                  <SearchyArchitectureFlow />
                </div>

                {/* Security & Vault Invariants */}
                <div className="console-panels grid-cols-1 md:grid-cols-2">
                  <div className="console-panel-cell p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-medium text-ink">
                        <KeyRound className="h-4 w-4 text-cool shrink-0" />
                        <span>OpenBao Vault &amp; Transit</span>
                      </div>
                      <span className="console-chip console-chip-cool console-measured shrink-0">
                        1h TTL
                      </span>
                    </div>
                    <p className="text-xs text-ink-2 leading-relaxed">
                      Scoped AppRole secrets access plus Transit encryption for OAuth tokens.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="console-chip console-measured">AppRole Auth</span>
                      <span className="console-chip console-measured">KV v2 Policy</span>
                      <span className="console-chip console-measured">Transit OAuth Keys</span>
                    </div>
                  </div>

                  <div className="console-panel-cell p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-medium text-ink">
                        <ShieldCheck className="h-4 w-4 text-console-accent shrink-0" />
                        <span>Edge Bot &amp; Auth Defense</span>
                      </div>
                      <span className="console-chip console-chip-amber console-measured shrink-0">
                        Zero-Trust
                      </span>
                    </div>
                    <p className="text-xs text-ink-2 leading-relaxed">
                      Layered edge bot checks, proxy rate limits, and multi-factor sessions.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="console-chip console-measured">Turnstile</span>
                      <span className="console-chip console-measured">Caddy Rate Limit</span>
                      <span className="console-chip console-measured">HttpOnly JWT</span>
                      <span className="console-chip console-measured">Email OTP &amp; 2FA</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* SECTION 4: Interactive Spec Explorer */}
          <section id="explorer" className="scroll-mt-28 lg:scroll-mt-24 space-y-6">
            <Card className="bg-paper-2 border-rule shadow-none rounded-[10px]">
              <CardHeader className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
                  <div>
                    <CardTitle className="text-lg font-medium text-ink">AWS Deployment, AI Agent &amp; Live API Explorer</CardTitle>
                    <CardDescription className="text-xs text-muted-ink mt-1">
                      Inspect the exact t3.micro container stack, AI tool-calling pipeline, Express route surface, and live edge health probe
                    </CardDescription>
                  </div>
                  <span className="console-chip console-chip-amber w-fit shrink-0">
                    Interactive Spec
                  </span>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0 sm:p-6 sm:pt-0">
                <SearchySpecExplorer />
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  )
}
