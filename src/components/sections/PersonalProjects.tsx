"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { PERSONAL_PROJECTS_DATA } from "@/data/portfolio-data"
import { Badge } from "@/components/ui/badge"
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

const MOTION_EASE = [0.16, 1, 0.3, 1] as const

export function PersonalProjects() {
  return (
    <section
      id="projects"
      className="py-24 border-t border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: MOTION_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>FULL-STACK PERSONAL BUILDS</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
              End-to-End Production Projects
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400 max-w-2xl text-sm sm:text-base leading-relaxed">
              Independent full-stack systems built and deployed in the open—covering React UIs, Node.js APIs, queues, cloud storage, secrets management, and AWS infrastructure.
            </p>
          </div>
          <Badge
            variant="outline"
            className="border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 w-fit font-mono text-xs py-1 whitespace-nowrap shrink-0"
          >
            Open Code &amp; Live Infra
          </Badge>
        </motion.div>

        {/* Featured Project Cards */}
        <div className="space-y-8">
          {PERSONAL_PROJECTS_DATA.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, delay: index * 0.1, ease: MOTION_EASE }}
            >
              <Card className="overflow-hidden border border-zinc-200 bg-white/90 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:shadow-none">
                <div className="h-1 w-full bg-emerald-500/80" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-6 sm:p-8">
                  {/* Left: Overview, Stack & Actions */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                        <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                          {project.id}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">•</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {project.status}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
                          {project.name}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                          {project.tagline}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Categorized Stack Badges */}
                      <div className="space-y-2.5 pt-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 w-20 shrink-0">
                            Frontend
                          </span>
                          {project.stack.frontend.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 w-20 shrink-0">
                            Backend
                          </span>
                          {project.stack.backend.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 w-20 shrink-0">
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

                    {/* Action Controls */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
                      <Button
                        size="sm"
                        asChild
                        className="h-9 px-4 bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-semibold text-xs whitespace-nowrap shrink-0"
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
                        className="h-9 px-3.5 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 font-mono text-xs whitespace-nowrap shrink-0"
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
                        className="h-9 px-3 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 font-mono text-xs whitespace-nowrap shrink-0"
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
                        className="h-9 px-3 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 font-mono text-xs whitespace-nowrap shrink-0"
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

                  {/* Right: Production Deployment Topology Preview */}
                  <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 sm:p-5 flex flex-col justify-between space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                        Production Topology
                      </span>
                      <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                        Vercel ➔ AWS EC2
                      </span>
                    </div>

                    <div className="space-y-2.5 font-mono text-xs">
                      {/* Step 1: Vercel Edge */}
                      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-3 flex items-start gap-3">
                        <Globe className="h-4 w-4 text-zinc-800 dark:text-zinc-200 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-zinc-900 dark:text-zinc-100">
                              Vercel Frontend SPA
                            </span>
                            <span className="text-[10px] text-zinc-500">React 19</span>
                          </div>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 font-sans">
                            Rewrites <code className="text-emerald-600 dark:text-emerald-400">/api/*</code> &amp; <code className="text-emerald-600 dark:text-emerald-400">/health</code> to EC2 edge
                          </p>
                        </div>
                      </div>

                      {/* Step 2: Caddy TLS */}
                      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-3 flex items-start gap-3">
                        <Lock className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-zinc-900 dark:text-zinc-100">
                              Caddy 2 Reverse Proxy
                            </span>
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400">Auto HTTPS</span>
                          </div>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 font-sans">
                            Let&apos;s Encrypt / ZeroSSL TLS termination fronting <code className="text-zinc-700 dark:text-zinc-300">app:5000</code>
                          </p>
                        </div>
                      </div>

                      {/* Step 3: AWS EC2 Compute & Vault */}
                      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-3 flex items-start gap-3">
                        <Server className="h-4 w-4 text-zinc-800 dark:text-zinc-200 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-zinc-900 dark:text-zinc-100">
                              AWS EC2 (t3.micro)
                            </span>
                            <span className="text-[10px] text-zinc-500">5 Containers</span>
                          </div>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 font-sans">
                            Express 5 + OpenBao (192m Raft) + isolated Postgres 17 &amp; Redis 7
                          </p>
                        </div>
                      </div>

                      {/* Step 4: AWS S3 & AI SDK */}
                      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-3 flex items-start gap-3">
                        <div className="flex items-center gap-1 shrink-0 mt-0.5">
                          <Cloud className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-zinc-900 dark:text-zinc-100">
                              AWS S3 + Multi-LLM Agent
                            </span>
                            <span className="text-[10px] text-zinc-500">BullMQ Jobs</span>
                          </div>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 font-sans">
                            Presigned uploads, Gemini/Groq tool calling &amp; PDF/DOCX/XLSX/PPTX export
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-800 text-[11px] font-mono text-zinc-500">
                      <span className="flex items-center gap-1.5">
                        <Database className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>CI: GHCR + Drizzle Migrate</span>
                      </span>
                      <span className="text-zinc-700 dark:text-zinc-300 font-semibold">
                        Zero-Cost Tier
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
