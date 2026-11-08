"use client"

import * as React from "react"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { CommandMenu } from "./CommandMenu"
import { ThemeProvider } from "@/components/theme/ThemeProvider"

export function AppShell({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = React.useState(false)

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-200">
        <Navbar onOpenCommand={() => setCommandOpen(true)} />
        <main className="flex-1">{children}</main>
        <Footer />
        <CommandMenu open={commandOpen} setOpen={setCommandOpen} />
      </div>
    </ThemeProvider>
  )
}
