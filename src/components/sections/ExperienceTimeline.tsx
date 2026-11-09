"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { EXPERIENCE_DATA } from "@/data/portfolio-data"
import { BriefcaseBusiness, Calendar, ChevronDown, ChevronUp, MapPin } from "lucide-react"

const MOTION_EASE = [0.16, 1, 0.3, 1] as const

export function ExperienceTimeline() {
  const [expandedIndex, setExpandedIndex] = React.useState<number | null>(0)

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  return (
    <section
      id="experience"
      className="py-24 border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/40 dark:bg-zinc-950/40 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: MOTION_EASE }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400 mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>CAREER TRAJECTORY</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
            Engineering Leadership & Experience
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400 max-w-2xl text-sm sm:text-base leading-relaxed">
            Track record directing engineering squads, driving HLD/LLD architectural initiatives, and shipping across multi-platform release cycles.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l border-zinc-300 dark:border-zinc-800 ml-3 sm:ml-6 space-y-8 sm:space-y-10">
          {EXPERIENCE_DATA.map((exp, index) => {
            const isExpanded = expandedIndex === index

            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.16,
                  ease: MOTION_EASE,
                }}
                className="relative pl-5 sm:pl-8"
              >
                {/* Timeline node */}
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.16 + 0.1, ease: MOTION_EASE }}
                  className="absolute -left-3 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-300 bg-white text-emerald-600 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-emerald-400"
                >
                  <BriefcaseBusiness className="h-3 w-3" />
                </motion.span>

                <motion.div
                  whileHover={{ y: -3, transition: { duration: 0.25, ease: MOTION_EASE } }}
                  className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-6 shadow-sm hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:shadow-none dark:hover:border-zinc-700 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-200 dark:border-zinc-800/60">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
                        {exp.company}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
                        {exp.role}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
                        {exp.period}
                      </span>
                      <span className="text-zinc-400 dark:text-zinc-600">•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Highlights list */}
                  <div className="mt-4 space-y-2.5">
                    {exp.highlights.slice(0, 3).map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                      >
                        <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs mt-0.5 sm:mt-1">
                          ▹
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}

                    <AnimatePresence initial={false}>
                      {isExpanded && exp.highlights.length > 3 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.45, ease: MOTION_EASE }}
                          className="space-y-2.5 overflow-hidden pt-0.5"
                        >
                          {exp.highlights.slice(3).map((item, i) => (
                            <div
                              key={i + 3}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                            >
                              <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs mt-0.5 sm:mt-1">
                                ▹
                              </span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Toggle expand */}
                  {exp.highlights.length > 3 && (
                    <button
                      onClick={() => toggleExpand(index)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors focus:outline-none cursor-pointer"
                    >
                      <span>
                        {isExpanded
                          ? "Collapse highlights"
                          : `View all ${exp.highlights.length} achievements`}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
