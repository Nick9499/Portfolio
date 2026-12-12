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
import { CustomArchitectureNode, type CustomNode } from "@/components/case-studies/flow-node"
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
  // Tier 1: Edge Frontend on Vercel
  {
    id: "vercel-spa",
    type: "customNode",
    position: { x: 370, y: 0 },
    data: {
      title: "Vercel SPA (React 19 + TanStack Router)",
      subtitle:
        "Deployed at searchy-frontend.vercel.app. Rewrites /api/* & /health at the edge to EC2 with Zero-CORS.",
      badge: "VERCEL EDGE",
      badgeVariant: "zinc",
      metrics: "Vite 6 + Radix UI",
    },
  },
  // Tier 2: Caddy Reverse Proxy on EC2
  {
    id: "caddy-tls",
    type: "customNode",
    position: { x: 370, y: 155 },
    data: {
      title: "Caddy 2 Reverse Proxy (TLS Edge)",
      subtitle:
        "Exposes :80/:443 on EC2 t3.micro (searchy-api.duckdns.org). Auto Let's Encrypt / ZeroSSL HTTPS to app:5000.",
      badge: "AWS EC2 INGRESS",
      badgeVariant: "emerald",
      metrics: "Auto HTTPS",
    },
  },
  // Tier 3: Express 5 Core App Container
  {
    id: "express-api",
    type: "customNode",
    position: { x: 370, y: 315 },
    data: {
      title: "Express 5 Core API (Node.js 24)",
      subtitle:
        "GHCR Docker image (esbuild bundle). Enforces Turnstile, rate limits (trust proxy), JWT/Cookie auth & RBAC.",
      badge: "COMPUTE CONTAINER",
      badgeVariant: "emerald",
      metrics: "Port 5000 (Internal)",
    },
  },
  // Tier 4: Internal Docker & AWS Services
  {
    id: "openbao",
    type: "customNode",
    position: { x: -165, y: 495 },
    data: {
      title: "OpenBao Secrets & Transit",
      subtitle:
        "Vault engine on Raft storage (192MB RAM limit). Issues 1h AppRole tokens & encrypts OAuth secrets (searchy-app-key).",
      badge: "ZERO-TRUST VAULT",
      badgeVariant: "zinc",
      metrics: "Port 8200 (Internal)",
    },
  },
  {
    id: "postgres-redis",
    type: "customNode",
    position: { x: 195, y: 495 },
    data: {
      title: "Postgres 17 + Redis 7 (BullMQ)",
      subtitle:
        "Drizzle ORM schema + Redis queues running async Google Drive imports & midnight trash purge cron jobs.",
      badge: "DATA & QUEUES",
      badgeVariant: "zinc",
      metrics: "5432 / 6379 Internal",
    },
  },
  {
    id: "aws-s3",
    type: "customNode",
    position: { x: 555, y: 495 },
    data: {
      title: "AWS S3 Object Storage",
      subtitle:
        "Stores user uploads, synced Google Drive imports & AI-generated artifacts via S3 presigned URLs.",
      badge: "AWS S3 BUCKET",
      badgeVariant: "emerald",
      metrics: "Presigned URLs",
    },
  },
  {
    id: "ai-sdk",
    type: "customNode",
    position: { x: 915, y: 495 },
    data: {
      title: "Vercel AI SDK + Document Engine",
      subtitle:
        "Streams Gemini & Groq tool calls, Tavily web search, and generates native PDF, DOCX, XLSX & PPTX files.",
      badge: "AGENTIC AI LAYER",
      badgeVariant: "emerald",
      metrics: "NDJSON Streaming",
    },
  },
]

function SearchyFlowToolbar() {
  const { zoomIn, zoomOut, fitView, setViewport } = useReactFlow()

  return (
    <TooltipProvider delayDuration={100}>
      <div className="absolute bottom-4 left-4 z-20 flex flex-col rounded-xl border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-900 overflow-visible transition-colors">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => zoomIn()}
              className="p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white border-b border-zinc-200 dark:border-zinc-800 transition-colors rounded-t-xl cursor-pointer"
              aria-label="Zoom in"
            >
              <Plus className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p className="font-mono text-xs">Zoom In</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => zoomOut()}
              className="p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white border-b border-zinc-200 dark:border-zinc-800 transition-colors cursor-pointer"
              aria-label="Zoom out"
            >
              <Minus className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p className="font-mono text-xs">Zoom Out</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => fitView({ padding: 0.16, duration: 400 })}
              className="p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white border-b border-zinc-200 dark:border-zinc-800 transition-colors cursor-pointer"
              aria-label="Fit view"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p className="font-mono text-xs">Fit to Screen</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => setViewport({ x: 0, y: 0, zoom: 0.72 }, { duration: 400 })}
              className="p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors rounded-b-xl cursor-pointer"
              aria-label="Reset diagram view"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p className="font-mono text-xs">Reset View</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}

export function SearchyArchitectureFlow() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  const [nodes, , onNodesChange] = useNodesState(initialNodes)

  const edges: Edge[] = useMemo(() => {
    const emeraldStroke = "var(--console-cool)"
    const zincStroke = "var(--console-rule-2)"

    return [
      {
        id: "e-vercel-caddy",
        source: "vercel-spa",
        target: "caddy-tls",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
      },
      {
        id: "e-caddy-api",
        source: "caddy-tls",
        target: "express-api",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
      },
      {
        id: "e-api-openbao",
        source: "express-api",
        target: "openbao",
        animated: true,
        style: { stroke: zincStroke, strokeWidth: 2 },
      },
      {
        id: "e-api-pg",
        source: "express-api",
        target: "postgres-redis",
        animated: true,
        style: { stroke: zincStroke, strokeWidth: 2 },
      },
      {
        id: "e-api-s3",
        source: "express-api",
        target: "aws-s3",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
      },
      {
        id: "e-api-ai",
        source: "express-api",
        target: "ai-sdk",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
      },
    ]
  }, [isDark])

  const [, , onEdgesChange] = useEdgesState(edges)

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 pb-2">
        <div className="space-y-1 max-w-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-sm font-medium text-ink">
              End-to-End Vercel + AWS EC2 Production Topology
            </h3>
            <span className="console-chip console-chip-cool console-measured whitespace-nowrap shrink-0">
              Interactive Graph
            </span>
          </div>
          <p className="text-xs text-ink-2 leading-relaxed">
            Vercel edge rewrites route traffic into Caddy HTTPS on EC2 t3.micro, backed by internal Docker services, OpenBao Vault, and AWS S3.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs console-measured text-muted-ink shrink-0 md:justify-end">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-cool shrink-0" /> Public Edge / AWS Cloud
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-rule-2 shrink-0" /> Internal Docker Network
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
          fitViewOptions={{ padding: 0.16 }}
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={18}
            size={1.5}
            color="var(--console-rule)"
          />
          <SearchyFlowToolbar />
        </ReactFlow>

        <div className="hidden sm:block console-measured absolute top-4 right-4 z-10 pointer-events-none bg-paper-2/90 border border-rule px-3 py-1 rounded-[6px] text-[11px] text-muted-ink backdrop-blur">
          Interactive Canvas (Scroll to Zoom / Drag to Pan)
        </div>
      </div>
    </div>
  )
}
