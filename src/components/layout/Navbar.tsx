"use client"

import * as React from "react"
import Link from "next/link"
import { Button as AstryxButton } from "@astryxdesign/core/Button"
import { Badge as AstryxBadge } from "@astryxdesign/core/Badge"
import { FileDown, Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme/ThemeToggle"
import { BrandLogo } from "@/components/brand/BrandLogo"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/60 bg-white/75 dark:border-zinc-800/60 dark:bg-zinc-950/75 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-medium text-sm text-zinc-900 dark:text-zinc-100 transition-opacity hover:opacity-85"
        >
          <BrandLogo size={28} />
          <span className="font-semibold tracking-tight text-sm">
            Subhajit Sarkar
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <Link
            href="/#case-studies"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Case Studies
          </Link>
          <Link
            href="/#projects"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Projects
          </Link>
          <Link
            href="/#experience"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Experience
          </Link>
          <Link
            href="/#skills"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Architecture
          </Link>
          <Link
            href="/astryx"
            className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <span>Astryx UI</span>
            <AstryxBadge variant="neutral" label="v0.7" />
          </Link>
        </nav>

        {/* Minimal Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Single clean Resume CTA (desktop & tablet) */}
          <div className="hidden sm:inline-flex ml-1">
            <AstryxButton
              size="sm"
              variant="primary"
              label="Resume"
              icon={<FileDown className="h-3.5 w-3.5" />}
              href="/Subhajit_Sarkar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            />
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden ml-0.5 rounded-md p-1.5 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-zinc-200 bg-white/95 dark:border-zinc-800 dark:bg-zinc-950/95 backdrop-blur-md px-4 py-3 space-y-2.5 animate-in slide-in-from-top-2 duration-200">
          <Link
            href="/#case-studies"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
          >
            Case Studies
          </Link>
          <Link
            href="/#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
          >
            Projects
          </Link>
          <Link
            href="/#experience"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
          >
            Experience
          </Link>
          <Link
            href="/#skills"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
          >
            Architecture
          </Link>
          <Link
            href="/astryx"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-1 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
          >
            <span>Astryx UI Lab</span>
            <AstryxBadge variant="neutral" label="v0.7" />
          </Link>
          <div className="pt-2.5 border-t border-zinc-200 dark:border-zinc-800 flex gap-2">
            <AstryxButton
              size="sm"
              variant="primary"
              width="100%"
              label="Download Resume"
              icon={<FileDown className="h-3.5 w-3.5" />}
              href="/Subhajit_Sarkar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            />
            <AstryxButton
              size="sm"
              variant="secondary"
              label="Contact"
              href="mailto:sarkarsubhajit9499@gmail.com"
            />
          </div>
        </div>
      )}
    </header>
  )
}
