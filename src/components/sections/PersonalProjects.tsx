"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { PERSONAL_PROJECTS_DATA } from "@/data/portfolio-data"
import { scrollReveal } from "@/lib/motion"
import { HairlineInfraStackFigure } from "@/components/visuals/HairlineInfraStackFigure"
import { SearchyDemoPlayer } from "@/components/projects/searchy-demo-player"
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
      className="scroll-mt-14 py-14 sm:py-16 border-t border-rule transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...scrollReveal(0)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink leading-[1.08]">
              Production Side Projects
            </h2>
            <p className="text-ink-2 max-w-2xl text-sm sm:text-base leading-relaxed">
              Full-stack applications built and operated end-to-end covering React frontends, Node.js APIs, queues, secrets management, and AWS deployment.
            </p>
          </div>
          <span className="console-chip console-chip-cool console-measured w-fit whitespace-nowrap shrink-0">
            AWS + Vercel
          </span>
        </motion.div>

        {/* Unified Console Cut-Surface Card */}
        <div className="space-y-6">
          {PERSONAL_PROJECTS_DATA.map((project, index) => (
            <motion.div key={project.id} {...scrollReveal(index * 0.06)}>
              <div className="console-panels grid-cols-1 lg:grid-cols-12">
                {/* Left: Summary, Stack & Actions */}
                <div className="console-panel-cell lg:col-span-7 flex flex-col justify-between p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="console-chip console-chip-cool console-measured">
                        {project.id}
                      </span>
                      <span className="console-measured text-muted-ink">
                        {project.status}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-ink">
                        {project.name}
                      </h3>
                      <p className="text-sm font-medium text-console-accent">
                        {project.tagline}
                      </p>
                    </div>

                    {project.slug !== "searchy" && (
                      <p className="text-sm text-ink-2 leading-relaxed">
                        {project.description}
                      </p>
                    )}

                    {/* Stack Rows */}
                    <div className="space-y-3 sm:space-y-2.5 pt-1">
                      <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:items-center">
                        <span className="text-xs font-medium text-muted-ink sm:w-20 shrink-0">
                          Frontend
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {project.stack.frontend.map((item) => (
                            <span key={item} className="console-chip console-measured">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:items-center">
                        <span className="text-xs font-medium text-muted-ink sm:w-20 shrink-0">
                          Backend
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {project.stack.backend.map((item) => (
                            <span key={item} className="console-chip console-measured">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:items-center">
                        <span className="text-xs font-medium text-muted-ink sm:w-20 shrink-0">
                          AWS/Infra
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {project.stack.infra.map((item) => (
                            <span key={item} className="console-chip console-chip-cool console-measured">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-rule">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="console-btn-primary inline-flex h-9 px-4 text-xs items-center gap-1.5 whitespace-nowrap"
                    >
                      <span>Read Full-Stack Spec</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="console-btn-secondary inline-flex h-9 px-3.5 text-xs items-center gap-1.5 whitespace-nowrap"
                    >
                      <Globe className="h-3.5 w-3.5 text-cool" />
                      <span>Live App</span>
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>

                    <a
                      href={project.frontendRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink-2 underline decoration-rule-2 underline-offset-4 hover:text-console-accent transition-colors px-1.5"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>Frontend</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>

                    <a
                      href={project.backendRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink-2 underline decoration-rule-2 underline-offset-4 hover:text-console-accent transition-colors px-1.5"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>Backend</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  </div>
                </div>

                {/* Right: Deepest-step Console Well wrapping Hairline Production Topology */}
                <HairlineInfraStackFigure
                  href={`/projects/${project.slug}`}
                  embedded
                  className="lg:col-span-5"
                />

                {/* Full-width Inline Demo Walkthrough */}
                {project.slug === "searchy" && (
                  <div className="console-panel-cell lg:col-span-12 p-4 sm:p-6 lg:p-8">
                    <SearchyDemoPlayer autoPlayOnView />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
