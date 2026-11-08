"use client"

import * as React from "react"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { CommandMenu } from "./CommandMenu"

export function AppShell({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <main className="flex-1">{children}</main>
      <Footer />
      <CommandMenu open={commandOpen} setOpen={setCommandOpen} />
    </div>
  )
}
