"use client"

import { motion } from "framer-motion"
import { PROFILE_DATA } from "@/data/portfolio-data"
import { Button } from "@/components/ui/button"
import { ChevronRight, FileDown, Mail, ShieldCheck } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
      {/* Background radial gradient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-[400px] w-[600px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="h-[300px] w-[500px] rounded-full bg-cyan-500/5 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start gap-6 max-w-3xl"
        >
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-3.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-zinc-800 dark:text-zinc-200">
              Engineering Lead • 5+ Years Experience
            </span>
            <span className="text-zinc-300 dark:text-zinc-600">|</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">Remote Ready</span>
          </div>

          {/* Main Title & Role */}
          <div className="space-y-3">
            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-zinc-100 leading-[1.1]">
              Architecting resilient frontend systems & leading high-impact teams.
            </h1>
            <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              I&apos;m <span className="text-zinc-900 dark:text-zinc-100 font-semibold">{PROFILE_DATA.name}</span>, an Engineering Lead & Senior Frontend Engineer scaling web applications, Flutter mobile apps, and Chrome extension ecosystems across 4 platforms.
            </p>
          </div>

          {/* NDA Note Pill */}
          <div className="flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-zinc-100/70 px-3 py-2 text-xs text-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:text-zinc-400">
            <ShieldCheck className="h-4 w-4 text-amber-500 dark:text-amber-400 shrink-0" />
            <span>
              Work protected under enterprise NDA. Explored below through structured <strong>HLD/LLD architecture case studies</strong> and isolated interactive sandboxes.
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              size="lg"
              className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-semibold gap-2 shadow-lg shadow-zinc-900/10 dark:shadow-zinc-900/40"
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
              className="border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white gap-2"
              asChild
            >
              <a
                href="/Subhajit_Sarkar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </Button>

            <Button
              variant="ghost"
              size="lg"
              className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 gap-2"
              asChild
            >
              <a href={`mailto:${PROFILE_DATA.email}`}>
                <Mail className="h-4 w-4" />
                <span>Contact Direct</span>
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
