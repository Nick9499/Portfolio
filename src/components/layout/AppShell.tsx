"use client"

import * as React from "react"
import Link from "next/link"
import { Theme as AstryxTheme } from "@astryxdesign/core/theme"
import { LinkProvider } from "@astryxdesign/core/Link"
import { neutralTheme } from "@astryxdesign/theme-neutral/built"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { ThemeProvider, useTheme } from "@/components/theme/ThemeProvider"

function AstryxBridge({ children }: { children: React.ReactNode }) {
  const { resolvedTheme, hydrated } = useTheme()

  return (
    <AstryxTheme theme={neutralTheme} mode={hydrated ? resolvedTheme : "system"}>
      <LinkProvider component={Link}>{children}</LinkProvider>
    </AstryxTheme>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <AstryxBridge>
        <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-200">
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </div>
      </AstryxBridge>
    </ThemeProvider>
  )
}

