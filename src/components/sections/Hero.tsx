"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { PROFILE_DATA } from "@/data/portfolio-data"
import { mountReveal } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { HairlineSystemFigure } from "@/components/visuals/HairlineSystemFigure"
import { ChevronRight, FileDown, Mail, ShieldCheck } from "lucide-react"

export function Hero() {
  return (
    <section className="pt-14 pb-14 md:pt-20 md:pb-20 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Engineering Narrative & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              {...mountReveal(0)}
              className="font-mono text-xs text-emerald-700 dark:text-emerald-400"
            >
              Engineering Lead • 5+ Years Experience
            </motion.p>

            <div className="space-y-4">
              <motion.h1
                {...mountReveal(0.06)}
                className="text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.12]"
              >
                Architecting resilient frontend systems and leading multi-platform teams.
              </motion.h1>
              <motion.p
                {...mountReveal(0.12)}
                className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl"
              >
                I&apos;m{" "}
                <span className="text-zinc-950 dark:text-zinc-100 font-medium">
                  {PROFILE_DATA.name}
                </span>
                , an Engineering Lead and Senior Frontend Engineer scaling React web applications, Flutter mobile apps, and Chrome extensions across four platforms.
              </motion.p>
            </div>

            <motion.div
              {...mountReveal(0.18)}
              className="inline-flex items-start sm:items-center gap-2.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 leading-relaxed"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
              <span>
                Enterprise work is under NDA and presented below via structured{" "}
                <span className="text-zinc-900 dark:text-zinc-200 font-medium">
                  HLD/LLD case studies
                </span>{" "}
                and isolated sandboxes.
              </span>
            </motion.div>

            <motion.div
              {...mountReveal(0.24)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto justify-center bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-medium gap-2 transition-colors whitespace-nowrap"
                asChild
              >
                <Link href="#case-studies">
                  <span>Explore Case Studies</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto justify-center font-medium gap-2 border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:hover:text-white transition-colors whitespace-nowrap"
                asChild
              >
                <a
                  href="/Subhajit_Sarkar_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileDown className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                  <span>Resume (PDF)</span>
                </a>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto justify-center font-medium gap-2 border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:hover:text-white transition-colors whitespace-nowrap"
                asChild
              >
                <a href={`mailto:${PROFILE_DATA.email}`}>
                  <Mail className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                  <span>Email</span>
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Right: Hairline Pointer-Reactive Isometric Architecture Figure */}
          <motion.div
            {...mountReveal(0.16)}
            className="lg:col-span-5"
          >
            <HairlineSystemFigure />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
