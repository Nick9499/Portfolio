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

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('portfolio-theme');var r=(t==='light'||t==='dark')?t:'dark';var d=document.documentElement;d.classList.remove('light','dark');d.classList.add(r);d.setAttribute('data-theme',r);}catch(e){var d=document.documentElement;d.classList.remove('light');d.classList.add('dark');d.setAttribute('data-theme','dark');}})();`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="dark scroll-smooth antialiased"
    >
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500&family=Atkinson+Hyperlegible+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-paper text-ink selection:bg-accent-soft selection:text-ink font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
