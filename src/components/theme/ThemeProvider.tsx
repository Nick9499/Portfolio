"use client"

import * as React from "react"

type Theme = "dark" | "light" | "system"

interface ThemeContextType {
  theme: Theme
  resolvedTheme: "dark" | "light"
  hydrated: boolean
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const STORAGE_KEY = "portfolio-theme"

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined)

function resolveSystemTheme(): "dark" | "light" {
  if (typeof window === "undefined") return "dark"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function applyThemeClass(resolved: "dark" | "light") {
  const root = document.documentElement
  if (resolved === "dark") {
    root.classList.add("dark")
    root.classList.remove("light")
  } else {
    root.classList.remove("dark")
    root.classList.add("light")
  }
  root.setAttribute("data-theme", resolved)
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>("system")
  const [resolvedTheme, setResolvedTheme] = React.useState<"dark" | "light">("dark")
  const [hydrated, setHydrated] = React.useState(false)

  // Step 1: Read stored user choice once on mount (never overwrite before reading)
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored === "dark" || stored === "light" || stored === "system") {
        setThemeState(stored)
      } else {
        setThemeState("system")
      }
    } catch {
      setThemeState("system")
    }
    setHydrated(true)
  }, [])

  // Step 2: Apply DOM class & listen for system changes when theme === "system"
  React.useEffect(() => {
    if (!hydrated) return

    const update = () => {
      const resolved = theme === "system" ? resolveSystemTheme() : theme
      setResolvedTheme(resolved)
      applyThemeClass(resolved)
    }

    update()

    if (theme === "system") {
      const media = window.matchMedia("(prefers-color-scheme: dark)")
      media.addEventListener("change", update)
      return () => media.removeEventListener("change", update)
    }
  }, [theme, hydrated])

  const setTheme = React.useCallback((newTheme: Theme) => {
    setThemeState(newTheme)
    try {
      if (newTheme === "system") {
        localStorage.removeItem(STORAGE_KEY)
      } else {
        localStorage.setItem(STORAGE_KEY, newTheme)
      }
    } catch {
      // Ignore storage write errors
    }
  }, [])

  const toggleTheme = React.useCallback(() => {
    const next: "dark" | "light" = resolvedTheme === "dark" ? "light" : "dark"
    setTheme(next)
  }, [resolvedTheme, setTheme])

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, hydrated, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
