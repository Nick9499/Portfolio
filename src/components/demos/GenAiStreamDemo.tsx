"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Bot, Play, RotateCcw } from "lucide-react"
import { useTheme } from "@/components/theme/ThemeProvider"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  CartesianGrid,
} from "recharts"

const CHART_TYPES = ["bar", "area", "line", "pie"] as const
type ChartType = (typeof CHART_TYPES)[number]

const QUARTER_COLORS = ["#6366f1", "#06b6d4", "#10b981", "#f59e0b"]

const AST_BADGES: Record<ChartType, { label: string; badgeClass: string }> = {
  bar: { label: "BAR AST", badgeClass: "text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800" },
  area: { label: "AREA AST", badgeClass: "text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800" },
  line: { label: "LINE AST", badgeClass: "text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800" },
  pie: { label: "DONUT AST", badgeClass: "text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
}

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-2.5 text-xs font-mono shadow-md dark:border-zinc-800 dark:bg-zinc-950 space-y-1">
        <div className="font-bold text-zinc-900 dark:text-zinc-100 pb-0.5 border-b border-zinc-100 dark:border-zinc-800">
          {data.quarter} Summary
        </div>
        {payload.map((entry: any, i: number) => (
          <div key={i} className="flex items-center gap-2 text-[11px]">
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: entry.color || entry.fill || "#6366f1" }}
            />
            <span className="text-zinc-500 dark:text-zinc-400 capitalize">{entry.name}:</span>
            <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">${entry.value}k</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export function GenAiStreamDemo() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    setIsMounted(true)
  }, [])

  const [isStreaming, setIsStreaming] = React.useState(false)
  const [streamedText, setStreamedText] = React.useState("")
  const [tokenCount, setTokenCount] = React.useState(0)
  const [chartType, setChartType] = React.useState<ChartType>("bar")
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
          // Generate randomized values upon completion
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
    // Rotate to next chart type each time simulate stream is triggered
    setChartType((prev) => {
      const nextIdx = (CHART_TYPES.indexOf(prev) + 1) % CHART_TYPES.length
      return CHART_TYPES[nextIdx]
    })
  }

  const resetStream = () => {
    setIsStreaming(false)
    setStreamedText("")
    setTokenCount(0)
    setCacheStatus("stale")
    setChartType("bar")
  }

  const gridStroke = isDark ? "#27272a" : "#e4e4e7"
  const axisStroke = isDark ? "#71717a" : "#a1a1aa"

  return (
    <div className="space-y-6">
      {/* Controls & Cache Status Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 rounded-xl border border-zinc-200 bg-zinc-50/90 p-3.5 sm:p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 dark:shadow-none transition-colors">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mt-0.5 sm:mt-0">
            <Bot className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                AI Document Stream Orchestrator
              </span>
              <Badge
                variant="outline"
                className={`text-[10px] uppercase font-mono ${
                  cacheStatus === "fetching"
                    ? "border-zinc-300 text-zinc-700 bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:bg-zinc-800"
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

        <div className="flex items-center gap-2 shrink-0">
          {/* Outline Button for Simulate Stream */}
          <Button
            size="sm"
            variant="outline"
            onClick={startStream}
            disabled={isStreaming}
            className="whitespace-nowrap shrink-0 justify-center border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-semibold text-xs h-8 px-3.5 gap-1.5 shadow-xs cursor-pointer disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 fill-current" />
            <span className="whitespace-nowrap">{isStreaming ? "Streaming..." : "Simulate Stream"}</span>
          </Button>

          {/* Ghost Icon Button for Retry / Reset */}
          <Button
            size="sm"
            variant="ghost"
            onClick={resetStream}
            className="h-8 w-8 p-0 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/70 shrink-0 cursor-pointer rounded-lg"
            title="Reset Stream"
            aria-label="Reset Stream"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Streaming Terminal Window */}
        <div className="rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs flex flex-col justify-between h-[280px] shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none transition-colors">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2 mb-3 text-zinc-500 text-[11px]">
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full bg-emerald-500 ${isStreaming ? "animate-pulse" : ""}`} />
                <span className="text-zinc-700 dark:text-zinc-300">event-stream / chunk-decoder</span>
              </div>
              <span>Tokens: {tokenCount}</span>
            </div>

            <div className="text-zinc-800 dark:text-zinc-300 leading-relaxed font-sans text-xs">
              {streamedText || (
                <span className="text-zinc-400 dark:text-zinc-600 italic font-mono">
                  Press &apos;Simulate Stream&apos; to trigger SSE token decoding and schema synthesis...
                </span>
              )}
              {isStreaming && <span className="inline-block w-1.5 h-3.5 bg-emerald-500 ml-1 animate-pulse" />}
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-900 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
            <span>Buffer: 60 FPS requestAnimationFrame batching</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Zero UI frame drops</span>
          </div>
        </div>

        {/* Dynamic Chart Visualization (Recharts Library with Multiple Animated Types) */}
        <div className="rounded-xl border border-zinc-200 bg-white p-4 flex flex-col justify-between h-[280px] shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40 dark:shadow-none transition-colors">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                <BarChart3 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Dynamic Schema Renderer</span>
              </div>
              <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded border ${AST_BADGES[chartType].badgeClass}`}>
                {AST_BADGES[chartType].label}
              </span>
            </div>

            {/* Recharts Animated Dynamic Chart Container with Multi-Color Visualizations */}
            <div className="h-40 w-full pt-1 flex items-center justify-center">
              {isMounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === "bar" ? (
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                      <XAxis dataKey="quarter" stroke={axisStroke} fontSize={10} tickLine={false} />
                      <YAxis stroke={axisStroke} fontSize={10} tickLine={false} tickFormatter={(v) => `$${v}k`} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Bar
                        dataKey="revenue"
                        name="Quarterly Revenue"
                        radius={[4, 4, 0, 0]}
                        isAnimationActive={true}
                        animationDuration={700}
                      >
                        {chartData.map((_, index) => (
                          <Cell key={`bar-${index}`} fill={QUARTER_COLORS[index % QUARTER_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  ) : chartType === "area" ? (
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="streamAreaRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.45} />
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                        </linearGradient>
                        <linearGradient id="streamAreaMargin" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                      <XAxis dataKey="quarter" stroke={axisStroke} fontSize={10} tickLine={false} />
                      <YAxis stroke={axisStroke} fontSize={10} tickLine={false} tickFormatter={(v) => `$${v}k`} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        name="Gross ARR"
                        stroke="#6366f1"
                        strokeWidth={2}
                        fill="url(#streamAreaRevenue)"
                        isAnimationActive={true}
                        animationDuration={700}
                      />
                      <Area
                        type="monotone"
                        dataKey="margin"
                        name="Net Margin"
                        stroke="#06b6d4"
                        strokeWidth={2}
                        fill="url(#streamAreaMargin)"
                        isAnimationActive={true}
                        animationDuration={850}
                      />
                    </AreaChart>
                  ) : chartType === "line" ? (
                    <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                      <XAxis dataKey="quarter" stroke={axisStroke} fontSize={10} tickLine={false} />
                      <YAxis stroke={axisStroke} fontSize={10} tickLine={false} tickFormatter={(v) => `$${v}k`} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        name="Revenue"
                        stroke="#6366f1"
                        strokeWidth={2.5}
                        dot={{ r: 4, fill: "#6366f1" }}
                        activeDot={{ r: 6 }}
                        isAnimationActive={true}
                        animationDuration={700}
                      />
                      <Line
                        type="monotone"
                        dataKey="margin"
                        name="Operating Margin"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        strokeDasharray="4 4"
                        dot={{ r: 3.5, fill: "#f59e0b" }}
                        activeDot={{ r: 5.5 }}
                        isAnimationActive={true}
                        animationDuration={850}
                      />
                    </LineChart>
                  ) : (
                    <PieChart>
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Pie
                        data={chartData}
                        dataKey="revenue"
                        nameKey="quarter"
                        cx="50%"
                        cy="50%"
                        innerRadius={32}
                        outerRadius={55}
                        paddingAngle={4}
                        isAnimationActive={true}
                        animationDuration={700}
                      >
                        {chartData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={QUARTER_COLORS[index % QUARTER_COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  )}
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-xs font-mono text-zinc-400">
                  Initializing Recharts...
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-zinc-600 dark:text-zinc-400 font-mono pt-2 border-t border-zinc-200 dark:border-zinc-800/60">
            <span>Schema: Extracted {chartType.toUpperCase()} Spec</span>
            <span className="text-zinc-500 font-medium">Recharts Multi-Color Engine</span>
          </div>
        </div>
      </div>
    </div>
  )
}
