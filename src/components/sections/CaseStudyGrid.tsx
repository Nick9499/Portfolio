"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CASE_STUDIES_PLACEHOLDER } from "@/data/portfolio-data"
import { scrollReveal } from "@/lib/motion"
import { ChevronRight, CheckCircle2 } from "lucide-react"

export function CaseStudyGrid() {
  return (
    <section id="case-studies" className="scroll-mt-14 py-14 sm:py-16 border-t border-rule transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...scrollReveal(0)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink leading-[1.08]">
              Architectural Case Studies
            </h2>
            <p className="text-ink-2 max-w-2xl text-sm sm:text-base leading-relaxed">
              Deep-dives into multi-app design systems, streaming GenAI analytics, normalized state engines, and Chrome extension security.
            </p>
          </div>
          <span className="console-chip console-chip-cool console-measured w-fit whitespace-nowrap shrink-0">
            NDA-Safe Breakdowns
          </span>
        </motion.div>

        {/* Console Unified 2x2 Cut-Surface Grid */}
        <div className="console-panels grid-cols-1 md:grid-cols-2">
          {CASE_STUDIES_PLACEHOLDER.map((study, index) => (
            <motion.div
              key={study.id}
              {...scrollReveal(index * 0.05)}
              className="console-panel-cell-interactive flex"
            >
              <Link
                href={`/work/${study.slug}`}
                className="flex flex-col justify-between w-full p-4 sm:p-6 lg:p-7 group"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="console-chip console-chip-cool console-measured">
                      {study.id}
                    </span>
                    <span className="console-measured text-muted-ink text-[12px]">
                      {study.timeline.split("•")[0].trim()}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-ink leading-snug group-hover:text-console-accent transition-colors">
                      {study.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-2 leading-relaxed line-clamp-3">
                      {study.subtitle}
                    </p>
                  </div>

                  {/* Static Spec Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {study.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="console-chip console-measured">
                        {tag}
                      </span>
                    ))}
                    {study.tags.length > 4 && (
                      <span className="console-chip console-measured text-muted-ink">
                        +{study.tags.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-rule space-y-4">
                  <ul className="space-y-1.5 text-xs text-ink-2">
                    {study.metrics.slice(0, 2).map((metric, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-cool shrink-0 mt-0.5" />
                        <span className="line-clamp-2 leading-snug console-measured">
                          {metric}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex w-full items-center justify-between pt-2 border-t border-rule text-xs font-medium text-ink">
                    <span>Read Spec &amp; Sandbox</span>
                    <ChevronRight className="h-4 w-4 text-muted-ink group-hover:text-console-accent group-hover:translate-x-0.5 transition-transform duration-200" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
