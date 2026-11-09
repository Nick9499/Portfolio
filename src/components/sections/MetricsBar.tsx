"use client"

import { PROFILE_DATA } from "@/data/portfolio-data"
import { motion } from "framer-motion"
import { Code, Users, Cpu, Layers } from "lucide-react"

const MOTION_EASE = [0.16, 1, 0.3, 1] as const

export function MetricsBar() {
  const icons = [Code, Users, Layers, Cpu]

  return (
    <section className="border-y border-zinc-200/80 bg-zinc-100/50 dark:border-zinc-800/80 dark:bg-zinc-950/60 py-6 sm:py-8 backdrop-blur-sm transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
          {PROFILE_DATA.heroMetrics.map((metric, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.12,
                  ease: MOTION_EASE,
                }}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.25, ease: "easeOut" },
                }}
                className="flex items-center gap-2.5 sm:gap-4 rounded-xl border border-zinc-200 bg-white/80 p-3 sm:p-4 shadow-sm transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800/60 dark:bg-zinc-900/30 dark:shadow-none dark:hover:border-zinc-700/80 dark:hover:bg-zinc-900/50"
              >
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-lg sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 truncate">
                    {metric.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-zinc-600 dark:text-zinc-400 leading-tight line-clamp-2">
                    {metric.label}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
