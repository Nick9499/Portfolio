"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Flame, Gauge, RefreshCw, Zap } from "lucide-react"

export function DesignSystemDemo() {
  const [activeSystem, setActiveSystem] = React.useState<"tailwind" | "mui">("tailwind")
  const [activeTheme, setActiveTheme] = React.useState<"zinc" | "emerald" | "contrast">("zinc")
  const [isSimulating, setIsSimulating] = React.useState(false)

  const metrics = {
    tailwind: { bundle: "14.2 KB", renderTime: "1.4 ms", styleRecalcs: "0 (Compile-time)" },
    mui: { bundle: "186.4 KB", renderTime: "18.8 ms", styleRecalcs: "34 (Runtime JSS)" },
  }

  const runBenchmark = () => {
    setIsSimulating(true)
    setTimeout(() => {
      setIsSimulating(false)
    }, 500)
  }

  const themeColors = {
    zinc: {
      primary: "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200",
      accent: "border-zinc-300 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100",
    },
    emerald: {
      primary: "bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400",
      accent: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    },
    contrast: {
      primary: "bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200",
      accent: "border-zinc-900 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-white dark:text-zinc-950",
    },
  }

  const currentTheme = themeColors[activeTheme]

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 rounded-xl border border-zinc-200 bg-zinc-50/90 p-3.5 sm:p-4 dark:border-zinc-800 dark:bg-zinc-950/70 transition-colors">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Architecture:</span>
          <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-200/60 p-1 dark:border-zinc-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => setActiveSystem("tailwind")}
              className={`rounded-md px-2.5 sm:px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                activeSystem === "tailwind"
                  ? "bg-white text-emerald-700 border border-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-300"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              Tailwind CSS
            </button>
            <button
              type="button"
              onClick={() => setActiveSystem("mui")}
              className={`rounded-md px-2.5 sm:px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                activeSystem === "mui"
                  ? "bg-white text-zinc-900 border border-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              Legacy MUI v4
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 pt-1 sm:pt-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Tokens:</span>
            {(["zinc", "emerald", "contrast"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTheme(t)}
                aria-label={`Select ${t} token theme`}
                className={`h-5 w-5 rounded-full border-2 transition-colors cursor-pointer ${
                  t === "zinc"
                    ? "bg-zinc-500 dark:bg-zinc-400"
                    : t === "emerald"
                    ? "bg-emerald-500"
                    : "bg-zinc-950 dark:bg-white"
                } ${activeTheme === t ? "border-emerald-600 dark:border-emerald-400 scale-110" : "border-transparent opacity-60 hover:opacity-100"}`}
              />
            ))}
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={runBenchmark}
            disabled={isSimulating}
            className="border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 text-xs h-7 gap-1 cursor-pointer"
          >
            <RefreshCw className={`h-3 w-3 ${isSimulating ? "animate-spin" : ""}`} />
            <span>Benchmark</span>
          </Button>
        </div>
      </div>

      {/* Benchmark Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/40 transition-colors">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <span>Client JS Bundle Size</span>
            <Gauge className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-semibold tabular-nums font-mono text-zinc-950 dark:text-zinc-50">
            {activeSystem === "tailwind" ? metrics.tailwind.bundle : metrics.mui.bundle}
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            {activeSystem === "tailwind"
              ? "↓ 92% reduction (zero runtime CSS-in-JS)"
              : "Includes Material-UI core & JSS runtime"}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/40 transition-colors">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <span>Component Render Latency</span>
            <Zap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-semibold tabular-nums font-mono text-zinc-950 dark:text-zinc-50">
            {activeSystem === "tailwind" ? metrics.tailwind.renderTime : metrics.mui.renderTime}
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            {activeSystem === "tailwind"
              ? "Pure class concatenation via twMerge"
              : "Evaluates style objects on render"}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/40 transition-colors">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <span>DOM Style Injections</span>
            <Flame className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
          </div>
          <div className="mt-2 text-2xl font-semibold tabular-nums font-mono text-zinc-950 dark:text-zinc-50">
            {activeSystem === "tailwind" ? metrics.tailwind.styleRecalcs : metrics.mui.styleRecalcs}
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            {activeSystem === "tailwind"
              ? "No <style> tags injected into extension DOM"
              : "Dynamic style injection per component mount"}
          </div>
        </div>
      </div>

      {/* Component Visual Spec Preview */}
      <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-6 space-y-6 dark:border-zinc-800 dark:bg-zinc-900/30 transition-colors">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800/80">
          <div>
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-200">
              Interactive Design System Component Preview
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Simulated under {activeSystem === "tailwind" ? "Tailwind CSS Token System" : "Legacy Material-UI v4 Theme"}
            </p>
          </div>
          <Badge variant="outline" className={currentTheme.accent}>
            Active Theme: {activeTheme}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Component Archetype 1 */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Interactive Elements</span>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${currentTheme.primary}`}
              >
                Primary Action
              </button>

              <button
                type="button"
                className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                Secondary Action
              </button>

              <button
                type="button"
                className="rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-xs text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors cursor-pointer"
              >
                Ghost Action
              </button>
            </div>
          </div>

          {/* Component Archetype 2 */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Card &amp; Modal Token Container</span>
            <div className="rounded-lg border border-zinc-200 bg-white p-4 space-y-2 dark:border-zinc-800 dark:bg-zinc-950/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">Chrome Extension Popup Mock</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Token bridge ensures identical padding, typography scale, and color variables between browser tabs and extension shadow DOM.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
