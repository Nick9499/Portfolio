"use client"

import { motion } from "framer-motion"
import { SKILLS_MATRIX } from "@/data/portfolio-data"
import { AppWindow, Cpu, Smartphone, Users } from "lucide-react"

const MOTION_EASE = [0.16, 1, 0.3, 1] as const

export function TechArchitecture() {
  const categories = [
    {
      key: "frontend",
      title: "Core Frontend Architecture",
      icon: AppWindow,
      description: "Scalable SPAs, design tokens, and high-performance client rendering",
      skills: SKILLS_MATRIX.frontend,
      accentColor: "border-cyan-500/30 text-cyan-600 dark:text-cyan-400 bg-cyan-500/10",
    },
    {
      key: "mobileAndExtensions",
      title: "Mobile & Chrome Extensions",
      icon: Smartphone,
      description: "Manifest V3 browser extensions & cross-platform Flutter mobile ecosystems",
      skills: SKILLS_MATRIX.mobileAndExtensions,
      accentColor: "border-purple-500/30 text-purple-600 dark:text-purple-400 bg-purple-500/10",
    },
    {
      key: "architectureAndSystems",
      title: "System Design & Architecture",
      icon: Cpu,
      description: "HLD/LLD specifications, normalized state engines, and cache coherence",
      skills: SKILLS_MATRIX.architectureAndSystems,
      accentColor: "border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
    },
    {
      key: "leadership",
      title: "Engineering Leadership",
      icon: Users,
      description: "Team mentorship (7+ devs), PRD authoring, sprint velocity, and code standards",
      skills: SKILLS_MATRIX.leadership,
      accentColor: "border-amber-500/30 text-amber-600 dark:text-amber-400 bg-amber-500/10",
    },
  ]

  return (
    <section
      id="skills"
      className="py-24 border-t border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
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
            <span>TECHNICAL SPECIFICATION</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
            Skills & System Capabilities
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400 max-w-2xl text-sm sm:text-base leading-relaxed">
            Categorized competence matrix spanning distributed frontend infrastructure, multi-store mobile shipping, and engineering management.
          </p>
        </motion.div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, index) => {
            const Icon = cat.icon
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.12,
                  ease: MOTION_EASE,
                }}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.3, ease: MOTION_EASE },
                }}
                className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:shadow-none dark:hover:border-zinc-700 transition-all duration-200"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className={`p-2.5 rounded-lg border ${cat.accentColor}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-800 transition-all duration-200 cursor-default select-none hover:bg-black hover:text-white hover:border-black dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:bg-black dark:hover:text-white dark:hover:border-zinc-700 group/chip"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 group-hover/chip:bg-white dark:bg-zinc-600 dark:group-hover/chip:bg-white transition-colors" />
                      <span>{skill}</span>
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
