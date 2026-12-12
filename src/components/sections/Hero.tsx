"use client"

import { motion } from "framer-motion"
import { Badge as AstryxBadge } from "@astryxdesign/core/Badge"
import { Banner as AstryxBanner } from "@astryxdesign/core/Banner"
import { Button as AstryxButton } from "@astryxdesign/core/Button"
import { StatusDot as AstryxStatusDot } from "@astryxdesign/core/StatusDot"
import { PROFILE_DATA } from "@/data/portfolio-data"
import { mountReveal } from "@/lib/motion"
import { HairlineSystemFigure } from "@/components/visuals/HairlineSystemFigure"
import { ArrowUpRight, ChevronRight, FileDown, Mail, ShieldCheck } from "lucide-react"

export function Hero() {
  return (
    <section className="pt-14 pb-14 md:pt-20 md:pb-20 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Engineering Narrative & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              {...mountReveal(0)}
              className="flex flex-wrap items-center gap-2.5"
            >
              <AstryxStatusDot variant="success" label="Active Engineering Lead" isPulsing />
              <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                Engineering Lead • 5+ Years Experience
              </span>
              <AstryxBadge variant="neutral" label="Meta Astryx Preview" />
            </motion.div>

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

            <motion.div {...mountReveal(0.18)}>
              <AstryxBanner
                status="info"
                container="card"
                collapsible={false}
                icon={<ShieldCheck className="h-4 w-4" />}
                title="NDA-Protected Enterprise Systems"
                description={
                  <span>
                    Enterprise work is under NDA and presented below via structured{" "}
                    <span className="font-medium">HLD/LLD case studies</span> and isolated sandboxes.
                  </span>
                }
                endContent={
                  <AstryxButton
                    size="sm"
                    variant="secondary"
                    label="Inspect Astryx Lab"
                    href="/astryx"
                    endContent={<ArrowUpRight className="h-3.5 w-3.5" />}
                  />
                }
              />
            </motion.div>

            <motion.div
              {...mountReveal(0.24)}
              className="flex flex-wrap items-center gap-2.5 pt-2"
            >
              <AstryxButton
                size="lg"
                variant="primary"
                label="Explore Case Studies"
                href="#case-studies"
                endContent={<ChevronRight className="h-4 w-4" />}
              />

              <AstryxButton
                size="lg"
                variant="secondary"
                label="Resume (PDF)"
                icon={<FileDown className="h-4 w-4" />}
                href="/Subhajit_Sarkar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              />

              <AstryxButton
                size="lg"
                variant="ghost"
                label="Email"
                icon={<Mail className="h-4 w-4" />}
                href={`mailto:${PROFILE_DATA.email}`}
              />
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
