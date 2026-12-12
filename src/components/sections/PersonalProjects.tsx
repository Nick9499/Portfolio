"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { PERSONAL_PROJECTS_DATA } from "@/data/portfolio-data"
import { scrollReveal } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowUpRight,
  ChevronRight,
  Cloud,
  Database,
  ExternalLink,
  FolderGit2,
  Globe,
  Lock,
  Server,
} from "lucide-react"

export function PersonalProjects() {
  return (
    <section
      id="projects"
      className="py-16 sm:py-20 border-t border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...scrollReveal(0)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
              Full-Stack Personal Build
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Production Side Projects
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-sm leading-relaxed">
              Full-stack applications built and operated end-to-end—covering React frontends, Node.js APIs, queues, secrets management, and AWS deployment.
            </p>
          </div>
          <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 bg-emerald-500/5 rounded-md px-2.5 py-1 w-fit whitespace-nowrap shrink-0">
            Open Source • AWS + Vercel
          </span>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-6">
          {PERSONAL_PROJECTS_DATA.map((project, index) => (
            <motion.div key={project.id} {...scrollReveal(index * 0.06)}>
              <Card className="border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40 shadow-none">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-6 sm:p-8">
                {/* Left: Summary, Stack & Actions */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                      <span className="font-medium text-emerald-700 dark:text-emerald-400">
                        {project.id}
                      </span>
                      <span className="text-zinc-300 dark:text-zinc-700">•</span>
                      <span className="text-zinc-600 dark:text-zinc-400">
                        {project.status}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {project.name}
                      </h3>
                      <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Stack Rows */}
                    <div className="space-y-2.5 pt-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-mono text-zinc-500 w-20 shrink-0">
                          Frontend
                        </span>
                        {project.stack.frontend.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-mono text-zinc-500 w-20 shrink-0">
                          Backend
                        </span>
                        {project.stack.backend.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-mono text-zinc-500 w-20 shrink-0">
                          AWS/Infra
                        </span>
                        {project.stack.infra.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-emerald-500/25 bg-emerald-500/5 px-2 py-0.5 font-mono text-[11px] text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
                    <Button
                      size="sm"
                      asChild
                      className="h-9 px-4 bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-medium text-xs whitespace-nowrap shrink-0 transition-colors"
                    >
                      <Link href={`/projects/${project.slug}`} className="flex items-center gap-1.5">
                        <span>Read Full-Stack Spec</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      asChild
                      className="h-9 px-3.5 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900 font-mono text-xs whitespace-nowrap shrink-0 transition-colors"
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5"
                      >
                        <Globe className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Live App</span>
                        <ExternalLink className="h-3 w-3 text-zinc-400" />
                      </a>
                    </Button>

                    <Button
                      size="sm"
                      variant="ghost"
                      asChild
                      className="h-9 px-3 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 font-mono text-xs whitespace-nowrap shrink-0 transition-colors"
                    >
                      <a
                        href={project.frontendRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>Frontend</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </a>
                    </Button>

                    <Button
                      size="sm"
                      variant="ghost"
                      asChild
                      className="h-9 px-3 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 font-mono text-xs whitespace-nowrap shrink-0 transition-colors"
                    >
                      <a
                        href={project.backendRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>Backend</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Right: Production Topology List */}
                <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950 p-4 sm:p-5 flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2.5 font-mono text-xs">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      Production Topology
                    </span>
                    <span className="text-[11px] text-emerald-700 dark:text-emerald-400">
                      Vercel ➔ AWS EC2
                    </span>
                  </div>

                  <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 text-xs">
                    <div className="py-2.5 first:pt-0 flex items-start gap-3">
                      <Globe className="h-4 w-4 text-zinc-700 dark:text-zinc-300 shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 font-mono">
                          <span className="font-medium text-zinc-950 dark:text-zinc-100">
                            Vercel Frontend SPA
                          </span>
                          <span className="text-[11px] text-zinc-500">React 19</span>
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                          Rewrites <code className="font-mono text-emerald-700 dark:text-emerald-400">/api/*</code> and <code className="font-mono text-emerald-700 dark:text-emerald-400">/health</code> to EC2
                        </p>
                      </div>
                    </div>

                    <div className="py-2.5 flex items-start gap-3">
                      <Lock className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 font-mono">
                          <span className="font-medium text-zinc-950 dark:text-zinc-100">
                            Caddy 2 Reverse Proxy
                          </span>
                          <span className="text-[11px] text-emerald-700 dark:text-emerald-400">Auto TLS</span>
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                          Automatic HTTPS terminating directly into <code className="font-mono">app:5000</code>
                        </p>
                      </div>
                    </div>

                    <div className="py-2.5 flex items-start gap-3">
                      <Server className="h-4 w-4 text-zinc-700 dark:text-zinc-300 shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 font-mono">
                          <span className="font-medium text-zinc-950 dark:text-zinc-100">
                            AWS EC2 (t3.micro)
                          </span>
                          <span className="text-[11px] text-zinc-500 tabular-nums">5 Containers</span>
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                          Express 5, OpenBao (192MB Raft), isolated Postgres 17 &amp; Redis 7
                        </p>
                      </div>
                    </div>

                    <div className="py-2.5 last:pb-0 flex items-start gap-3">
                      <Cloud className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 font-mono">
                          <span className="font-medium text-zinc-950 dark:text-zinc-100">
                            AWS S3 + Multi-LLM Agent
                          </span>
                          <span className="text-[11px] text-zinc-500">BullMQ Jobs</span>
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                          Presigned uploads, Gemini/Groq tools, PDF/DOCX/XLSX/PPTX export
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-zinc-200 dark:border-zinc-800 text-[11px] font-mono text-zinc-500">
                    <span className="flex items-center gap-1.5">
                      <Database className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>GH Actions ➔ GHCR ➔ Drizzle Migrate</span>
                    </span>
                  </div>
                </div>
              </div>
            </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
