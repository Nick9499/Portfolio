"use client"

import { motion } from "framer-motion"
import { Badge as AstryxBadge } from "@astryxdesign/core/Badge"
import { Button as AstryxButton } from "@astryxdesign/core/Button"
import { Card as AstryxCard } from "@astryxdesign/core/Card"
import { Divider as AstryxDivider } from "@astryxdesign/core/Divider"
import { StatusDot as AstryxStatusDot } from "@astryxdesign/core/StatusDot"
import { PERSONAL_PROJECTS_DATA } from "@/data/portfolio-data"
import { scrollReveal } from "@/lib/motion"
import { HairlineInfraStackFigure } from "@/components/visuals/HairlineInfraStackFigure"
import {
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Globe,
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
          <AstryxBadge variant="green" label="Open Source • AWS + Vercel" />
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-6">
          {PERSONAL_PROJECTS_DATA.map((project, index) => (
            <motion.div key={project.id} {...scrollReveal(index * 0.06)}>
              <AstryxCard variant="default" elevation="low" padding={6} width="100%">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                  {/* Left: Summary, Stack & Actions */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                        <AstryxBadge variant="green" label={project.id} />
                        <AstryxStatusDot variant="success" label="Production live" isPulsing />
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
                            <AstryxBadge key={item} variant="neutral" label={item} />
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-mono text-zinc-500 w-20 shrink-0">
                            Backend
                          </span>
                          {project.stack.backend.map((item) => (
                            <AstryxBadge key={item} variant="neutral" label={item} />
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-mono text-zinc-500 w-20 shrink-0">
                            AWS/Infra
                          </span>
                          {project.stack.infra.map((item) => (
                            <AstryxBadge key={item} variant="green" label={item} />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-4">
                      <AstryxDivider variant="subtle" />
                      <div className="flex flex-wrap items-center gap-2.5">
                        <AstryxButton
                          size="sm"
                          variant="primary"
                          label="Read Full-Stack Spec"
                          href={`/projects/${project.slug}`}
                          endContent={<ChevronRight className="h-3.5 w-3.5" />}
                        />

                        <AstryxButton
                          size="sm"
                          variant="secondary"
                          label="Live App"
                          icon={<Globe className="h-3.5 w-3.5" />}
                          endContent={<ExternalLink className="h-3 w-3 opacity-60" />}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        />

                        <AstryxButton
                          size="sm"
                          variant="ghost"
                          label="Frontend"
                          icon={<FolderGit2 className="h-3.5 w-3.5" />}
                          endContent={<ArrowUpRight className="h-3 w-3 opacity-60" />}
                          href={project.frontendRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                        />

                        <AstryxButton
                          size="sm"
                          variant="ghost"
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

                  {/* Right: Stacked 4-Tier Hairline Production Topology */}
                  <HairlineInfraStackFigure href={`/projects/${project.slug}`} />
                </div>
              </AstryxCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
