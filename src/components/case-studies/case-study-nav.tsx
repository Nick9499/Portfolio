"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"

export interface SectionItem {
  id: string
  number: string
  title: string
  shortTitle?: string
  subtitle?: string
}

const DEFAULT_SECTIONS: SectionItem[] = [
  {
    id: "overview",
    number: "01",
    title: "Problem & Impact",
    shortTitle: "Overview",
    subtitle: "Challenge, Solution & Impact",
  },
  {
    id: "architecture",
    number: "02",
    title: "HLD / LLD Architecture",
    shortTitle: "Architecture",
    subtitle: "Topology & System Design",
  },
  {
    id: "demo",
    number: "03",
    title: "Interactive PoC Sandbox",
    shortTitle: "Sandbox",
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
      const topOffset = window.innerWidth < 1024 ? 112 : 84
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
      {/* Mobile Sticky Quick Navigation (< lg) - Console Animated Underline */}
      <div className="lg:hidden self-stretch sticky top-14 z-30 -mx-4 sm:-mx-6 px-3 sm:px-6 mb-6 bg-paper-2 border-b border-rule transition-colors">
        <div className="grid grid-cols-3 sm:flex sm:items-center sm:gap-5 w-full relative">
          {sections.map((sec) => {
            const isActive = activeSection === sec.id
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={`relative flex items-center justify-center sm:justify-start gap-1 sm:gap-1.5 py-3 px-1 sm:px-0.5 text-[11px] sm:text-xs whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? "text-ink font-medium"
                    : "text-muted-ink hover:text-ink"
                }`}
              >
                <span className={`console-measured ${isActive ? "text-console-accent font-medium" : "text-cool"}`}>
                  {sec.number}.
                </span>
                <span className="sm:hidden truncate">{sec.shortTitle ?? sec.title}</span>
                <span className="hidden sm:inline">{sec.title}</span>
                {isActive && (
                  <motion.div
                    layoutId="caseStudyActiveMobileTab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-console-accent"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Desktop Sticky Vertical Tabs Sidebar (>= lg) - Console Audit Spine */}
      <aside className="hidden lg:block w-64 shrink-0 select-none self-start sticky top-20">
        <div className="space-y-3">
          <div className="px-3 flex items-center justify-between text-xs text-muted-ink">
            <span className="font-medium">{label}</span>
            <span className="console-measured text-[11px] text-cool">
              {sections.length} parts
            </span>
          </div>

          <nav className="console-panels grid-cols-1 relative" aria-label={label}>
            {sections.map((sec) => {
              const isActive = activeSection === sec.id

              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`relative w-full text-left py-3 px-3.5 transition-colors cursor-pointer group flex items-center justify-between ${
                    isActive
                      ? "bg-accent-soft text-ink font-medium"
                      : "bg-paper-2 text-muted-ink hover:text-ink hover:bg-paper"
                  }`}
                >
                  {/* Smooth sliding left amber border indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="caseStudyActiveVerticalTab"
                      className="absolute left-0 top-0 bottom-0 w-[2px] bg-console-accent"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}

                  <div className="flex items-center gap-2.5 text-xs">
                    <span
                      className={`console-measured text-[11px] font-medium ${
                        isActive ? "text-console-accent" : "text-cool"
                      }`}
                    >
                      {sec.number}
                    </span>
                    <span className={isActive ? "text-ink font-medium" : "text-ink-2 group-hover:text-ink"}>
                      {sec.title}
                    </span>
                  </div>

                  <ChevronRight
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? "text-console-accent translate-x-0.5 opacity-100"
                        : "text-muted-ink opacity-0 group-hover:opacity-100"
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
