"use client"

import * as React from "react"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { BackToTopButton } from "./BackToTopButton"
import { ThemeProvider } from "@/components/theme/ThemeProvider"
import { ContactModalProvider } from "@/components/contact/ContactModalProvider"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ContactModalProvider>
        <div className="min-h-screen bg-paper text-ink flex flex-col font-sans transition-colors duration-200">
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
          <BackToTopButton />
        </div>
      </ContactModalProvider>
    </ThemeProvider>
  )
}

