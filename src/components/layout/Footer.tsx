import Link from "next/link"
import { PROFILE_DATA } from "@/data/portfolio-data"
import { Mail, Phone, MapPin, Terminal } from "lucide-react"
import { BrandLogo } from "@/components/brand/BrandLogo"

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800/80 dark:bg-zinc-950 dark:text-zinc-400 py-10 sm:py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-zinc-200 dark:border-zinc-800/60">
          <div className="sm:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <BrandLogo size={22} />
              <span className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">
                {PROFILE_DATA.name}
              </span>
              <span className="text-xs text-zinc-400 dark:text-zinc-500">•</span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                {PROFILE_DATA.title}
              </span>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
              Architecting high-performance web systems, scalable Chrome extension ecosystems, and cross-platform Flutter applications.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono pt-1">
              <MapPin className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
              <span>{PROFILE_DATA.location}</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-medium text-zinc-900 dark:text-zinc-200 font-mono mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#case-studies"
                  className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/#projects"
                  className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  Personal Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/#experience"
                  className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  Experience Timeline
                </Link>
              </li>
              <li>
                <Link
                  href="/#skills"
                  className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  Technical Matrix
                </Link>
              </li>
              <li>
                <Link
                  href="/astryx"
                  className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  Astryx UI Lab
                </Link>
              </li>
              <li>
                <a
                  href="/Subhajit_Sarkar_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium text-zinc-900 dark:text-zinc-200 font-mono mb-3">
              Connect
            </h4>
            <ul className="space-y-2 font-mono text-xs">
              <li>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="flex items-center gap-2 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                  <span className="break-all sm:break-normal">{PROFILE_DATA.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PROFILE_DATA.phone}`}
                  className="flex items-center gap-2 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                  <span>{PROFILE_DATA.phone}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Terminal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              Next.js App Router • Astryx UI (StyleX) • ReactFlow
            </span>
          </div>
          <div>
            © 2026 {PROFILE_DATA.name}
          </div>
        </div>
      </div>
    </footer>
  )
}
