"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Command, FileDown, Mail, Menu, X } from "lucide-react"

interface NavbarProps {
  onOpenCommand: () => void
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 font-mono text-sm font-bold text-zinc-100 group-hover:border-zinc-500 group-hover:bg-zinc-800 transition-all">
            SS
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-zinc-100 group-hover:text-white transition-colors">
                Subhajit Sarkar
              </span>
              <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20">
                Available
              </span>
            </div>
            <span className="text-xs text-zinc-400">
              Engineering Lead & Senior Frontend
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
          <Link
            href="/#case-studies"
            className="hover:text-zinc-100 transition-colors"
          >
            Case Studies
          </Link>
          <Link
            href="/#experience"
            className="hover:text-zinc-100 transition-colors"
          >
            Experience
          </Link>
          <Link
            href="/#skills"
            className="hover:text-zinc-100 transition-colors"
          >
            Tech Architecture
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Cmd + K trigger */}
          <button
            onClick={onOpenCommand}
            className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 transition-all focus:outline-none"
          >
            <Command className="h-3.5 w-3.5 text-zinc-400" />
            <span className="hidden lg:inline">Quick Actions</span>
            <kbd className="pointer-events-none rounded border border-zinc-700/60 bg-zinc-800/80 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
              ⌘K
            </kbd>
          </button>

          <Button
            variant="outline"
            size="sm"
            asChild
            className="border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 hover:text-white"
          >
            <a
              href="mailto:sarkarsubhajit9499@gmail.com"
              className="flex items-center gap-1.5"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </a>
          </Button>

          <Button
            size="sm"
            asChild
            className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200 font-medium"
          >
            <a
              href="/Subhajit_Sarkar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenCommand}
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:text-zinc-100"
            aria-label="Search"
          >
            <Command className="h-4 w-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:text-zinc-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-zinc-800 bg-zinc-950 px-4 py-4 space-y-3">
          <Link
            href="/#case-studies"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-zinc-300 hover:text-white"
          >
            Case Studies
          </Link>
          <Link
            href="/#experience"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-zinc-300 hover:text-white"
          >
            Experience
          </Link>
          <Link
            href="/#skills"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-zinc-300 hover:text-white"
          >
            Tech Architecture
          </Link>
          <div className="pt-3 border-t border-zinc-800 flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="w-full border-zinc-800 bg-zinc-900 text-zinc-200"
              asChild
            >
              <a href="mailto:sarkarsubhajit9499@gmail.com">Contact</a>
            </Button>
            <Button
              size="sm"
              className="w-full bg-zinc-100 text-zinc-950"
              asChild
            >
              <a
                href="/Subhajit_Sarkar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
