"use client"

import React, { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  MessageSquare,
  BarChart3,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Play,
  RotateCcw,
  Bot,
  Activity,
  Layers,
  CheckCircle2,
  Lock,
  LineChart as LineChartIcon,
  PieChart as PieChartIcon,
  Sparkles,
  RefreshCw,
} from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useTheme } from "@/components/theme/ThemeProvider"
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip as RechartsTooltip,
  CartesianGrid,
  Legend,
} from "recharts"

type Mode = "chat" | "cube" | "iframe"
type ChartType = "area" | "line" | "bar" | "pie" | "scatter"

export function GenBISimulator() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const [activeMode, setActiveMode] = useState<Mode>("cube")

  // Mode 1: Chat Stream states
  const [isStreaming, setIsStreaming] = useState(false)
  const [streamedText, setStreamedText] = useState(
    "Enterprise ARR grew +24.6% QoQ in Q3, driven primarily by mid-market expansion in EMEA. I've prepared a semantic Cube.js breakdown for cohorts and generated an isolated executive dashboard."
  )
  const [tokenCount, setTokenCount] = useState(38)

  const fullPromptText =
    "Enterprise ARR grew +24.6% QoQ in Q3, driven primarily by mid-market expansion in EMEA. Aggregating 142,000 transaction rows across 4 regions: I've extracted the exact Cube.js query schema and prepared an isolated executive dashboard sandbox..."

  const runChatStream = () => {
    setIsStreaming(true)
    setStreamedText("")
    setTokenCount(0)
    let idx = 0

    const timer = setInterval(() => {
      if (idx < fullPromptText.length) {
        setStreamedText((prev) => prev + fullPromptText.slice(idx, idx + 4))
        idx += 4
        setTokenCount((prev) => prev + 1)
      } else {
        setIsStreaming(false)
        clearInterval(timer)
      }
    }, 40)
  }

  // Mode 2: Multi-Chart Archetypes with Recharts
  const [selectedChart, setSelectedChart] = useState<ChartType>("area")
  const [animationKey, setAnimationKey] = useState(0)

  const handleChartChange = (type: ChartType) => {
    setSelectedChart(type)
    setAnimationKey((k) => k + 1)
  }

  const replayChartAnimation = () => {
    setAnimationKey((k) => k + 1)
  }

  const chartConfigs: Record<
    ChartType,
    {
      tabLabel: string
      title: string
      subtitle: string
      badge: string
      query: Record<string, unknown>
      annotation: string
      data: any[]
    }
  > = {
    area: {
      tabLabel: "Area: ARR Velocity",
      title: "Quarterly ARR Velocity & Expansion ($k)",
      subtitle: "Cumulative recurring revenue stacked with expansion contracts",
      badge: "Area Stream",
      query: {
        measures: ["Revenue.baseARR", "Revenue.expansionARR"],
        dimensions: ["Revenue.month"],
        timeDimensions: [{ dimension: "Revenue.createdAt", granularity: "month" }],
        order: { "Revenue.month": "asc" },
      },
      annotation:
        "100% computed via Cube.js time-dimension aggregation. Zero LLM math hallucination.",
      data: [
        { month: "Jan", baseARR: 1240, expansionARR: 280 },
        { month: "Feb", baseARR: 1420, expansionARR: 340 },
        { month: "Mar", baseARR: 1680, expansionARR: 410 },
        { month: "Apr", baseARR: 1890, expansionARR: 490 },
        { month: "May", baseARR: 2150, expansionARR: 610 },
        { month: "Jun", baseARR: 2480, expansionARR: 740 },
      ],
    },
    line: {
      tabLabel: "Line: NRR Retention",
      title: "Cohort Net Revenue Retention Rate (%)",
      subtitle: "Enterprise cohort expansion trajectory benchmarked against SaaS median",
      badge: "Cohort Line",
      query: {
        measures: ["Retention.netRevenueRetention", "Benchmark.medianSaaS"],
        dimensions: ["Cohort.tenureMonths"],
        filters: [
          { member: "Cohort.segment", operator: "equals", values: ["Enterprise"] },
        ],
        order: { "Cohort.tenureMonths": "asc" },
      },
      annotation:
        "Window functions executed directly in Cube.js semantic schema against historical subscriptions.",
      data: [
        { tenure: "M1", nrr: 100, benchmark: 100 },
        { tenure: "M3", nrr: 108, benchmark: 103 },
        { tenure: "M6", nrr: 116, benchmark: 107 },
        { tenure: "M9", nrr: 123, benchmark: 111 },
        { tenure: "M12", nrr: 129, benchmark: 114 },
        { tenure: "M15", nrr: 136, benchmark: 117 },
      ],
    },
    bar: {
      tabLabel: "Bar: Regional Margins",
      title: "Regional Gross Margin vs Operating Cost ($k)",
      subtitle: "Cross-territory operational efficiency comparison",
      badge: "Discrete Bars",
      query: {
        measures: ["Financials.grossMargin", "Financials.operatingCost"],
        dimensions: ["Territory.region"],
        order: { "Financials.grossMargin": "desc" },
      },
      annotation:
        "Aggregates Stripe transactions + AWS multi-tenant billing tables in real-time.",
      data: [
        { region: "North America", margin: 840, cost: 310 },
        { region: "EMEA", margin: 680, cost: 260 },
        { region: "APAC", margin: 520, cost: 190 },
        { region: "LATAM", margin: 340, cost: 140 },
      ],
    },
    pie: {
      tabLabel: "Pie: Tier Share",
      title: "Contract Value Attribution by Tier (%)",
      subtitle: "Distribution of active enterprise licenses across customer tiers",
      badge: "Donut Slice",
      query: {
        measures: ["Billing.totalContractValue"],
        dimensions: ["Customer.tier"],
        order: { "Billing.totalContractValue": "desc" },
      },
      annotation:
        "Dimension groupings mapped across CRM records with role-based access filtering.",
      data: [
        { name: "Enterprise", value: 48, fill: "#8b5cf6" },
        { name: "Mid-Market", value: 28, fill: "#06b6d4" },
        { name: "Growth", value: 16, fill: "#10b981" },
        { name: "Starter", value: 8, fill: "#f59e0b" },
      ],
    },
    scatter: {
      tabLabel: "Scatter: CAC vs LTV",
      title: "Acquisition Efficiency Correlation (CAC vs LTV)",
      subtitle: "Enterprise account clustering: CAC (X-axis) vs Lifetime Value (Y-axis)",
      badge: "Correlation Grid",
      query: {
        measures: ["Marketing.cac", "Revenue.ltv", "Account.dealSize"],
        dimensions: ["Account.companyName"],
        limit: 100,
      },
      annotation:
        "Multi-table correlation rendered from semantic joins between HubSpot and billing datastores.",
      data: [
        { cac: 320, ltv: 3400, z: 120, name: "FinTech Corp" },
        { cac: 450, ltv: 4800, z: 180, name: "BioHealth Global" },
        { cac: 580, ltv: 5200, z: 240, name: "Logistics SaaS" },
        { cac: 720, ltv: 7600, z: 320, name: "AutoDrive AI" },
        { cac: 890, ltv: 9400, z: 410, name: "CloudScale Inc" },
        { cac: 1100, ltv: 11200, z: 530, name: "DataGrid Ent" },
        { cac: 410, ltv: 3900, z: 150, name: "RetailFlow" },
        { cac: 640, ltv: 6100, z: 290, name: "EduMetric Labs" },
      ],
    },
  }

  // Mode 3: iFrame IPC logs
  const [proxyLog, setProxyLog] = useState<{
    status: "idle" | "allowed" | "blocked"
    endpoint: string
    detail: string
    latency: string
    timestamp: string
  }>({
    status: "idle",
    endpoint: "Waiting for sandbox postMessage event...",
    detail:
      "Click an action button below to dispatch an IPC message from the opaque <iframe sandbox='allow-scripts'> to the Host React App.",
    latency: "--",
    timestamp: "10:30:00",
  })

  const simulateIframeCall = (type: "valid" | "malicious") => {
    const time = new Date().toLocaleTimeString()
    if (type === "valid") {
      setProxyLog({
        status: "allowed",
        endpoint: "POST /api/v1/cubejs/load",
        detail:
          "200 OK — Verified source from mounted iframe window. Endpoint is in FRONTEND_ALLOWED_PREFIXES allowlist. Host attached Bearer token and proxied to Cube.js gateway.",
        latency: "4.8ms",
        timestamp: time,
      })
    } else {
      setProxyLog({
        status: "blocked",
        endpoint: "DELETE /api/v1/users/export-all",
        detail:
          "403 FORBIDDEN — Dropped by Host IPC Bridge! Endpoint is NOT allowlisted. Opaque iframe origin prevented any access to parent localStorage, cookies, or Bearer auth tokens.",
        latency: "0.9ms (Local Drop)",
        timestamp: time,
      })
    }
  }

  // Custom theme-aware tooltip for Recharts
  const CustomChartTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-rule bg-paper p-2.5 font-mono text-xs transition-colors">
          {label !== undefined && (
            <div className="font-medium text-ink pb-1 mb-1 border-b border-rule">
              {label}
            </div>
          )}
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-[11px] py-0.5">
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: entry.color || entry.fill || "#8b5cf6" }}
              />
              <span className="text-muted-ink capitalize">
                {entry.name}:
              </span>
              <span className="console-measured font-medium text-ink">
                {typeof entry.value === "number" &&
                (entry.name.toLowerCase().includes("arr") ||
                  entry.name.toLowerCase().includes("cost") ||
                  entry.name.toLowerCase().includes("margin") ||
                  entry.name.toLowerCase().includes("cac") ||
                  entry.name.toLowerCase().includes("ltv"))
                  ? `$${entry.value.toLocaleString()}`
                  : typeof entry.value === "number" &&
                    (entry.name.toLowerCase().includes("nrr") ||
                      entry.name.toLowerCase().includes("benchmark") ||
                      selectedChart === "pie")
                  ? `${entry.value}%`
                  : entry.value}
              </span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  const gridStroke = isDark ? "#333339" : "#d3cfc6"
  const axisStroke = isDark ? "#87847c" : "#646158"

  return (
    <div className="rounded-2xl border border-rule bg-paper transition-colors">
      {/* Mode Switcher Header - Animated Sliding Underline Tabs */}
      <TooltipProvider delayDuration={150}>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-t-2xl border-b border-rule bg-paper-2 px-2 sm:px-4 pt-1">
          <div className="grid grid-cols-3 w-full sm:w-auto sm:flex sm:items-center sm:gap-6 relative">
            {(
              [
                { id: "chat", label: "1. SSE Token Stream", tabletLabel: "1. SSE Stream", icon: MessageSquare },
                { id: "cube", label: "2. Cube.js Semantic Query", tabletLabel: "2. Cube.js Query", icon: BarChart3 },
                { id: "iframe", label: "3. Sandboxed iFrame & IPC Firewall", tabletLabel: "3. iFrame Sandbox", icon: ShieldCheck },
              ] as const
            ).map((mode, idx) => {
              const isActive = activeMode === mode.id
              const Icon = mode.icon
              const align = idx === 0 ? "start" : idx === 2 ? "end" : "center"
              return (
                <Tooltip key={mode.id} className="w-full sm:w-auto">
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-label={mode.label}
                      onClick={() => setActiveMode(mode.id)}
                      className={`relative flex w-full sm:w-auto items-center justify-center sm:justify-start gap-2 py-3 px-2 sm:px-0.5 text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? "text-ink font-medium"
                          : "text-muted-ink hover:text-ink font-normal"
                      }`}
                    >
                      <Icon className={`w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 ${isActive ? "text-console-accent" : "text-muted-ink"}`} />
                      <span className="hidden sm:inline xl:hidden">{mode.tabletLabel}</span>
                      <span className="hidden xl:inline">{mode.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="genbiModeIndicator"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-console-accent"
                          transition={{ type: "spring", stiffness: 450, damping: 35 }}
                        />
                      )}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent
                    side="bottom"
                    align={align}
                    className="font-mono text-[11px] max-w-[calc(100vw-3rem)] truncate sm:hidden"
                  >
                    {mode.label}
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </div>

          <span className="hidden xl:flex text-[11px] font-mono text-muted-ink items-center gap-1.5 whitespace-nowrap shrink-0 py-2">
            <Activity className="w-3.5 h-3.5 text-cool shrink-0" />
            <span>Interactive GenBI Sandbox</span>
          </span>
        </div>
      </TooltipProvider>

      {/* Interactive Canvas Viewport */}
      <div className="p-3.5 sm:p-6 min-h-[320px] sm:min-h-[360px] flex flex-col justify-center">
        {/* MODE 1: CHUNKED SSE STREAM */}
        {activeMode === "chat" && (
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="console-chip">
                  HTTP/SSE STREAM (CHUNKS)
                </span>
                <span className="console-measured text-[11px] text-muted-ink">
                  {tokenCount} tokens • TTFT: &lt;180ms
                </span>
              </div>
              <button
                type="button"
                onClick={runChatStream}
                disabled={isStreaming}
                className="console-btn-secondary h-8 px-3 font-mono text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <Play className="w-3 h-3 text-console-accent" />
                {isStreaming ? "Streaming..." : "Replay SSE Stream"}
              </button>
            </div>

            <div className="console-well rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-muted-ink">
                <Bot className="w-4 h-4 text-cool" />
                <span>GenBI Assistant [Conversational Branch]</span>
              </div>
              <p className="text-xs sm:text-sm text-ink leading-relaxed font-sans">
                {streamedText}
                {isStreaming && (
                  <span className="inline-block w-1.5 h-4 ml-1 bg-console-accent animate-pulse align-middle" />
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-muted-ink pt-1">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-cool" />
                <span>Zero Frame Drops (requestAnimationFrame batching)</span>
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-cool" />
                <span>TanStack Query Invalidation hooks mounted</span>
              </span>
            </div>
          </div>
        )}

        {/* MODE 2: CUBE.JS SEMANTIC QUERY WITH RECHARTS ANIMATIONS */}
        {activeMode === "cube" && (
          <div className="space-y-4">
            {/* Top Bar: Chart Type / Metric Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1 border-b border-rule">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono font-medium text-muted-ink whitespace-nowrap">
                  Chart Type:
                </span>
                <div className="flex items-center gap-3.5 text-xs font-mono relative">
                  {(
                    [
                      { id: "area", label: "Area" },
                      { id: "line", label: "Line" },
                      { id: "bar", label: "Bar" },
                      { id: "pie", label: "Pie" },
                      { id: "scatter", label: "Scatter" },
                    ] as const
                  ).map((tab) => {
                    const isActive = selectedChart === tab.id
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleChartChange(tab.id)}
                        className={`relative pb-1.5 px-0.5 transition-colors text-[11px] whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? "text-ink font-medium"
                            : "text-muted-ink hover:text-ink font-normal"
                        }`}
                      >
                        <span>{tab.label}</span>
                        {isActive && (
                          <motion.div
                            layoutId="genbiChartTypeIndicator"
                            className="absolute bottom-0 left-0 right-0 h-[2px] bg-console-accent"
                            transition={{ type: "spring", stiffness: 450, damping: 35 }}
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={replayChartAnimation}
                  className="console-btn-secondary h-7 px-2.5 text-[11px] font-mono cursor-pointer whitespace-nowrap"
                  title="Replay chart entrance animation"
                >
                  <RefreshCw className="w-3 h-3 text-cool" />
                  <span>Replay Animation</span>
                </button>
                <span className="console-chip-cool max-w-full truncate">
                  100% Math Verification Guarantee
                </span>
              </div>
            </div>

            {/* Content Grid: Left (Cube JSON) & Right (Recharts Animated Canvas) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
              {/* Left: Cube Query JSON */}
              <div className="console-well rounded-xl p-4 font-mono text-xs text-ink flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-rule text-[11px] text-ink font-medium">
                    <span>LLM Semantic Query Schema</span>
                    <span className="text-muted-ink font-normal">Cube.js Payload</span>
                  </div>
                  <pre className="overflow-x-auto text-[11px] leading-relaxed text-ink-2 max-h-[220px]">
                    {JSON.stringify(chartConfigs[selectedChart].query, null, 2)}
                  </pre>
                </div>
                <div className="text-[11px] text-muted-ink mt-3 pt-2 border-t border-rule">
                  {chartConfigs[selectedChart].annotation}
                </div>
              </div>

              {/* Right: Rendered Recharts Component with Entrance Animation */}
              <div className="rounded-xl border border-rule bg-paper-2 p-4 flex flex-col justify-between">
                <div className="flex justify-between items-center text-xs pb-2 border-b border-rule mb-2">
                  <div className="space-y-0.5">
                    <span className="font-medium text-ink font-mono text-xs sm:text-sm block">
                      {chartConfigs[selectedChart].title}
                    </span>
                    <span className="text-[11px] text-muted-ink block font-sans">
                      {chartConfigs[selectedChart].subtitle}
                    </span>
                  </div>
                  <span className="console-chip whitespace-nowrap shrink-0">
                    {chartConfigs[selectedChart].badge}
                  </span>
                </div>

                {/* Animated Chart Canvas */}
                <div className="h-[230px] w-full pt-1">
                  {isMounted && (
                    <ResponsiveContainer
                      key={`${selectedChart}-${animationKey}`}
                      width="100%"
                      height="100%"
                    >
                      {selectedChart === "area" ? (
                        <AreaChart
                          data={chartConfigs.area.data}
                          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="colorBase" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0} />
                            </linearGradient>
                            <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                          <XAxis
                            dataKey="month"
                            stroke={axisStroke}
                            fontSize={11}
                            tickLine={false}
                          />
                          <YAxis
                            stroke={axisStroke}
                            fontSize={11}
                            tickLine={false}
                            tickFormatter={(v) => `$${v}`}
                          />
                          <RechartsTooltip content={<CustomChartTooltip />} />
                          <Area
                            type="monotone"
                            dataKey="baseARR"
                            name="Base ARR"
                            stroke="#8b5cf6"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorBase)"
                            isAnimationActive={true}
                            animationDuration={900}
                          />
                          <Area
                            type="monotone"
                            dataKey="expansionARR"
                            name="Expansion ARR"
                            stroke="#06b6d4"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorExp)"
                            isAnimationActive={true}
                            animationDuration={1100}
                          />
                        </AreaChart>
                      ) : selectedChart === "line" ? (
                        <LineChart
                          data={chartConfigs.line.data}
                          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                          <XAxis
                            dataKey="tenure"
                            stroke={axisStroke}
                            fontSize={11}
                            tickLine={false}
                          />
                          <YAxis
                            stroke={axisStroke}
                            fontSize={11}
                            domain={[95, 145]}
                            tickLine={false}
                            tickFormatter={(v) => `${v}%`}
                          />
                          <RechartsTooltip content={<CustomChartTooltip />} />
                          <Line
                            type="monotone"
                            dataKey="nrr"
                            name="NRR Rate"
                            stroke="#10b981"
                            strokeWidth={2.5}
                            dot={{ r: 4, fill: "#10b981" }}
                            activeDot={{ r: 6 }}
                            isAnimationActive={true}
                            animationDuration={900}
                          />
                          <Line
                            type="monotone"
                            dataKey="benchmark"
                            name="SaaS Median"
                            stroke="#71717a"
                            strokeDasharray="4 4"
                            strokeWidth={1.5}
                            dot={false}
                            isAnimationActive={true}
                            animationDuration={1100}
                          />
                        </LineChart>
                      ) : selectedChart === "bar" ? (
                        <BarChart
                          data={chartConfigs.bar.data}
                          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                          <XAxis
                            dataKey="region"
                            stroke={axisStroke}
                            fontSize={11}
                            tickLine={false}
                          />
                          <YAxis
                            stroke={axisStroke}
                            fontSize={11}
                            tickLine={false}
                            tickFormatter={(v) => `$${v}`}
                          />
                          <RechartsTooltip content={<CustomChartTooltip />} />
                          <Bar
                            dataKey="margin"
                            name="Gross Margin"
                            fill="#8b5cf6"
                            radius={[4, 4, 0, 0]}
                            isAnimationActive={true}
                            animationDuration={900}
                          />
                          <Bar
                            dataKey="cost"
                            name="Operating Cost"
                            fill="#f59e0b"
                            radius={[4, 4, 0, 0]}
                            isAnimationActive={true}
                            animationDuration={1100}
                          />
                        </BarChart>
                      ) : selectedChart === "pie" ? (
                        <PieChart>
                          <RechartsTooltip content={<CustomChartTooltip />} />
                          <Pie
                            data={chartConfigs.pie.data}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            nameKey="name"
                            isAnimationActive={true}
                            animationDuration={900}
                          >
                            {chartConfigs.pie.data.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Legend
                            verticalAlign="bottom"
                            height={36}
                            formatter={(value) => (
                              <span className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400">
                                {value}
                              </span>
                            )}
                          />
                        </PieChart>
                      ) : (
                        <ScatterChart
                          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                          <XAxis
                            type="number"
                            dataKey="cac"
                            name="CAC"
                            unit="$"
                            stroke={axisStroke}
                            fontSize={11}
                            tickLine={false}
                          />
                          <YAxis
                            type="number"
                            dataKey="ltv"
                            name="LTV"
                            unit="$"
                            stroke={axisStroke}
                            fontSize={11}
                            tickLine={false}
                          />
                          <ZAxis type="number" dataKey="z" range={[60, 240]} name="Deal Size" />
                          <RechartsTooltip
                            cursor={{ strokeDasharray: "3 3" }}
                            content={<CustomChartTooltip />}
                          />
                          <Scatter
                            name="Enterprise Accounts"
                            data={chartConfigs.scatter.data}
                            fill="#06b6d4"
                            isAnimationActive={true}
                            animationDuration={900}
                          />
                        </ScatterChart>
                      )}
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MODE 3: ZERO-TRUST IFRAME & IPC FIREWALL */}
        {activeMode === "iframe" && (
          <div className="space-y-4">
            {/* Simulated iFrame sandbox container */}
            <div className="rounded-xl border border-dashed border-rule-2 bg-paper-2 p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-rule">
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Lock className="w-4 h-4 text-cool shrink-0" />
                    <span className="text-xs font-mono font-medium text-ink whitespace-nowrap">
                      &lt;iframe sandbox=&quot;allow-scripts&quot;&gt;
                    </span>
                    <span className="console-chip whitespace-nowrap shrink-0">
                      Opaque Origin (null)
                    </span>
                  </div>
                  <p className="text-[11px] text-ink-2 mt-1">
                    AI-generated dashboard HTML runs without `allow-same-origin`. Direct DOM,
                    localStorage, and cookie access are physically blocked by the browser engine.
                  </p>
                </div>

                {/* Simulation Trigger Buttons */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => simulateIframeCall("valid")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ok-soft border border-rule-2 text-ok text-xs font-mono font-medium hover:bg-paper-3 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3 h-3 shrink-0" />
                    <span>Test Valid Query</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => simulateIframeCall("malicious")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bad-soft border border-rule-2 text-bad text-xs font-mono font-medium hover:bg-paper-3 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ShieldAlert className="w-3 h-3 shrink-0" />
                    <span>Test Prompt-Injection</span>
                  </button>
                </div>
              </div>

              {/* Host IPC Proxy Telemetry Console */}
              <div className="console-well rounded-xl p-4 font-mono text-xs space-y-2 text-ink-2 transition-colors">
                <div className="flex items-center justify-between text-muted-ink border-b border-rule pb-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-cool" />
                    <span className="font-medium text-ink">
                      Host postMessage IPC Proxy Guard Log
                    </span>
                  </div>
                  <span className="console-measured text-[10px] text-muted-ink">
                    {proxyLog.timestamp}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-ink">Target Endpoint:</span>
                    <span
                      className={`font-medium ${
                        proxyLog.status === "allowed"
                          ? "text-ok"
                          : proxyLog.status === "blocked"
                          ? "text-bad"
                          : "text-muted-ink"
                      }`}
                    >
                      {proxyLog.endpoint}
                    </span>
                  </div>
                  <div className="console-measured text-[10px] text-muted-ink">
                    IPC Latency:{" "}
                    <span className="text-ink font-medium">
                      {proxyLog.latency}
                    </span>
                  </div>
                </div>

                <div className="text-ink-2 text-[11px] leading-relaxed pt-1 bg-paper p-2.5 rounded-lg border border-rule">
                  {proxyLog.detail}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
