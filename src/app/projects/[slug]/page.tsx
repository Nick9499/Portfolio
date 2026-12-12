import { Suspense } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { PERSONAL_PROJECTS_DATA } from "@/data/portfolio-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CaseStudyNav, type SectionItem } from "@/components/case-studies/case-study-nav"
import { SearchyArchitectureFlow } from "@/components/projects/searchy-architecture-flow"
import { SearchySpecExplorer } from "@/components/projects/searchy-spec-explorer"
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
  Sparkles,
  Workflow,
} from "lucide-react"

const PROJECT_SECTIONS: SectionItem[] = [
  {
    id: "overview",
    number: "01",
    title: "Overview & Stack",
  },
  {
    id: "architecture",
    number: "02",
    title: "AWS & Full-Stack HLD",
  },
  {
    id: "explorer",
    number: "03",
    title: "Infra, AI & Live API",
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
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 py-4 sm:py-6 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="mx-auto max-w-6xl xl:max-w-7xl w-full flex-1 flex flex-col min-h-0">
        {/* Back Link */}
        <div className="mb-3 sm:mb-4 shrink-0">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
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
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5 space-y-3 shrink-0">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">{project.id}</span>
          <span>•</span>
          <span className="inline-flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{project.status}</span>
          </span>
          <Badge
            variant="outline"
            className="border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 text-[11px] ml-auto sm:ml-0 whitespace-nowrap shrink-0"
          >
            Full-Stack Personal Build
          </Badge>
        </div>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight">
              {project.name} — {project.tagline}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              size="sm"
              asChild
              className="h-8 px-3.5 bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-mono text-xs whitespace-nowrap shrink-0"
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5"
              >
                <Globe className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
                <span>Live App</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            </Button>

            <Button
              size="sm"
              variant="outline"
              asChild
              className="h-8 px-3 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 font-mono text-xs whitespace-nowrap shrink-0"
            >
              <a
                href={project.frontendRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1"
              >
                <FolderGit2 className="h-3.5 w-3.5" />
                <span>Frontend</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            </Button>

            <Button
              size="sm"
              variant="outline"
              asChild
              className="h-8 px-3 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 font-mono text-xs whitespace-nowrap shrink-0"
            >
              <a
                href={project.backendRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1"
              >
                <FolderGit2 className="h-3.5 w-3.5" />
                <span>Backend</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Left Sticky Vertical Navigation + Content */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-8 xl:gap-12 items-start mt-6">
        <CaseStudyNav sections={PROJECT_SECTIONS} label="Project Spec" />

        <div
          id="case-study-content-container"
          className="flex-1 min-w-0 w-full space-y-12 sm:space-y-16 pb-12 scroll-smooth"
        >
          {/* SECTION 1: Overview & Full-Stack Capabilities */}
          <section id="overview" className="scroll-mt-24 space-y-6">
            {/* Problem & Product Statement Card */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Full-Stack Product Scope</span>
                </span>
                <Badge
                  variant="outline"
                  className="border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-[10px] font-mono"
                >
                  Open-Source Architecture
                </Badge>
              </div>

              <h2 className="text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-snug">
                Building a production multi-tenant AI workspace &amp; cloud drive on a single AWS EC2 t3.micro + Vercel Edge setup without managed PaaS overhead.
              </h2>

              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Searchy pairs a <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">React 19 + TanStack Router SPA</strong> on Vercel with a <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Node 24 + Express 5 + Drizzle + BullMQ backend</strong> on AWS EC2. Files live in <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">AWS S3</strong>, TLS terminates at <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Caddy 2</strong>, and OAuth/runtime secrets are protected by <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">OpenBao Transit &amp; KV v2</strong>.
              </p>
            </div>

            {/* Key Infrastructure Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between shadow-xs"
                >
                  <div className="text-[10px] font-mono uppercase font-bold tracking-wider text-zinc-500 mb-2">
                    {m.label}
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
                    {m.value}
                  </div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 font-medium">
                    {m.detail}
                  </div>
                </div>
              ))}
            </div>

            {/* Three-Column Stack Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-white border-zinc-200 dark:bg-zinc-900/40 dark:border-zinc-800/80 shadow-xs">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2 font-mono">
                    <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Frontend (Vercel)</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-1.5">
                  {project.stack.frontend.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-zinc-100 border border-zinc-200 text-zinc-800 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 font-mono text-[11px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-white border-zinc-200 dark:bg-zinc-900/40 dark:border-zinc-800/80 shadow-xs">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2 font-mono">
                    <Server className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Backend Engine</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-1.5">
                  {project.stack.backend.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-zinc-100 border border-zinc-200 text-zinc-800 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 font-mono text-[11px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-white border-zinc-200 dark:bg-zinc-900/40 dark:border-zinc-800/80 shadow-xs">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2 font-mono">
                    <Cloud className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>AWS &amp; DevOps</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-1.5">
                  {project.stack.infra.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-mono text-[11px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </div>
          </section>

          {/* SECTION 2: AWS & Full-Stack HLD */}
          <section id="architecture" className="scroll-mt-24 space-y-6">
            <Card className="bg-white border-zinc-200 shadow-sm dark:bg-zinc-900/40 dark:border-zinc-800/80 dark:shadow-none">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg">Full-Stack &amp; AWS Cloud Architecture (HLD)</CardTitle>
                    <CardDescription className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      Edge rewrites on Vercel, Caddy TLS proxy on AWS EC2 t3.micro, OpenBao Vault, S3 object storage, and BullMQ background queues
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] shrink-0">
                    AWS + Vercel
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6 space-y-4 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-800 dark:text-zinc-300 font-semibold">
                      <Workflow className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Production Request &amp; Infra Graph</span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500">Live Architecture</span>
                  </div>

                  <SearchyArchitectureFlow />
                </div>

                {/* Security & Vault Invariants */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/40 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      <KeyRound className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>OpenBao AppRole &amp; Transit Encryption</span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      Express authenticates to OpenBao via AppRole (<code className="font-mono text-emerald-600 dark:text-emerald-400">1h</code> TTL) with least-privilege policy access to <code className="font-mono">secret/data/searchy*</code> and encrypts third-party OAuth tokens using <code className="font-mono">transit/encrypt/searchy-app-key</code>.
                    </p>
                  </div>

                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/40 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Edge Bot Defense &amp; Auth Hardening</span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      Combines Cloudflare Turnstile verification, Caddy <code className="font-mono">trust proxy</code> rate limiting, JWT + HttpOnly cookie sessions, 6-digit email OTP verification, and <code className="font-mono">otplib</code> QR 2FA.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* SECTION 3: Interactive Spec Explorer */}
          <section id="explorer" className="scroll-mt-24 space-y-6">
            <Card className="bg-white border-zinc-200 shadow-sm dark:bg-zinc-900/40 dark:border-zinc-800/80 dark:shadow-none">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg">AWS Deployment, AI Agent &amp; Live API Explorer</CardTitle>
                    <CardDescription className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      Inspect the exact t3.micro container stack, AI tool-calling pipeline, Express route surface, and live edge health probe
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] shrink-0">
                    Interactive Spec
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <SearchySpecExplorer />
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  )
}
