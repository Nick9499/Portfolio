"use client"

import { motion } from "framer-motion"
import { SectionLink } from "@/components/layout/SectionLink"
import { PROFILE_DATA } from "@/data/portfolio-data"
import { mountReveal } from "@/lib/motion"
import { HairlineSystemFigure } from "@/components/visuals/HairlineSystemFigure"
import { ChevronRight, FileDown, ShieldCheck } from "lucide-react"

export function Hero() {
  return (
    <section className="pt-10 pb-10 md:pt-14 md:pb-12 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Console Stage Narrative & Operator Actions */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              {...mountReveal(0)}
              className="flex flex-wrap items-center gap-2 text-xs"
            >
              <span className="console-chip console-chip-amber">
                Engineering Lead
              </span>
              <span className="console-chip console-chip-cool console-measured">
                5+ yrs • 4 platforms
              </span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                {...mountReveal(0.06)}
                className="text-[1.875rem] sm:text-5xl font-medium tracking-[-0.03em] text-ink leading-[1.06]"
              >
                Architecting resilient frontend systems and leading multi-platform teams.
              </motion.h1>
              <motion.p
                {...mountReveal(0.12)}
                className="text-base sm:text-lg text-ink-2 leading-relaxed max-w-xl"
              >
                I&apos;m{" "}
                <span className="text-ink font-medium">
                  {PROFILE_DATA.name}
                </span>
                , scaling React web platforms, Flutter mobile apps, and Chrome extensions from HLD/LLD specs to release.
              </motion.p>
            </div>

            <motion.div
              {...mountReveal(0.18)}
              className="flex items-start sm:items-center gap-2.5 rounded-[8px] border border-rule bg-paper-3 px-3.5 py-2.5 text-xs text-muted-ink leading-relaxed"
            >
              <ShieldCheck className="h-4 w-4 text-cool shrink-0 mt-0.5 sm:mt-0" />
              <span>
                Enterprise work is under NDA and presented below via structured{" "}
                <span className="text-ink font-medium">
                  HLD/LLD case studies
                </span>{" "}
                and isolated sandboxes.
              </span>
            </motion.div>

            <motion.div
              {...mountReveal(0.24)}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <SectionLink
                sectionId="case-studies"
                href="#case-studies"
                className="console-btn-primary inline-flex h-11 sm:h-10 px-4 text-sm items-center gap-2 whitespace-nowrap"
              >
                <span>Explore Case Studies</span>
                <ChevronRight className="h-4 w-4" />
              </SectionLink>

              <a
                href="/Subhajit_Sarkar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="console-btn-secondary inline-flex h-11 sm:h-10 px-4 text-sm items-center gap-2 whitespace-nowrap"
              >
                <FileDown className="h-4 w-4 text-cool" />
                <span>Resume (PDF)</span>
              </a>

              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-flex items-center min-h-10 text-sm font-medium text-ink-2 underline decoration-rule-2 underline-offset-4 hover:text-console-accent transition-colors px-2"
              >
                Email directly
              </a>
            </motion.div>
          </div>

          {/* Right: Hairline Architecture Figure framed in Console Instrument Style */}
          <motion.div
            {...mountReveal(0.16)}
            className="lg:col-span-6"
          >
            <HairlineSystemFigure />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
