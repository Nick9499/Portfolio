"use client"

import * as React from "react"
import Link from "next/link"
import { SectionLink } from "./SectionLink"
import { FileDown, Mail, Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme/ThemeToggle"
import { BrandLogo } from "@/components/brand/BrandLogo"
import { useContactModal } from "@/components/contact/ContactModalProvider"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const { openContact } = useContactModal()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-rule bg-paper transition-colors duration-200">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-medium text-ink transition-opacity hover:opacity-85"
        >
          <BrandLogo size={26} />
          <span className="font-medium tracking-tight text-sm">
            Subhajit Sarkar
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-muted-ink">
          <SectionLink
            sectionId="case-studies"
            className="hover:text-ink transition-colors"
          >
            Case Studies
          </SectionLink>
          <SectionLink
            sectionId="projects"
            className="hover:text-ink transition-colors"
          >
            Projects
          </SectionLink>
          <SectionLink
            sectionId="experience"
            className="hover:text-ink transition-colors"
          >
            Experience
          </SectionLink>
          <SectionLink
            sectionId="skills"
            className="hover:text-ink transition-colors"
          >
            Architecture
          </SectionLink>
        </nav>

        {/* Operator Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openContact()}
            className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-ink-2 underline decoration-rule-2 underline-offset-4 hover:text-console-accent transition-colors px-1.5 cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5 text-cool" />
            <span>Contact</span>
          </button>

          <ThemeToggle />

          <a
            href="/Subhajit_Sarkar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="console-btn-primary hidden sm:inline-flex h-8 px-3 text-xs items-center gap-1.5 whitespace-nowrap"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden ml-0.5 rounded-[6px] border border-rule-2 bg-paper-2 p-2 text-ink-2 hover:bg-paper-3 hover:text-ink transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-rule bg-paper-2 px-4 sm:px-6 py-3 space-y-1">
          <SectionLink
            sectionId="case-studies"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-ink-2 hover:text-ink"
          >
            Case Studies
          </SectionLink>
          <SectionLink
            sectionId="projects"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-ink-2 hover:text-ink"
          >
            Projects
          </SectionLink>
          <SectionLink
            sectionId="experience"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-ink-2 hover:text-ink"
          >
            Experience
          </SectionLink>
          <SectionLink
            sectionId="skills"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-ink-2 hover:text-ink"
          >
            Architecture
          </SectionLink>
          <div className="pt-3 mt-1 border-t border-rule flex flex-col gap-2">
            <a
              href="/Subhajit_Sarkar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="console-btn-primary sm:hidden w-full h-10 px-3 text-xs inline-flex items-center justify-center gap-1.5"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Download Resume</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                openContact()
              }}
              className="console-btn-secondary w-full h-10 px-3.5 text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Mail className="h-3.5 w-3.5 text-cool" />
              <span>Contact</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
