"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Command, FileDown, Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme/ThemeToggle"

interface NavbarProps {
  onOpenCommand: () => void
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/60 bg-white/75 dark:border-zinc-800/60 dark:bg-zinc-950/75 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-medium text-sm text-zinc-900 dark:text-zinc-100 transition-opacity hover:opacity-85"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-300 bg-zinc-100 font-mono text-xs font-bold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
            SS
          </span>
          <span className="font-semibold tracking-tight text-sm">
            Subhajit Sarkar
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <Link
            href="/#case-studies"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Case Studies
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
        </nav>

        {/* Minimal Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Quick Actions (⌘K) Trigger */}
          <button
            onClick={onOpenCommand}
            className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-900 transition-all focus:outline-none"
            title="Quick Actions (⌘K)"
          >
            <Command className="h-3.5 w-3.5" />
            <kbd className="hidden sm:inline-block rounded border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 px-1 py-0.2 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
              ⌘K
            </kbd>
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Single clean Resume CTA (desktop & tablet) */}
          <Button
            size="sm"
            asChild
            className="hidden sm:inline-flex h-8 px-3 text-xs bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-medium rounded-lg ml-1"
          >
            <a
              href="/Subhajit_Sarkar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1"
            >
              <FileDown className="h-3 w-3" />
              <span>Resume</span>
            </a>
          </Button>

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
          <div className="pt-2.5 border-t border-zinc-200 dark:border-zinc-800 flex gap-2">
            <Button
              size="sm"
              asChild
              className="flex-1 h-8 text-xs bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-medium rounded-lg"
            >
              <a
                href="/Subhajit_Sarkar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </a>
            </Button>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="h-8 text-xs border-zinc-200 bg-white text-zinc-900 shadow-xs hover:bg-zinc-50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <a href="mailto:sarkarsubhajit9499@gmail.com">Contact</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
