"use client"

import { motion } from "framer-motion"
import { PROFILE_DATA } from "@/data/portfolio-data"
import { scrollReveal } from "@/lib/motion"

export function MetricsBar() {
  return (
    <section className="pb-12 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="console-panels grid-cols-2 lg:grid-cols-4">
          {PROFILE_DATA.heroMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              {...scrollReveal(index * 0.05)}
              className="console-panel-cell px-4 py-4 sm:px-6 sm:py-6 flex flex-col justify-between"
            >
              <div className="console-measured text-xl sm:text-2xl font-normal tracking-[-0.03em] text-ink">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs font-medium text-muted-ink">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
