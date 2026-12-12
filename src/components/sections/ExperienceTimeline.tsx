"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { EXPERIENCE_DATA } from "@/data/portfolio-data"
import { MOTION_EASE, scrollReveal } from "@/lib/motion"
import { BriefcaseBusiness, Calendar, ChevronDown, MapPin } from "lucide-react"

export function ExperienceTimeline() {
  const [expandedMap, setExpandedMap] = React.useState<Record<number, boolean>>({})

  const toggleExpand = (index: number) => {
    setExpandedMap((prev) => ({
      ...prev,
      [index]: !prev[index],
    }))
  }

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/40 dark:bg-zinc-950/40 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div {...scrollReveal(0)} className="space-y-2 mb-10">
          <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
            Career History
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Engineering Leadership &amp; Experience
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-sm leading-relaxed">
            Directing engineering teams, authoring HLD/LLD specifications, and shipping multi-platform releases across web, mobile, and browser extensions.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-3 sm:ml-6 space-y-5">
          {EXPERIENCE_DATA.map((exp, index) => {
            const isExpanded = Boolean(expandedMap[index])

            return (
              <motion.div
                key={exp.company}
                {...scrollReveal(index * 0.06)}
                className="relative pl-5 sm:pl-8"
              >
                {/* Timeline node */}
                <span className="absolute -left-3 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-200 bg-white text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                  <BriefcaseBusiness className="h-3 w-3" />
                </span>

                <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleExpand(index)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-xl"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-100">
                        {exp.company}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-400 mt-0.5">
                        {exp.role}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
                        {exp.period}
                      </span>
                      <span className="text-zinc-300 dark:text-zinc-700">•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
                        {exp.location}
                      </span>
                      <span className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 pl-1">
                        <span className="text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                          {exp.highlights.length} highlights
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-emerald-600 dark:text-emerald-400" : ""
                          }`}
                        />
                      </span>
                    </div>
                  </button>

                  {/* Collapsible Highlights */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                        className="overflow-hidden"
                      >
                        <ul className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 space-y-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                          {exp.highlights.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600/70 dark:bg-emerald-400/70 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
