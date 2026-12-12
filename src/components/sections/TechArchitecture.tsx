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
      className="scroll-mt-14 py-14 sm:py-16 border-t border-rule transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div {...scrollReveal(0)} className="space-y-2 mb-8">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink leading-[1.08]">
            Skills &amp; System Capabilities
          </h2>
          <p className="text-ink-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Core technologies and architectural competencies across frontend platforms, mobile releases, and engineering management.
          </p>
        </motion.div>

        {/* Console Unified 2x2 Capability Matrix */}
        <div className="console-panels grid-cols-1 md:grid-cols-2">
          {categories.map((cat, index) => {
            const Icon = cat.icon
            return (
              <motion.div
                key={cat.key}
                {...scrollReveal(index * 0.06)}
                className="console-panel-cell p-4 sm:p-6"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 rounded-[6px] border border-rule bg-paper-3 text-cool shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-ink">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-muted-ink mt-0.5">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="console-chip console-measured"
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
