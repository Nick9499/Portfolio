import { SectionLink } from "./SectionLink"
import { PROFILE_DATA } from "@/data/portfolio-data"
import { Mail, Phone, MapPin, Terminal } from "lucide-react"
import { BrandLogo } from "@/components/brand/BrandLogo"
import { OpenContactButton } from "@/components/contact/ContactModalProvider"

export function Footer() {
  return (
    <footer className="border-t border-rule bg-paper-3 text-muted-ink pt-10 pb-6 sm:pt-12 sm:pb-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-rule">
          <div className="sm:col-span-2 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <BrandLogo size={22} />
              <span className="text-sm font-medium text-ink">
                {PROFILE_DATA.name}
              </span>
              <span className="text-xs font-medium text-console-accent">
                {PROFILE_DATA.title}
              </span>
            </div>
            <p className="text-sm text-ink-2 max-w-md leading-relaxed">
              Architecting high-performance web systems, scalable Chrome extension ecosystems, and cross-platform Flutter applications.
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-ink pt-1">
              <MapPin className="h-3.5 w-3.5 text-cool shrink-0" />
              <span>{PROFILE_DATA.location}</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-medium text-ink mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-ink-2">
              <li>
                <SectionLink
                  sectionId="case-studies"
                  className="hover:text-console-accent transition-colors"
                >
                  Case Studies
                </SectionLink>
              </li>
              <li>
                <SectionLink
                  sectionId="projects"
                  className="hover:text-console-accent transition-colors"
                >
                  Personal Projects
                </SectionLink>
              </li>
              <li>
                <SectionLink
                  sectionId="experience"
                  className="hover:text-console-accent transition-colors"
                >
                  Experience Timeline
                </SectionLink>
              </li>
              <li>
                <SectionLink
                  sectionId="skills"
                  className="hover:text-console-accent transition-colors"
                >
                  Technical Matrix
                </SectionLink>
              </li>
              <li>
                <a
                  href="/Subhajit_Sarkar_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-console-accent transition-colors"
                >
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium text-ink mb-3">
              Direct contact
            </h4>
            <ul className="space-y-2.5 console-measured text-xs">
              <li>
                <OpenContactButton
                  ariaLabel={`Send email to ${PROFILE_DATA.email}`}
                  className="flex items-center gap-2 text-left text-ink underline decoration-rule-2 underline-offset-4 hover:text-console-accent transition-colors cursor-pointer"
                >
                  <Mail className="h-3.5 w-3.5 text-console-accent shrink-0" />
                  <span className="break-all sm:break-normal">{PROFILE_DATA.email}</span>
                </OpenContactButton>
              </li>
              <li>
                <a
                  href={`tel:${PROFILE_DATA.phone}`}
                  className="flex items-center gap-2 text-cool underline decoration-rule-2 underline-offset-4 hover:text-console-accent transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-cool shrink-0" />
                  <span>{PROFILE_DATA.phone}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Colophon */}
        <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-xs text-muted-ink text-center sm:text-left">
          <div className="console-measured flex items-center justify-center sm:justify-start gap-2">
            <Terminal className="h-3.5 w-3.5 text-cool shrink-0" />
            <span>
              Next.js / Console System / ReactFlow
            </span>
          </div>
          <div className="console-measured">
            © 2026 {PROFILE_DATA.name}
          </div>
        </div>
      </div>
    </footer>
  )
}
