"use client"

import * as React from "react"
import { Flame, Gauge, RefreshCw, Zap } from "lucide-react"

export function DesignSystemDemo() {
  const [activeSystem, setActiveSystem] = React.useState<"tailwind" | "mui">("tailwind")
  const [activeTheme, setActiveTheme] = React.useState<"neutral" | "amber" | "cool">("neutral")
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
    neutral: {
      primary: "bg-ink text-paper hover:opacity-90",
      accent: "console-chip console-measured",
    },
    amber: {
      primary: "bg-console-accent text-accent-ink hover:opacity-90",
      accent: "console-chip console-chip-amber console-measured",
    },
    cool: {
      primary: "bg-cool-soft text-cool border border-cool hover:opacity-90",
      accent: "console-chip console-chip-cool console-measured",
    },
  }

  const currentTheme = themeColors[activeTheme]

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 rounded-[10px] border border-rule bg-paper-3 p-3.5 sm:p-4 transition-colors">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-ink">Architecture:</span>
          <div className="inline-flex rounded-[6px] border border-rule bg-paper-2 p-1">
            <button
              type="button"
              onClick={() => setActiveSystem("tailwind")}
              className={`rounded-[4px] px-2.5 sm:px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                activeSystem === "tailwind"
                  ? "bg-accent-soft text-console-accent"
                  : "text-muted-ink hover:text-ink"
              }`}
            >
              Tailwind CSS
            </button>
            <button
              type="button"
              onClick={() => setActiveSystem("mui")}
              className={`rounded-[4px] px-2.5 sm:px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                activeSystem === "mui"
                  ? "bg-paper-3 text-ink"
                  : "text-muted-ink hover:text-ink"
              }`}
            >
              Legacy MUI v4
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 pt-1 sm:pt-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium text-muted-ink">Tokens:</span>
            {(["neutral", "amber", "cool"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTheme(t)}
                aria-label={`Select ${t} token theme`}
                className={`h-5 w-5 rounded-full border-2 transition-colors cursor-pointer ${
                  t === "neutral"
                    ? "bg-muted-ink"
                    : t === "amber"
                    ? "bg-console-accent"
                    : "bg-cool"
                } ${activeTheme === t ? "border-ink scale-110" : "border-transparent opacity-60 hover:opacity-100"}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={runBenchmark}
            disabled={isSimulating}
            className="console-btn-secondary inline-flex h-8 px-3 text-xs items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`h-3 w-3 text-cool ${isSimulating ? "animate-spin" : ""}`} />
            <span>Benchmark</span>
          </button>
        </div>
      </div>

      {/* Benchmark Metric Cards */}
      <div className="console-panels grid-cols-1 sm:grid-cols-3">
        <div className="console-panel-cell p-4">
          <div className="flex items-center justify-between text-xs text-muted-ink">
            <span>Client JS Bundle Size</span>
            <Gauge className="h-4 w-4 text-cool" />
          </div>
          <div className="console-measured mt-2 text-2xl font-normal text-ink">
            {activeSystem === "tailwind" ? metrics.tailwind.bundle : metrics.mui.bundle}
          </div>
          <div className={`mt-1 text-xs ${activeSystem === "tailwind" ? "text-cool" : "text-muted-ink"}`}>
            {activeSystem === "tailwind"
              ? "↓ 92% reduction (zero runtime CSS-in-JS)"
              : "Includes Material-UI core & JSS runtime"}
          </div>
        </div>

        <div className="console-panel-cell p-4">
          <div className="flex items-center justify-between text-xs text-muted-ink">
            <span>Component Render Latency</span>
            <Zap className="h-4 w-4 text-console-accent" />
          </div>
          <div className="console-measured mt-2 text-2xl font-normal text-ink">
            {activeSystem === "tailwind" ? metrics.tailwind.renderTime : metrics.mui.renderTime}
          </div>
          <div className={`mt-1 text-xs ${activeSystem === "tailwind" ? "text-cool" : "text-muted-ink"}`}>
            {activeSystem === "tailwind"
              ? "Pure class concatenation via twMerge"
              : "Evaluates style objects on render"}
          </div>
        </div>

        <div className="console-panel-cell p-4">
          <div className="flex items-center justify-between text-xs text-muted-ink">
            <span>DOM Style Injections</span>
            <Flame className="h-4 w-4 text-muted-ink" />
          </div>
          <div className="console-measured mt-2 text-2xl font-normal text-ink">
            {activeSystem === "tailwind" ? metrics.tailwind.styleRecalcs : metrics.mui.styleRecalcs}
          </div>
          <div className={`mt-1 text-xs ${activeSystem === "tailwind" ? "text-cool" : "text-bad"}`}>
            {activeSystem === "tailwind"
              ? "No <style> tags injected into extension DOM"
              : "Dynamic style injection per component mount"}
          </div>
        </div>
      </div>

      {/* Component Visual Spec Preview */}
      <div className="rounded-[10px] border border-rule console-well p-4 sm:p-6 space-y-6 transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-4">
          <div>
            <h4 className="text-sm font-medium text-ink">
              Interactive Design System Component Preview
            </h4>
            <p className="text-xs text-muted-ink">
              Simulated under {activeSystem === "tailwind" ? "Tailwind CSS Token System" : "Legacy Material-UI v4 Theme"}
            </p>
          </div>
          <span className={currentTheme.accent}>
            Active Token: {activeTheme}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Component Archetype 1 */}
          <div className="space-y-3">
            <span className="text-xs text-muted-ink">Interactive Elements</span>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className={`rounded-[6px] px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${currentTheme.primary}`}
              >
                Primary Action
              </button>

              <button
                type="button"
                className="console-btn-secondary px-4 py-2 text-xs cursor-pointer"
              >
                Secondary Action
              </button>

              <button
                type="button"
                className="rounded-[6px] border border-rule bg-transparent px-3 py-2 text-xs text-muted-ink hover:text-ink transition-colors cursor-pointer"
              >
                Ghost Action
              </button>
            </div>
          </div>

          {/* Component Archetype 2 */}
          <div className="space-y-3">
            <span className="text-xs text-muted-ink">Card &amp; Modal Token Container</span>
            <div className="rounded-[8px] border border-rule bg-paper-2 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-ink">Chrome Extension Popup Mock</span>
                <span className="console-measured text-[11px] text-cool">isolated</span>
              </div>
              <p className="text-xs text-ink-2 leading-relaxed">
                Token bridge ensures identical padding, typography scale, and color variables between browser tabs and extension shadow DOM.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
