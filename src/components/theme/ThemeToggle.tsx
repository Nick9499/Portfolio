"use client"

import * as React from "react"
import { Button as AstryxButton } from "@astryxdesign/core/Button"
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
      <AstryxButton
        size="sm"
        variant="secondary"
        isIconOnly
        isDisabled
        label="Toggle theme"
        icon={<Moon className="h-4 w-4 opacity-0" />}
        className={className}
      />
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <AstryxButton
      size="sm"
      variant="secondary"
      isIconOnly
      onClick={toggleTheme}
      label={`Switch to ${isDark ? "light" : "dark"} mode`}
      tooltip={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={className}
      icon={
        isDark ? (
          // slop-ignore: semantic amber sun icon for dark-mode toggle
          <Sun className="h-4 w-4 text-amber-400" />
        ) : (
          <Moon className="h-4 w-4" />
        )
      }
    />
  )
}
