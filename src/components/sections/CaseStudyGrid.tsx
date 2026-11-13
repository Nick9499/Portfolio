"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CASE_STUDIES_PLACEHOLDER } from "@/data/portfolio-data"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { ChevronRight, CheckCircle2 } from "lucide-react"

const MOTION_EASE = [0.16, 1, 0.3, 1] as const

export function CaseStudyGrid() {
  return (
    <section id="case-studies" className="py-24 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header with smooth entrance */}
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
              <span>SYSTEM DESIGN & CASE STUDIES</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
              Architectural Initiatives
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400 max-w-2xl text-sm sm:text-base leading-relaxed">
              Detailed technical deep-dives into multi-platform frontend architecture, design token migration, streaming GenAI interfaces, and normalized state engines.
            </p>
          </div>
          <Badge
            variant="outline"
            className="border-zinc-300 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400 w-fit font-mono text-xs py-1"
          >
            NDA-Safe Technical Breakdowns
          </Badge>
        </motion.div>

        {/* Grid with staggered card entrances */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDIES_PLACEHOLDER.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.85,
                delay: index * 0.14,
                ease: MOTION_EASE,
              }}
              className="flex"
            >
              <Link
                href={`/work/${study.slug}`}
                className="flex w-full group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Card className="flex flex-col justify-between w-full bg-white/90 border border-zinc-200 shadow-sm hover:border-zinc-300 dark:bg-zinc-900/40 dark:border-zinc-800/80 dark:shadow-none dark:hover:border-zinc-700 transition-colors duration-200 relative overflow-hidden cursor-pointer">
                  {/* Subtle top indicator bar */}
                  <div
                    className={`h-1 w-full ${
                      index === 0
                        ? "bg-amber-500/80"
                        : index === 1
                        ? "bg-cyan-500/80"
                        : index === 2
                        ? "bg-purple-500/80"
                        : "bg-emerald-500/80"
                    }`}
                  />

                  <CardHeader className="p-6 pb-4">
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-500 mb-2">
                      <span className="font-semibold text-zinc-700 dark:text-zinc-400">
                        {study.id}
                      </span>
                      <span className="text-[11px] text-zinc-500">
                        {study.timeline.split("•")[0].trim()}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-zinc-900 group-hover:text-zinc-950 dark:text-zinc-100 dark:group-hover:text-white transition-colors leading-snug">
                      {study.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                      {study.subtitle}
                    </p>
                  </CardHeader>

                  <CardContent className="p-6 pt-0 space-y-4 flex-grow">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {study.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 transition-all duration-200 cursor-default select-none hover:bg-black hover:text-white hover:border-black dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-black dark:hover:text-white dark:hover:border-zinc-700"
                        >
                          {tag}
                        </span>
                      ))}
                      {study.tags.length > 4 && (
                        <span className="rounded-md border border-zinc-200 dark:border-zinc-800/60 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                          +{study.tags.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Impact Highlights */}
                    <div className="border-t border-zinc-200 dark:border-zinc-800/60 pt-3 space-y-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-medium">
                        Key Impact
                      </span>
                      <ul className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                        {study.metrics.slice(0, 2).map((metric, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span className="line-clamp-2 leading-tight">
                              {metric}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>

                  <CardFooter className="p-6 pt-0 border-t border-zinc-200 dark:border-zinc-800/60 mt-auto">
                    <div className="flex w-full items-center justify-between text-xs font-semibold text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white transition-colors pt-3">
                      <span>Read Architecture Spec & PoC</span>
                      <ChevronRight className="h-4 w-4 text-zinc-500 group-hover:text-zinc-950 dark:text-zinc-400 dark:group-hover:text-white group-hover:translate-x-1.5 transition-transform duration-200" />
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
