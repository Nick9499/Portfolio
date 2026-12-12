"use client"

import { motion } from "framer-motion"
import { SKILLS_MATRIX } from "@/data/portfolio-data"
import { scrollReveal } from "@/lib/motion"
import { AppWindow, Cpu, Smartphone, Users } from "lucide-react"

export function TechArchitecture() {
  const categories = [
    {
      key: "frontend",
      title: "Core Frontend Architecture",
      icon: AppWindow,
      description: "Scalable SPAs, design tokens, and high-performance client rendering",
      skills: SKILLS_MATRIX.frontend,
    },
    {
      key: "mobileAndExtensions",
      title: "Mobile & Chrome Extensions",
      icon: Smartphone,
      description: "Manifest V3 browser extensions & cross-platform Flutter mobile ecosystems",
      skills: SKILLS_MATRIX.mobileAndExtensions,
    },
    {
      key: "architectureAndSystems",
      title: "System Design & Architecture",
      icon: Cpu,
      description: "HLD/LLD specifications, normalized state engines, and cache coherence",
      skills: SKILLS_MATRIX.architectureAndSystems,
    },
    {
      key: "leadership",
      title: "Engineering Leadership",
      icon: Users,
      description: "Team mentorship (7+ devs), PRD authoring, sprint velocity, and code standards",
      skills: SKILLS_MATRIX.leadership,
    },
  ]

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 border-t border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div {...scrollReveal(0)} className="space-y-2 mb-10">
          <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
            Technical Matrix
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Skills &amp; System Capabilities
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-sm leading-relaxed">
            Core technologies and architectural competencies across frontend platforms, mobile releases, and engineering management.
          </p>
        </motion.div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, index) => {
            const Icon = cat.icon
            return (
              <motion.div
                key={cat.key}
                {...scrollReveal(index * 0.06)}
                className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40 transition-colors duration-200"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 rounded-lg border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400 shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-100">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
