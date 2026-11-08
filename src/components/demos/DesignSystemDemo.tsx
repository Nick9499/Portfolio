"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Flame, Gauge, Layers, RefreshCw, Zap } from "lucide-react"

export function DesignSystemDemo() {
  const [activeSystem, setActiveSystem] = React.useState<"tailwind" | "mui">("tailwind")
  const [activeTheme, setActiveTheme] = React.useState<"zinc" | "emerald" | "amber">("zinc")
  const [isSimulating, setIsSimulating] = React.useState(false)
  const [metrics, setMetrics] = React.useState({
    tailwind: { bundle: "14.2 KB", renderTime: "1.4 ms", styleRecalcs: "0 (Compile-time)" },
    mui: { bundle: "186.4 KB", renderTime: "18.8 ms", styleRecalcs: "34 (Runtime JSS)" },
  })

  const runBenchmark = () => {
    setIsSimulating(true)
    setTimeout(() => {
      setIsSimulating(false)
    }, 600)
  }

  const themeColors = {
    zinc: {
      primary: "bg-zinc-100 text-zinc-950 hover:bg-zinc-200",
      accent: "border-zinc-700 bg-zinc-800 text-zinc-100",
    },
    emerald: {
      primary: "bg-emerald-500 text-zinc-950 hover:bg-emerald-400",
      accent: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    },
    amber: {
      primary: "bg-amber-500 text-zinc-950 hover:bg-amber-400",
      accent: "border-amber-500/40 bg-amber-500/10 text-amber-300",
    },
  }

  const currentTheme = themeColors[activeTheme]

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-950/70 p-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-zinc-400 uppercase">Architecture:</span>
          <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-900 p-1">
            <button
              onClick={() => setActiveSystem("tailwind")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                activeSystem === "tailwind"
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Tailwind CSS (Target)
            </button>
            <button
              onClick={() => setActiveSystem("mui")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                activeSystem === "mui"
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Legacy MUI v4 (Baseline)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono text-zinc-400">Token Palette:</span>
            {(["zinc", "emerald", "amber"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setActiveTheme(t)}
                className={`h-5 w-5 rounded-full border-2 transition-all ${
                  t === "zinc"
                    ? "bg-zinc-300"
                    : t === "emerald"
                    ? "bg-emerald-400"
                    : "bg-amber-400"
                } ${activeTheme === t ? "border-white scale-110" : "border-transparent opacity-60 hover:opacity-100"}`}
              />
            ))}
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={runBenchmark}
            disabled={isSimulating}
            className="border-zinc-800 bg-zinc-900 text-xs h-7 gap-1 text-zinc-300"
          >
            <RefreshCw className={`h-3 w-3 ${isSimulating ? "animate-spin" : ""}`} />
            <span>Benchmark</span>
          </Button>
        </div>
      </div>

      {/* Benchmark Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Client JS Bundle Size</span>
            <Gauge className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono text-zinc-100">
            {activeSystem === "tailwind" ? metrics.tailwind.bundle : metrics.mui.bundle}
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            {activeSystem === "tailwind"
              ? "↓ 92% reduction (zero runtime CSS-in-JS)"
              : "Includes Material-UI core, styles & emotion/jss runtime"}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Component Render Latency</span>
            <Zap className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono text-zinc-100">
            {activeSystem === "tailwind" ? metrics.tailwind.renderTime : metrics.mui.renderTime}
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            {activeSystem === "tailwind"
              ? "Pure class concatenation via twMerge"
              : "Evaluates style objects on render"}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>DOM Style Injections</span>
            <Flame className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono text-zinc-100">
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
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
          <div>
            <h4 className="text-sm font-semibold text-zinc-200">
              Interactive Design System Component Preview
            </h4>
            <p className="text-xs text-zinc-400">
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
            <span className="text-xs font-mono text-zinc-400 uppercase">Interactive Elements</span>
            <div className="flex flex-wrap items-center gap-3">
              <button
                className={`rounded-lg px-4 py-2 text-xs font-semibold shadow transition-all ${currentTheme.primary}`}
              >
                Primary Action
              </button>

              <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-700 transition-all">
                Secondary Action
              </button>

              <button className="rounded-lg border border-zinc-800 bg-transparent px-3 py-2 text-xs text-zinc-400 hover:text-zinc-100">
                Ghost Action
              </button>
            </div>
          </div>

          {/* Component Archetype 2 */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-zinc-400 uppercase">Card & Modal Token Container</span>
            <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-200">Chrome Extension Popup Mock</span>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <p className="text-xs text-zinc-400">
                Token bridge ensures identical padding, typography scale, and color variables between browser tabs and extension shadow DOM.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
