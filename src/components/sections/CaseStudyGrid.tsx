"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CASE_STUDIES_PLACEHOLDER } from "@/data/portfolio-data"
import { scrollReveal } from "@/lib/motion"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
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
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 rounded-md px-2.5 py-1 w-fit whitespace-nowrap shrink-0">
            NDA-Safe Breakdowns
          </span>
        </motion.div>

        {/* 2x2 Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDIES_PLACEHOLDER.map((study, index) => (
            <motion.div
              key={study.id}
              {...scrollReveal(index * 0.06)}
              className="flex"
            >
              <Link
                href={`/work/${study.slug}`}
                className="flex w-full group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
              <Card className="flex flex-col justify-between w-full bg-white border border-zinc-200 hover:border-emerald-600/50 dark:bg-zinc-900/40 dark:border-zinc-800 dark:hover:border-emerald-500/40 transition-colors duration-200 shadow-none cursor-pointer">
                <CardHeader className="p-6 pb-4 space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
                    <span className="font-medium text-emerald-700 dark:text-emerald-400">
                      {study.id}
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      {study.timeline.split("•")[0].trim()}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-100 leading-snug">
                    {study.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                    {study.subtitle}
                  </p>
                </CardHeader>

                <CardContent className="p-6 pt-0 space-y-4 flex-grow">
                  {/* Static Spec Tags (no button-like hover illusion) */}
                  <div className="flex flex-wrap gap-1.5">
                    {study.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                    {study.tags.length > 4 && (
                      <span className="rounded-md border border-zinc-200 dark:border-zinc-800 px-1.5 py-0.5 font-mono text-[11px] text-zinc-500">
                        +{study.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Verified Outcomes */}
                  <div className="border-t border-zinc-200 dark:border-zinc-800/80 pt-3.5 space-y-2">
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
                </CardContent>

                <CardFooter className="p-6 pt-0 border-t border-zinc-200 dark:border-zinc-800/80 mt-auto">
                  <div className="flex w-full items-center justify-between text-xs font-medium text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white transition-colors pt-3.5">
                    <span>Read Spec &amp; Sandbox</span>
                    <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </div>
                </CardFooter>
              </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
