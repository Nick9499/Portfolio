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
const THEME_EVENT = "portfolio-theme-change"

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined)

function resolveSystemTheme(): "dark" | "light" {
  if (typeof window === "undefined") return "dark"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "dark"
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === "dark" || stored === "light") {
      return stored
    }
  } catch {
    // Ignore storage read errors
  }
  return "dark"
}

function subscribeTheme(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange)
  window.addEventListener(THEME_EVENT, onStoreChange)
  return () => {
    window.removeEventListener("storage", onStoreChange)
    window.removeEventListener(THEME_EVENT, onStoreChange)
  }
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
  const theme = React.useSyncExternalStore<Theme>(
    subscribeTheme,
    getStoredTheme,
    () => "dark"
  )
  const hydrated = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  const resolvedTheme: "dark" | "light" =
    theme === "system" ? resolveSystemTheme() : theme

  React.useEffect(() => {
    if (!hydrated) return
    applyThemeClass(resolvedTheme)
  }, [resolvedTheme, hydrated])

  const setTheme = React.useCallback((newTheme: Theme) => {
    try {
      if (newTheme === "system") {
        localStorage.removeItem(STORAGE_KEY)
      } else {
        localStorage.setItem(STORAGE_KEY, newTheme)
      }
      window.dispatchEvent(new Event(THEME_EVENT))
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
