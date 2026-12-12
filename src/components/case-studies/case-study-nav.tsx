"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"

export interface SectionItem {
  id: string
  number: string
  title: string
  subtitle?: string
}

const DEFAULT_SECTIONS: SectionItem[] = [
  {
    id: "overview",
    number: "01",
    title: "Problem & Impact",
    subtitle: "Challenge, Solution & Impact",
  },
  {
    id: "architecture",
    number: "02",
    title: "HLD / LLD Architecture",
    subtitle: "Topology & System Design",
  },
  {
    id: "demo",
    number: "03",
    title: "Interactive PoC Sandbox",
    subtitle: "Live Functional Prototype",
  },
]

interface CaseStudyNavProps {
  sections?: SectionItem[]
  label?: string
}

export function CaseStudyNav({
  sections = DEFAULT_SECTIONS,
  label = "Spec Sections",
}: CaseStudyNavProps) {
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id ?? "overview")

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id)
        if (el) {
          const top = el.offsetTop
          if (scrollPosition >= top) {
            setActiveSection(sections[i].id)
            return
          }
        }
      }
      if (sections[0]) {
        setActiveSection(sections[0].id)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [sections])

  const scrollToSection = (id: string) => {
    setActiveSection(id)
    const el = document.getElementById(id)

    if (el) {
      const topOffset = 84
      const elementPosition = el.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - topOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <>
      {/* Mobile Sticky Quick Navigation (< lg) - Minimalistic Animated Underline */}
      <div className="lg:hidden sticky top-14 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 mb-6 backdrop-blur-md bg-white/85 dark:bg-zinc-950/85 border-b border-zinc-200/80 dark:border-zinc-800/80 transition-colors">
        <div className="flex items-center gap-5 overflow-x-auto no-scrollbar relative">
          {sections.map((sec) => {
            const isActive = activeSection === sec.id
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={`relative flex items-center gap-1.5 py-3 px-0.5 text-xs font-mono whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? "text-zinc-950 dark:text-zinc-100 font-bold"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                <span className={isActive ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-zinc-400"}>
                  {sec.number}.
                </span>
                <span>{sec.title}</span>
                {isActive && (
                  <motion.div
                    layoutId="caseStudyActiveMobileTab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-600 dark:bg-emerald-400"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Desktop Sticky Vertical Tabs Sidebar (>= lg) - Minimalistic One-Line with Animated Left Green Border */}
      <aside className="hidden lg:block w-64 shrink-0 select-none self-start sticky top-20">
        <div className="space-y-3">
          <div className="px-3 flex items-center justify-between font-mono text-[11px] text-zinc-500 uppercase tracking-wider">
            <span>{label}</span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
              {sections.length} Parts
            </span>
          </div>

          <nav className="space-y-1 relative" aria-label={label}>
            {sections.map((sec) => {
              const isActive = activeSection === sec.id

              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`relative w-full text-left py-2.5 px-3 transition-colors cursor-pointer group flex items-center justify-between rounded-r-lg ${
                    isActive
                      ? "text-zinc-950 dark:text-zinc-100 font-bold bg-emerald-500/5 dark:bg-emerald-500/10"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-100/40 dark:hover:bg-zinc-900/30"
                  }`}
                >
                  {/* Smooth sliding left green border indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="caseStudyActiveVerticalTab"
                      className="absolute left-0 top-0 bottom-0 w-[2px] bg-emerald-600 dark:bg-emerald-400 rounded-full"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}

                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span
                      className={`text-[11px] font-semibold ${
                        isActive
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-zinc-400 dark:text-zinc-600"
                      }`}
                    >
                      {sec.number}
                    </span>
                    <span className={isActive ? "text-zinc-950 dark:text-zinc-100 font-bold" : "text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200"}>
                      {sec.title}
                    </span>
                  </div>

                  <ChevronRight
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? "text-emerald-600 dark:text-emerald-400 translate-x-0.5 opacity-100"
                        : "text-zinc-400 opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              )
            })}
          </nav>
        </div>
      </aside>
    </>
  )
}
