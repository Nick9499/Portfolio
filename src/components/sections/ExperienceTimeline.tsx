"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { EXPERIENCE_DATA } from "@/data/portfolio-data"
import { MOTION_EASE, scrollReveal } from "@/lib/motion"
import { Calendar, ChevronDown, MapPin } from "lucide-react"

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
      className="scroll-mt-14 py-14 sm:py-16 border-t border-rule transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div {...scrollReveal(0)} className="space-y-2 mb-8">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink leading-[1.08]">
            Engineering Leadership &amp; Experience
          </h2>
          <p className="text-ink-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Directing engineering teams, authoring HLD/LLD specifications, and shipping multi-platform releases across web, mobile, and browser extensions.
          </p>
        </motion.div>

        {/* Console Signature Audit Trail (single cut surface with 1px seams) */}
        <div className="console-panels grid-cols-1">
          {EXPERIENCE_DATA.map((exp, index) => {
            const isExpanded = Boolean(expandedMap[index])

            return (
              <motion.div
                key={exp.company}
                {...scrollReveal(index * 0.06)}
                className="console-panel-cell"
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(index)}
                  aria-expanded={isExpanded}
                  className="w-full text-left px-4 py-4 sm:px-6 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 cursor-pointer hover:bg-paper transition-colors duration-200"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <span className="console-measured text-xs text-cool pt-1 shrink-0">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-medium text-ink">
                        {exp.company}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-console-accent mt-0.5">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs console-measured text-cool pl-7 sm:pl-0">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-muted-ink" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-muted-ink">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                    <span className="console-chip">
                      {exp.highlights.length} entries
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted-ink transition-transform duration-200 ${
                        isExpanded ? "rotate-180 text-console-accent" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Collapsible Console Log Well */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: MOTION_EASE }}
                      className="overflow-hidden console-well border-t border-rule"
                    >
                      <div className="p-3.5 sm:p-5 sm:pl-14">
                        <div
                          className={`console-panels grid-cols-1 ${
                            exp.highlights.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
                          }`}
                        >
                          {exp.highlights.map((item, i) => (
                            <div
                              key={item.title}
                              className="console-panel-cell p-3.5 sm:p-4 space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="console-measured text-[11px] text-cool shrink-0">
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  <h4 className="text-xs sm:text-sm font-medium text-ink truncate">
                                    {item.title}
                                  </h4>
                                </div>
                                <span className="console-chip console-chip-cool console-measured shrink-0">
                                  {item.badge}
                                </span>
                              </div>
                              <p className="text-xs text-ink-2 leading-relaxed">
                                {item.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
