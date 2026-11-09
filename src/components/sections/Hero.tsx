"use client"

import { motion } from "framer-motion"
import { PROFILE_DATA } from "@/data/portfolio-data"
import { Button } from "@/components/ui/button"
import { ChevronRight, FileDown, Mail, ShieldCheck } from "lucide-react"
import Link from "next/link"

const MOTION_EASE = [0.16, 1, 0.3, 1] as const

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-14 pb-16 md:pt-24 md:pb-28">
      {/* Background radial gradient glow with smooth fade-in */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
      >
        <div className="h-[400px] w-[600px] rounded-full bg-emerald-500/5 blur-[130px]" />
        <div className="h-[300px] w-[500px] rounded-full bg-cyan-500/5 blur-[150px]" />
      </motion.div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 max-w-3xl">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: MOTION_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-3.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-zinc-800 dark:text-zinc-200">
              Engineering Lead • 5+ Years Experience
            </span>
          </motion.div>

          {/* Main Title & Role */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: MOTION_EASE }}
              className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.15] break-words"
            >
              Architecting resilient frontend systems & leading high-impact teams.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: MOTION_EASE }}
              className="text-base sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl"
            >
              I&apos;m <span className="text-zinc-900 dark:text-zinc-100 font-semibold">{PROFILE_DATA.name}</span>, an Engineering Lead & Senior Frontend Engineer scaling web applications, Flutter mobile apps, and Chrome extension ecosystems across 4 platforms.
            </motion.p>
          </div>

          {/* NDA Note Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: MOTION_EASE }}
            className="flex items-start sm:items-center gap-2 rounded-lg border border-zinc-200/80 bg-zinc-100/70 p-3 sm:px-3.5 sm:py-2 text-xs text-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:text-zinc-400 leading-relaxed"
          >
            <ShieldCheck className="h-4 w-4 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              Work protected under enterprise NDA. Explored below through structured <strong>HLD/LLD architecture case studies</strong> and isolated interactive sandboxes.
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44, ease: MOTION_EASE }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 w-full sm:w-auto"
          >
            <Button
              size="lg"
              className="w-full sm:w-auto justify-center bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-semibold gap-2 shadow-sm hover:shadow transition-transform active:scale-95"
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
              className="w-full sm:w-auto justify-center font-medium gap-2 border-zinc-200 bg-white text-zinc-900 shadow-xs hover:bg-zinc-50 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white dark:hover:border-zinc-700 transition-all active:scale-95 group"
              asChild
            >
              <a
                href="/Subhajit_Sarkar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileDown className="h-4 w-4 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors" />
                <span>Download Resume</span>
              </a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto justify-center font-medium gap-2 border-zinc-200 bg-white text-zinc-900 shadow-xs hover:bg-zinc-50 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white dark:hover:border-zinc-700 transition-all active:scale-95 group"
              asChild
            >
              <a href={`mailto:${PROFILE_DATA.email}`}>
                <Mail className="h-4 w-4 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors" />
                <span>Contact Direct</span>
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
