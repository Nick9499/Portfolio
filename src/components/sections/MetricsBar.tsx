"use client"

import { PROFILE_DATA } from "@/data/portfolio-data"
import { motion } from "framer-motion"
import { Code, Users, Cpu, Layers } from "lucide-react"

export function MetricsBar() {
  const icons = [Code, Users, Layers, Cpu]

  return (
    <section className="border-y border-zinc-800/80 bg-zinc-950/60 py-8 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {PROFILE_DATA.heroMetrics.map((metric, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: index * 0.05 }}
                className="flex items-center gap-4 rounded-xl border border-zinc-800/60 bg-zinc-900/30 p-4 transition-all hover:border-zinc-700/80 hover:bg-zinc-900/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300">
                  <Icon className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold tracking-tight text-zinc-100">
                    {metric.value}
                  </div>
                  <div className="text-xs font-medium text-zinc-400">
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
