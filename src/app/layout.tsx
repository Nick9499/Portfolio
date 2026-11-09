import type { Metadata } from "next"
import "./globals.css"
import { AppShell } from "@/components/layout/AppShell"

export const metadata: Metadata = {
  title: "Subhajit Sarkar — Engineering Lead & Senior Frontend Architect",
  description:
    "Engineering Lead & Senior Frontend Engineer with 5+ years of experience architecting web, mobile (Flutter), and Chrome extension ecosystems. Leading cross-functional teams from HLD/LLD to production delivery.",
  keywords: [
    "Subhajit Sarkar",
    "Engineering Lead",
    "Senior Frontend Engineer",
    "Frontend Architect",
    "React.js",
    "Flutter",
    "Chrome Extensions",
    "Design Systems",
    "TanStack Query",
    "System Design",
  ],
  authors: [{ name: "Subhajit Sarkar" }],
  openGraph: {
    title: "Subhajit Sarkar — Engineering Lead & Senior Frontend Architect",
    description:
      "5+ years scaling web platforms, Chrome extensions, and Flutter mobile apps. Explore interactive architecture case studies.",
    type: "website",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/icon.svg",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className="dark scroll-smooth antialiased"
    >
      <body className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/25 selection:text-emerald-300 font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
