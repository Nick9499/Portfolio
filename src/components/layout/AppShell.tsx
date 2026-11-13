"use client"

import * as React from "react"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { ThemeProvider } from "@/components/theme/ThemeProvider"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-200">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

