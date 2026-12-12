import { Suspense } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { PERSONAL_PROJECTS_DATA } from "@/data/portfolio-data"
import { Badge as AstryxBadge } from "@astryxdesign/core/Badge"
import { Button as AstryxButton } from "@astryxdesign/core/Button"
import { Card as AstryxCard } from "@astryxdesign/core/Card"
import { Divider as AstryxDivider } from "@astryxdesign/core/Divider"
import { CaseStudyNav, type SectionItem } from "@/components/case-studies/case-study-nav"
import { SearchyArchitectureFlow } from "@/components/projects/searchy-architecture-flow"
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
          <span className="font-medium text-emerald-700 dark:text-emerald-400">{project.id}</span>
          <span>•</span>
          <span className="text-zinc-700 dark:text-zinc-300">
            {project.status}
          </span>
          <div className="ml-auto sm:ml-0">
            <AstryxBadge variant="green" label="Full-Stack Personal Build" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
              {project.name} — {project.tagline}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <AstryxButton
              size="sm"
              variant="primary"
              label="Live App"
              icon={<Globe className="h-3.5 w-3.5" />}
              endContent={<ExternalLink className="h-3 w-3 opacity-70" />}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            />

            <AstryxButton
              size="sm"
              variant="secondary"
              label="Frontend"
              icon={<FolderGit2 className="h-3.5 w-3.5" />}
              endContent={<ArrowUpRight className="h-3 w-3 opacity-60" />}
              href={project.frontendRepo}
              target="_blank"
              rel="noopener noreferrer"
            />

            <AstryxButton
              size="sm"
              variant="secondary"
              label="Backend"
              icon={<FolderGit2 className="h-3.5 w-3.5" />}
              endContent={<ArrowUpRight className="h-3 w-3 opacity-60" />}
              href={project.backendRepo}
              target="_blank"
              rel="noopener noreferrer"
            />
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
            <AstryxCard variant="default" padding={6} width="100%">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-medium text-emerald-700 dark:text-emerald-400">
                    Full-Stack Product Scope
                  </span>
                  <AstryxBadge variant="neutral" label="Open-Source Architecture" />
                </div>

                <h2 className="text-base sm:text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 leading-snug">
                  Building a multi-tenant AI workspace and cloud drive on a single AWS EC2 t3.micro + Vercel Edge setup without managed PaaS overhead.
                </h2>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Searchy pairs a <span className="text-zinc-900 dark:text-zinc-100 font-medium">React 19 + TanStack Router SPA</span> on Vercel with a <span className="text-zinc-900 dark:text-zinc-100 font-medium">Node 24 + Express 5 + Drizzle + BullMQ backend</span> on AWS EC2. Files live in <span className="text-zinc-900 dark:text-zinc-100 font-medium">AWS S3</span>, TLS terminates at <span className="text-zinc-900 dark:text-zinc-100 font-medium">Caddy 2</span>, and OAuth/runtime secrets are protected by <span className="text-zinc-900 dark:text-zinc-100 font-medium">OpenBao Transit &amp; KV v2</span>.
                </p>
              </div>
            </AstryxCard>

            {/* Key Infrastructure Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {project.metrics.map((m) => (
                <AstryxCard key={m.label} variant="default" padding={5} width="100%">
                  <div className="flex flex-col justify-between h-full">
                    <div className="text-[11px] font-mono text-zinc-500 mb-2">
                      {m.label}
                    </div>
                    <div className="text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-zinc-950 dark:text-zinc-100 font-mono">
                      {m.value}
                    </div>
                    <div className="text-xs text-emerald-700 dark:text-emerald-400 mt-1">
                      {m.detail}
                    </div>
                  </div>
                </AstryxCard>
              ))}
            </div>

            {/* Three-Column Stack Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <AstryxCard variant="default" padding={5} width="100%">
                <div className="space-y-3">
                  <div className="text-sm flex items-center gap-2 font-mono font-semibold">
                    <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Frontend (Vercel)</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.frontend.map((tech) => (
                      <AstryxBadge key={tech} variant="neutral" label={tech} />
                    ))}
                  </div>
                </div>
              </AstryxCard>

              <AstryxCard variant="default" padding={5} width="100%">
                <div className="space-y-3">
                  <div className="text-sm flex items-center gap-2 font-mono font-semibold">
                    <Server className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Backend Engine</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.backend.map((tech) => (
                      <AstryxBadge key={tech} variant="neutral" label={tech} />
                    ))}
                  </div>
                </div>
              </AstryxCard>

              <AstryxCard variant="default" padding={5} width="100%">
                <div className="space-y-3">
                  <div className="text-sm flex items-center gap-2 font-mono font-semibold">
                    <Cloud className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>AWS &amp; DevOps</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.infra.map((tech) => (
                      <AstryxBadge key={tech} variant="green" label={tech} />
                    ))}
                  </div>
                </div>
              </AstryxCard>
            </div>

            {/* Interactive Hairline 4-Tier AWS + Vercel Layer Stack */}
            <HairlineInfraStackFigure href="#architecture" className="w-full" />
          </section>

          {/* SECTION 2: AWS & Full-Stack HLD */}
          <section id="architecture" className="scroll-mt-24 space-y-6">
            <AstryxCard variant="default" elevation="low" padding={6} width="100%">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold">Full-Stack &amp; AWS Cloud Architecture (HLD)</h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      Edge rewrites on Vercel, Caddy TLS proxy on AWS EC2 t3.micro, OpenBao Vault, S3 object storage, and BullMQ background queues
                    </p>
                  </div>
                  <AstryxBadge variant="green" label="AWS + Vercel" />
                </div>
                <AstryxDivider variant="subtle" />
                <div className="space-y-6">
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
                </div>
              </div>
            </AstryxCard>
          </section>

          {/* SECTION 3: Interactive Spec Explorer */}
          <section id="explorer" className="scroll-mt-24 space-y-6">
            <AstryxCard variant="default" elevation="low" padding={6} width="100%">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold">AWS Deployment, AI Agent &amp; Live API Explorer</h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      Inspect the exact t3.micro container stack, AI tool-calling pipeline, Express route surface, and live edge health probe
                    </p>
                  </div>
                  <AstryxBadge variant="green" label="Interactive Spec" />
                </div>
                <AstryxDivider variant="subtle" />
                <SearchySpecExplorer />
              </div>
            </AstryxCard>
          </section>
        </div>
      </div>
    </div>
  )
}
