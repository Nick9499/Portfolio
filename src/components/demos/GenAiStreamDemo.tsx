"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Bot, Play, RotateCcw } from "lucide-react"

export function GenAiStreamDemo() {
  const [isStreaming, setIsStreaming] = React.useState(false)
  const [streamedText, setStreamedText] = React.useState("")
  const [tokenCount, setTokenCount] = React.useState(0)
  const [chartData, setChartData] = React.useState<
    Array<{ quarter: string; revenue: number; margin: number }>
  >([
    { quarter: "Q1", revenue: 42, margin: 18 },
    { quarter: "Q2", revenue: 58, margin: 24 },
    { quarter: "Q3", revenue: 76, margin: 31 },
    { quarter: "Q4", revenue: 95, margin: 39 },
  ])
  const [cacheStatus, setCacheStatus] = React.useState<"fresh" | "stale" | "fetching">("fresh")

  const fullPromptText =
    "Analysis of Enterprise Contract #84920 completed. Detected recurring ARR expansion of +43.2% year-over-year. Extracted dynamic quarterly financial schema: parsing structured data stream into dynamic analytical visualization layer..."

  React.useEffect(() => {
    let timer: NodeJS.Timeout
    if (isStreaming) {
      setCacheStatus("fetching")
      let index = 0
      setStreamedText("")
      setTokenCount(0)

      timer = setInterval(() => {
        if (index < fullPromptText.length) {
          setStreamedText((prev) => prev + fullPromptText.charAt(index))
          index += 3
          setTokenCount((prev) => prev + 1)
        } else {
          setIsStreaming(false)
          setCacheStatus("fresh")
          // Generate new dynamic chart values on completion
          setChartData([
            { quarter: "Q1", revenue: Math.floor(Math.random() * 20) + 40, margin: 18 },
            { quarter: "Q2", revenue: Math.floor(Math.random() * 25) + 55, margin: 26 },
            { quarter: "Q3", revenue: Math.floor(Math.random() * 25) + 75, margin: 34 },
            { quarter: "Q4", revenue: Math.floor(Math.random() * 20) + 95, margin: 44 },
          ])
          clearInterval(timer)
        }
      }, 35)
    }
    return () => clearInterval(timer)
  }, [isStreaming])

  const startStream = () => {
    setIsStreaming(true)
  }

  const resetStream = () => {
    setIsStreaming(false)
    setStreamedText("")
    setTokenCount(0)
    setCacheStatus("stale")
  }

  return (
    <div className="space-y-6">
      {/* Controls & Cache Status Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 rounded-xl border border-zinc-200 bg-zinc-50/90 p-3.5 sm:p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 dark:shadow-none transition-colors">
        <div className="flex items-start sm:items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 mt-0.5 sm:mt-0">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                AI Document Stream Orchestrator
              </span>
              <Badge
                variant="outline"
                className={`text-[10px] uppercase font-mono ${
                  cacheStatus === "fetching"
                    ? "border-amber-500/40 text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-500/10"
                    : cacheStatus === "fresh"
                    ? "border-emerald-500/40 text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-500/10"
                    : "border-zinc-300 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
                }`}
              >
                TanStack Query: {cacheStatus}
              </Badge>
            </div>
            <span className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-tight">
              Simulating Server-Sent Events (SSE) token pipeline with optimistic state caching
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            size="sm"
            onClick={startStream}
            disabled={isStreaming}
            className="flex-1 sm:flex-initial justify-center bg-cyan-600 text-white hover:bg-cyan-500 dark:bg-cyan-500 dark:text-zinc-950 dark:hover:bg-cyan-400 font-semibold text-xs h-8 gap-1.5 shadow-sm"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{isStreaming ? "Streaming..." : "Simulate Stream"}</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={resetStream}
            className="border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 text-xs h-8 shrink-0"
          >
            <RotateCcw className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Streaming Terminal Window */}
        <div className="rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs flex flex-col justify-between h-[280px] shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none transition-colors">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2 mb-3 text-zinc-500 text-[11px]">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
                <span className="text-zinc-700 dark:text-zinc-400">event-stream / chunk-decoder</span>
              </div>
              <span>Tokens: {tokenCount}</span>
            </div>

            <div className="text-zinc-800 dark:text-zinc-300 leading-relaxed font-sans text-xs">
              {streamedText || (
                <span className="text-zinc-400 dark:text-zinc-600 italic font-mono">
                  Press &apos;Simulate Stream&apos; to trigger SSE token decoding and schema synthesis...
                </span>
              )}
              {isStreaming && <span className="inline-block w-1.5 h-3.5 bg-cyan-500 ml-1 animate-pulse" />}
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-900 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
            <span>Buffer: 60 FPS requestAnimationFrame batching</span>
            <span className="text-emerald-600 dark:text-emerald-400">Zero UI frame drops</span>
          </div>
        </div>

        {/* Dynamic Chart Visualization */}
        <div className="rounded-xl border border-zinc-200 bg-white p-4 flex flex-col justify-between h-[280px] shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40 dark:shadow-none transition-colors">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                <BarChart3 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>Dynamic Schema Renderer (Extracted JSON)</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500">Auto-Generated</span>
            </div>

            {/* Custom SVG Bar Chart */}
            <div className="h-36 flex items-end justify-between gap-4 px-4 pt-4 border-b border-zinc-200 dark:border-zinc-800/60 pb-2">
              {chartData.map((d) => (
                <div key={d.quarter} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div className="text-[10px] font-mono text-zinc-600 dark:text-zinc-400">${d.revenue}k</div>
                  <div
                    className="w-full max-w-[42px] rounded-t-md bg-gradient-to-t from-cyan-600 to-cyan-400 transition-all duration-500 shadow-sm"
                    style={{ height: `${(d.revenue / 120) * 100}%` }}
                  />
                  <div className="text-[11px] font-mono text-zinc-700 dark:text-zinc-400 font-medium">{d.quarter}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-zinc-600 dark:text-zinc-400 font-mono pt-2">
            <span>Schema: Dynamic AST Parser</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">Render latency &lt; 2ms</span>
          </div>
        </div>
      </div>
    </div>
  )
}
