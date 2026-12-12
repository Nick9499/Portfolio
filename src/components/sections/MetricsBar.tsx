"use client"

import { motion } from "framer-motion"
import { PROFILE_DATA } from "@/data/portfolio-data"
import { scrollReveal } from "@/lib/motion"

export function MetricsBar() {
  return (
    <section className="border-y border-zinc-200 bg-white dark:border-zinc-800/80 dark:bg-zinc-950 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800/80">
          {PROFILE_DATA.heroMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              {...scrollReveal(index * 0.05)}
              className={`py-5 sm:py-6 ${
                index % 2 === 1 ? "pl-4 sm:pl-6 lg:pl-8" : "pr-4 lg:pr-6"
              } ${index > 0 ? "lg:pl-8" : ""}`}
            >
              <div className="font-mono text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-zinc-950 dark:text-zinc-50">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
