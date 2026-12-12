"use client"

import React, { useMemo } from "react"
import {
  ReactFlow,
  Background,
  useNodesState,
  useEdgesState,
  useReactFlow,
  BackgroundVariant,
  type Edge,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { CustomArchitectureNode, type CustomNode } from "./flow-node"
import { useTheme } from "@/components/theme/ThemeProvider"
import { Plus, Minus, Maximize2, RotateCcw } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const nodeTypes = {
  customNode: CustomArchitectureNode,
}

const initialNodes: CustomNode[] = [
  // Tier 1: Prompt & Orchestration
  {
    id: "prompt",
    type: "customNode",
    position: { x: 360, y: 0 },
    data: {
      title: "User Prompt & Context",
      subtitle:
        "Natural language BI query dispatched to Backend LLM Orchestrator with tenant schema.",
      badge: "INPUT LAYER",
      badgeVariant: "zinc",
    },
  },
  // Tier 2: Three Rendering Branches
  {
    id: "path-chat",
    type: "customNode",
    position: { x: 0, y: 155 },
    data: {
      title: "Path A: Token Stream",
      subtitle:
        "Chunked SSE/Fetch stream rendered progressively via Markdown. Low-latency explanations.",
      badge: "CONVERSATIONAL",
      badgeVariant: "zinc",
      metrics: "<180ms TTFT",
    },
  },
  {
    id: "path-cube",
    type: "customNode",
    position: { x: 360, y: 155 },
    data: {
      title: "Path B: Cube.js Query JSON",
      subtitle:
        "LLM outputs semantic query (measures/dimensions). Frontend validates schema & renders native chart.",
      badge: "INLINE CHART",
      badgeVariant: "emerald",
      metrics: "Zero Hallucination",
    },
  },
  {
    id: "path-iframe",
    type: "customNode",
    position: { x: 720, y: 155 },
    data: {
      title: "Path C: Sandboxed iFrame",
      subtitle:
        'Backend generates HTML/JS bundle. Rendered in <iframe sandbox="allow-scripts"> (opaque origin).',
      badge: "ZERO-TRUST UI",
      badgeVariant: "zinc",
      metrics: "No DOM Access",
    },
  },
  // Tier 3: Host IPC Proxy
  {
    id: "ipc-proxy",
    type: "customNode",
    position: { x: 720, y: 325 },
    data: {
      title: "Host Web App IPC Proxy",
      subtitle:
        "iFrame has zero network auth. Emits postMessage; Host validates schema & attaches Bearer token.",
      badge: "POSTMESSAGE BRIDGE",
      badgeVariant: "zinc",
    },
  },
  // Tier 4: Backend Allowlist Firewall
  {
    id: "backend-allowlist",
    type: "customNode",
    position: { x: 540, y: 490 },
    data: {
      title: "Backend Allowlist & Semantic API",
      subtitle:
        "Strict endpoint allowlist drops unauthorized AI-generated calls; executes verified Cube.js queries.",
      badge: "DEFENSE-IN-DEPTH",
      badgeVariant: "emerald",
      metrics: "100% Egress Governed",
    },
  },
]

function GenBIToolbar() {
  const { zoomIn, zoomOut, fitView, setViewport } = useReactFlow()

  return (
    <TooltipProvider delayDuration={100}>
      <div className="absolute bottom-4 left-4 z-20 flex flex-col rounded-xl border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-900 overflow-visible transition-colors">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => zoomIn({ duration: 300 })}
              className="flex h-8 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors border-b border-zinc-200 dark:border-zinc-800 rounded-t-xl"
              aria-label="Zoom In"
            >
              <Plus className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Zoom In (+)</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => zoomOut({ duration: 300 })}
              className="flex h-8 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors border-b border-zinc-200 dark:border-zinc-800"
              aria-label="Zoom Out"
            >
              <Minus className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Zoom Out (-)</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => fitView({ padding: 0.18, duration: 400 })}
              className="flex h-8 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors border-b border-zinc-200 dark:border-zinc-800"
              aria-label="Fit View"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Fit to View</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => setViewport({ x: 0, y: 0, zoom: 0.9 }, { duration: 400 })}
              className="flex h-8 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors rounded-b-xl"
              aria-label="Reset View"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Reset Graph</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}

export function GenBIArchitectureFlow() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  const [nodes, , onNodesChange] = useNodesState(initialNodes)

  const edges: Edge[] = useMemo(() => {
    const zincStroke = "var(--console-rule-2)"
    const emeraldStroke = "var(--console-cool)"

    return [
      {
        id: "e-chat",
        source: "prompt",
        target: "path-chat",
        animated: true,
        style: { stroke: zincStroke, strokeWidth: 2 },
      },
      {
        id: "e-cube",
        source: "prompt",
        target: "path-cube",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
      },
      {
        id: "e-iframe",
        source: "prompt",
        target: "path-iframe",
        animated: true,
        style: { stroke: zincStroke, strokeWidth: 2 },
      },
      {
        id: "e-cube-be",
        source: "path-cube",
        target: "backend-allowlist",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
      },
      {
        id: "e-iframe-ipc",
        source: "path-iframe",
        target: "ipc-proxy",
        animated: true,
        style: { stroke: zincStroke, strokeWidth: 2 },
      },
      {
        id: "e-ipc-be",
        source: "ipc-proxy",
        target: "backend-allowlist",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
      },
    ]
  }, [isDark])

  const [edgesState, , onEdgesChange] = useEdgesState(edges)

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 pb-2">
        <div className="space-y-1 max-w-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-sm font-medium text-ink">
              Multi-Modal GenBI &amp; Zero-Trust Sandbox Flow
            </h3>
            <span className="console-chip console-chip-cool console-measured whitespace-nowrap shrink-0">
              Interactive Graph
            </span>
          </div>
          <p className="text-xs text-ink-2 leading-relaxed">
            Single prompt routing to 3 distinct branches with host-governed postMessage IPC and backend allowlists.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs console-measured text-muted-ink shrink-0 md:justify-end">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-rule-2 shrink-0" /> Stream / Sandbox IPC
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-cool shrink-0" /> Semantic &amp; Allowlist API
          </span>
        </div>
      </div>

      <div className="h-[380px] sm:h-[520px] lg:h-[640px] w-full rounded-[10px] border border-rule bg-paper overflow-hidden relative transition-colors">
        <ReactFlow
          key={resolvedTheme}
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.18 }}
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={18}
            size={1.5}
            color="var(--console-rule)"
          />
          <GenBIToolbar />
        </ReactFlow>

        <div className="hidden sm:block console-measured absolute top-4 right-4 z-10 pointer-events-none bg-paper-2/90 border border-rule px-3 py-1 rounded-[6px] text-[11px] text-muted-ink backdrop-blur">
          Interactive Canvas (Scroll to Zoom / Drag to Pan)
        </div>
      </div>
    </div>
  )
}
