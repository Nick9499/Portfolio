"use client"

import * as React from "react"
import { useTheme } from "./ThemeProvider"
import { Moon, Sun } from "lucide-react"

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, toggleTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className={`h-8 w-8 rounded-[6px] border border-rule-2 bg-paper-2 ${className || ""}`} />
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`relative flex h-8 w-8 items-center justify-center rounded-[6px] border border-rule-2 bg-paper-2 text-ink-2 hover:bg-paper-3 hover:text-ink transition-colors duration-200 cursor-pointer ${className || ""}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-console-accent" />
      ) : (
        <Moon className="h-4 w-4 text-ink-2" />
      )}
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}
