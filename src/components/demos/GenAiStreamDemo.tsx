"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Bot, FileText, Play, RotateCcw, Sparkles } from "lucide-react"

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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-950/70 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-zinc-200">
                AI Document Stream Orchestrator
              </span>
              <Badge
                variant="outline"
                className={`text-[10px] uppercase font-mono ${
                  cacheStatus === "fetching"
                    ? "border-amber-500/40 text-amber-300 bg-amber-500/10"
                    : cacheStatus === "fresh"
                    ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10"
                    : "border-zinc-700 text-zinc-400"
                }`}
              >
                TanStack Query: {cacheStatus}
              </Badge>
            </div>
            <span className="text-[11px] text-zinc-400">
              Simulating Server-Sent Events (SSE) token pipeline with optimistic state caching
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={startStream}
            disabled={isStreaming}
            className="bg-cyan-500 text-zinc-950 hover:bg-cyan-400 font-semibold text-xs h-8 gap-1.5"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{isStreaming ? "Streaming..." : "Simulate Stream"}</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={resetStream}
            className="border-zinc-800 bg-zinc-900 text-zinc-300 text-xs h-8"
          >
            <RotateCcw className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Streaming Terminal Window */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs flex flex-col justify-between h-[280px]">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-3 text-zinc-500 text-[11px]">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>event-stream / chunk-decoder</span>
              </div>
              <span>Tokens: {tokenCount}</span>
            </div>

            <div className="text-zinc-300 leading-relaxed font-sans text-xs">
              {streamedText || (
                <span className="text-zinc-600 italic font-mono">
                  Press &apos;Simulate Stream&apos; to trigger SSE token decoding and schema synthesis...
                </span>
              )}
              {isStreaming && <span className="inline-block w-1.5 h-3.5 bg-cyan-400 ml-1 animate-pulse" />}
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-900 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
            <span>Buffer: 60 FPS requestAnimationFrame batching</span>
            <span>Zero UI frame drops</span>
          </div>
        </div>

        {/* Dynamic Chart Visualization */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 flex flex-col justify-between h-[280px]">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                <BarChart3 className="h-4 w-4 text-cyan-400" />
                <span>Dynamic Schema Renderer (Extracted JSON)</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500">Auto-Generated</span>
            </div>

            {/* Custom SVG Bar Chart */}
            <div className="h-36 flex items-end justify-between gap-4 px-4 pt-4 border-b border-zinc-800/60 pb-2">
              {chartData.map((d) => (
                <div key={d.quarter} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div className="text-[10px] font-mono text-zinc-400">${d.revenue}k</div>
                  <div
                    className="w-full max-w-[42px] rounded-t-md bg-gradient-to-t from-cyan-600 to-cyan-400 transition-all duration-500"
                    style={{ height: `${(d.revenue / 120) * 100}%` }}
                  />
                  <div className="text-[11px] font-mono text-zinc-400">{d.quarter}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono pt-2">
            <span>Schema: Dynamic AST Parser</span>
            <span className="text-emerald-400 font-medium">Render latency &lt; 2ms</span>
          </div>
        </div>
      </div>
    </div>
  )
}
