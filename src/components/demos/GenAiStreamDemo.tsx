"use client"

import * as React from "react"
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
  bar: { label: "BAR AST", badgeClass: "text-ink-2 bg-paper-2 border-rule" },
  area: { label: "AREA AST", badgeClass: "text-ink-2 bg-paper-2 border-rule" },
  line: { label: "LINE AST", badgeClass: "text-ink-2 bg-paper-2 border-rule" },
  pie: { label: "DONUT AST", badgeClass: "text-cool bg-cool-soft border-rule-2" },
}

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="rounded-lg border border-rule bg-paper p-2.5 text-xs font-mono space-y-1">
        <div className="font-medium text-ink pb-0.5 border-b border-rule">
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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 rounded-[10px] border border-rule bg-paper-3 p-3.5 sm:p-4 transition-colors">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-cool-soft text-cool border border-rule mt-0.5 sm:mt-0">
            <Bot className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-ink">
                AI Document Stream Orchestrator
              </span>
              <span
                className={`console-chip console-measured ${
                  cacheStatus === "fresh" ? "console-chip-cool" : ""
                }`}
              >
                TanStack Query: {cacheStatus}
              </span>
            </div>
            <span className="text-xs text-muted-ink leading-tight">
              Simulating Server-Sent Events (SSE) token pipeline with optimistic state caching
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={startStream}
            disabled={isStreaming}
            className="console-btn-primary whitespace-nowrap shrink-0 inline-flex items-center justify-center text-xs h-8 px-3.5 gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5 shrink-0 fill-current" />
            <span className="whitespace-nowrap">{isStreaming ? "Streaming..." : "Simulate Stream"}</span>
          </button>

          <button
            type="button"
            onClick={resetStream}
            className="console-btn-secondary h-8 w-8 p-0 inline-flex items-center justify-center shrink-0 cursor-pointer"
            title="Reset Stream"
            aria-label="Reset Stream"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      </div>

      <div className="console-panels grid-cols-1 lg:grid-cols-2">
        {/* Streaming Terminal Window */}
        <div className="console-well p-4 console-measured text-xs flex flex-col justify-between h-[280px] transition-colors">
          <div>
            <div className="flex items-center justify-between border-b border-rule pb-2 mb-3 text-muted-ink text-[11px]">
              <span className="text-cool">event-stream / chunk-decoder</span>
              <span>Tokens: {tokenCount}</span>
            </div>

            <div className="text-ink leading-relaxed font-sans text-xs">
              {streamedText || (
                <span className="text-muted-ink italic console-measured">
                  Press &apos;Simulate Stream&apos; to trigger SSE token decoding and schema synthesis...
                </span>
              )}
              {isStreaming && <span className="inline-block w-1.5 h-3.5 bg-console-accent ml-1" />}
            </div>
          </div>

          <div className="pt-3 border-t border-rule flex items-center justify-between text-[11px] text-muted-ink">
            <span>Buffer: 60 FPS requestAnimationFrame batching</span>
            <span className="text-cool font-medium">Zero UI frame drops</span>
          </div>
        </div>

        {/* Dynamic Chart Visualization */}
        <div className="console-panel-cell p-4 flex flex-col justify-between h-[280px] transition-colors">
          <div>
            <div className="flex items-center justify-between border-b border-rule pb-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-medium text-ink">
                <BarChart3 className="h-4 w-4 text-cool" />
                <span>Dynamic Schema Renderer</span>
              </div>
              <span className="console-chip console-chip-cool console-measured">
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
