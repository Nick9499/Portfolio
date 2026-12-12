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

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('portfolio-theme');var r=(t==='light'||t==='dark')?t:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var d=document.documentElement;d.classList.remove('light','dark');d.classList.add(r);d.setAttribute('data-theme',r);}catch(e){}})();`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="scroll-smooth antialiased"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 selection:bg-emerald-500/25 selection:text-emerald-700 dark:selection:text-emerald-300 font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
