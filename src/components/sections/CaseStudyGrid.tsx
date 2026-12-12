"use client"

import { motion } from "framer-motion"
import { Badge as AstryxBadge } from "@astryxdesign/core/Badge"
import { ClickableCard as AstryxClickableCard } from "@astryxdesign/core/ClickableCard"
import { Divider as AstryxDivider } from "@astryxdesign/core/Divider"
import { CASE_STUDIES_PLACEHOLDER } from "@/data/portfolio-data"
import { scrollReveal } from "@/lib/motion"
import { ChevronRight, CheckCircle2 } from "lucide-react"

export function CaseStudyGrid() {
  return (
    <section id="case-studies" className="py-16 sm:py-20 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...scrollReveal(0)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
              System Design &amp; Case Studies
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Architectural Case Studies
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-sm leading-relaxed">
              Deep-dives into multi-app design systems, streaming GenAI analytics, normalized state engines, and Chrome extension security.
            </p>
          </div>
          <AstryxBadge variant="neutral" label="NDA-Safe Breakdowns" />
        </motion.div>

        {/* 2x2 Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDIES_PLACEHOLDER.map((study, index) => (
            <motion.div
              key={study.id}
              {...scrollReveal(index * 0.06)}
              className="flex"
            >
              <AstryxClickableCard
                href={`/work/${study.slug}`}
                label={`${study.id}: ${study.title}`}
                variant="default"
                elevation="low"
                padding={6}
                width="100%"
                className="group"
              >
                <div className="flex flex-col justify-between h-full gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <AstryxBadge variant="green" label={study.id} />
                      <span className="font-mono text-[11px] text-zinc-500">
                        {study.timeline.split("•")[0].trim()}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold leading-snug">
                      {study.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                      {study.subtitle}
                    </p>

                    {/* Static Spec Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {study.tags.slice(0, 4).map((tag) => (
                        <AstryxBadge key={tag} variant="neutral" label={tag} />
                      ))}
                      {study.tags.length > 4 && (
                        <AstryxBadge variant="neutral" label={`+${study.tags.length - 4}`} />
                      )}
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    <AstryxDivider variant="subtle" />

                    {/* Verified Outcomes */}
                    <div className="space-y-2">
                      <div className="text-[11px] font-mono text-zinc-500">
                        Key Outcomes
                      </div>
                      <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                        {study.metrics.slice(0, 2).map((metric, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span className="line-clamp-2 leading-snug">
                              {metric}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <AstryxDivider variant="subtle" />

                    <div className="flex w-full items-center justify-between text-xs font-medium text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white transition-colors">
                      <span>Read Spec &amp; Sandbox</span>
                      <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </div>
                  </div>
                </div>
              </AstryxClickableCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
