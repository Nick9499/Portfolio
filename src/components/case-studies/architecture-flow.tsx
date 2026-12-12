"use client"

import React, { useMemo, useState } from "react"
import {
  ReactFlow,
  Background,
  useReactFlow,
  type Node,
  type Edge,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import {
  Shield,
  Lock,
  Server,
  Plus,
  Minus,
  Maximize2,
  RotateCcw,
} from "lucide-react"
import { useTheme } from "@/components/theme/ThemeProvider"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

function CustomFlowToolbar() {
  const { zoomIn, zoomOut, fitView } = useReactFlow()

  return (
    <TooltipProvider delayDuration={100}>
      <div className="absolute bottom-4 left-4 z-20 flex flex-col rounded-xl border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-900 overflow-visible transition-colors">
        {/* Zoom In */}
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

        {/* Zoom Out */}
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

        {/* Fit View */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => fitView({ duration: 400, padding: 0.16 })}
              className="flex h-8 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors border-b border-zinc-200 dark:border-zinc-800"
              aria-label="Fit to View"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Fit to Canvas</TooltipContent>
        </Tooltip>

        {/* Reset / Center */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => fitView({ duration: 400, padding: 0.2 })}
              className="flex h-8 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors rounded-b-xl"
              aria-label="Reset View"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Reset Orientation</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}

export function ArchitectureFlow() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  const nodes = useMemo<Node[]>(() => {
    const cardBg = "var(--console-paper-2)"
    const titleColor = "text-ink"
    const subColor = "text-ink-2"
    const shadowStyle = "none"
    const zincBorder = "1px solid var(--console-rule)"
    const emeraldBorder = "1px solid var(--console-cool)"

    return [
      {
        id: "1",
        position: { x: 40, y: 30 },
        data: {
          label: (
            <div className="text-left font-sans select-none">
              <div className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Untrusted Context
              </div>
              <div className={`text-sm font-semibold ${titleColor} mt-1`}>Host Page DOM</div>
              <div className={`text-[11px] ${subColor} font-mono mt-0.5`}>LinkedIn / Salesforce / Web</div>
            </div>
          ),
        },
        style: {
          background: cardBg,
          border: zincBorder,
          borderRadius: "12px",
          padding: "14px",
          width: 250,
          boxShadow: shadowStyle,
        },
      },
      {
        id: "2",
        position: { x: 40, y: 190 },
        data: {
          label: (
            <div className="text-left font-sans select-none">
              <div className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                DOM Bridge
              </div>
              <div className={`text-sm font-semibold ${titleColor} mt-1`}>Content Script</div>
              <div className={`text-[11px] ${subColor} font-mono mt-0.5`}>Scraper &amp; MutationObserver</div>
            </div>
          ),
        },
        style: {
          background: cardBg,
          border: zincBorder,
          borderRadius: "12px",
          padding: "14px",
          width: 250,
          boxShadow: shadowStyle,
        },
      },
      {
        id: "3",
        position: { x: 450, y: 190 },
        data: {
          label: (
            <div className="text-left font-sans select-none">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-console-accent">
                <Shield className="h-3 w-3" />
                <span>CSS &amp; DOM Isolation</span>
              </div>
              <div className={`text-sm font-semibold ${titleColor} mt-1`}>Sandboxed iFrame</div>
              <div className={`text-[11px] ${subColor} font-mono mt-0.5`}>React + Tailwind UI (Zero Bleed)</div>
            </div>
          ),
        },
        style: {
          background: cardBg,
          border: emeraldBorder,
          borderRadius: "12px",
          padding: "14px",
          width: 260,
          boxShadow: shadowStyle,
        },
      },
      {
        id: "4",
        position: { x: 245, y: 350 },
        data: {
          label: (
            <div className="text-left font-sans select-none">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-cool">
                <Lock className="h-3 w-3" />
                <span>Zero-Trust Firewall</span>
              </div>
              <div className={`text-sm font-semibold ${titleColor} mt-1`}>Manifest V3 Service Worker</div>
              <div className={`text-[11px] ${subColor} font-mono mt-0.5`}>Allowlist Check &amp; Token Vault</div>
            </div>
          ),
        },
        style: {
          background: cardBg,
          border: emeraldBorder,
          borderRadius: "12px",
          padding: "14px",
          width: 280,
          boxShadow: shadowStyle,
        },
      },
      {
        id: "5",
        position: { x: 245, y: 505 },
        data: {
          label: (
            <div className="text-left font-sans select-none">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink-2">
                <Server className="h-3 w-3 text-cool" />
                <span>Secure Enterprise API</span>
              </div>
              <div className={`text-sm font-semibold ${titleColor} mt-1`}>Dedicated Backend API</div>
              <div className={`text-[11px] ${subColor} font-mono mt-0.5`}>https://api.taghash.io/v1</div>
            </div>
          ),
        },
        style: {
          background: cardBg,
          border: zincBorder,
          borderRadius: "12px",
          padding: "14px",
          width: 280,
          boxShadow: shadowStyle,
        },
      },
    ]
  }, [isDark])

  const edges = useMemo<Edge[]>(() => {
    const zincStroke = "var(--console-rule-2)"
    const emeraldStroke = "var(--console-cool)"
    const labelColor = "var(--console-ink-2)"
    const emeraldLabelColor = "var(--console-cool)"
    const bgFill = "var(--console-paper-2)"
    const borderZinc = "var(--console-rule)"
    const borderEmerald = "var(--console-cool)"

    return [
      {
        id: "e1-2",
        source: "1",
        target: "2",
        label: "DOM Mutations",
        animated: true,
        style: { stroke: zincStroke, strokeWidth: 2 },
        labelStyle: { fill: labelColor, fontFamily: "monospace", fontSize: 11, fontWeight: 500 },
        labelBgStyle: { fill: bgFill, fillOpacity: 0.98, stroke: borderZinc, strokeWidth: 1 },
        labelBgPadding: [8, 4] as [number, number],
        labelBgBorderRadius: 6,
      },
      {
        id: "e2-3",
        source: "2",
        target: "3",
        label: "postMessage(originCheck)",
        animated: true,
        style: { stroke: zincStroke, strokeWidth: 2 },
        labelStyle: { fill: labelColor, fontFamily: "monospace", fontSize: 11, fontWeight: 500 },
        labelBgStyle: { fill: bgFill, fillOpacity: 0.98, stroke: borderZinc, strokeWidth: 1 },
        labelBgPadding: [8, 4] as [number, number],
        labelBgBorderRadius: 6,
      },
      {
        id: "e3-4",
        source: "3",
        target: "4",
        label: "chrome.runtime.sendMessage",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
        labelStyle: { fill: emeraldLabelColor, fontFamily: "monospace", fontSize: 11, fontWeight: 500 },
        labelBgStyle: { fill: bgFill, fillOpacity: 0.98, stroke: borderEmerald, strokeWidth: 1 },
        labelBgPadding: [8, 4] as [number, number],
        labelBgBorderRadius: 6,
      },
      {
        id: "e4-5",
        source: "4",
        target: "5",
        label: "Authorized fetch (Bearer Attached)",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
        labelStyle: { fill: emeraldLabelColor, fontFamily: "monospace", fontSize: 11, fontWeight: 500 },
        labelBgStyle: { fill: bgFill, fillOpacity: 0.98, stroke: borderEmerald, strokeWidth: 1 },
        labelBgPadding: [8, 4] as [number, number],
        labelBgBorderRadius: 6,
      },
    ]
  }, [isDark])

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 pb-2">
        <div className="space-y-1 max-w-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-sm font-medium text-ink">
              Interactive Manifest V3 Topology Flow
            </h3>
            <span className="console-chip console-chip-cool console-measured whitespace-nowrap shrink-0">
              Pan &amp; Zoom Enabled
            </span>
          </div>
          <p className="text-xs text-ink-2 leading-relaxed">
            Inspect the 4-tier security isolation boundaries from untrusted Host DOM to enterprise API.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs console-measured text-muted-ink shrink-0 md:justify-end">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-rule-2 shrink-0" /> Host / API
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-cool shrink-0" /> Security Boundary
          </span>
        </div>
      </div>

      {/* Canvas Box */}
      <div className="h-[380px] sm:h-[480px] lg:h-[540px] w-full rounded-[10px] border border-rule bg-paper overflow-hidden relative transition-colors duration-200">
        <ReactFlow
          key={resolvedTheme}
          nodes={nodes}
          edges={edges}
          fitView
          fitViewOptions={{ padding: 0.16 }}
          attributionPosition="bottom-right"
        >
          <Background
            color="var(--console-rule)"
            gap={20}
            size={1.5}
          />
          <CustomFlowToolbar />
        </ReactFlow>
      </div>

      <div className="console-panels grid-cols-1 md:grid-cols-3 text-xs pt-0">
        <div className="console-panel-cell p-3.5">
          <div className="text-ink font-medium mb-1">1. Untrusted Boundary</div>
          <div className="text-xs text-ink-2 leading-relaxed">The host webpage DOM is treated as adversarial. Zero auth headers or internal state reside here.</div>
        </div>
        <div className="console-well p-3.5">
          <div className="text-cool font-medium mb-1">2. Sandboxed iFrame</div>
          <div className="text-xs text-ink-2 leading-relaxed">React app executes in a sandboxed frame with its own CSS scope, preventing CSS bleeding.</div>
        </div>
        <div className="console-well p-3.5">
          <div className="text-console-accent font-medium mb-1">3. Background Firewall</div>
          <div className="text-xs text-ink-2 leading-relaxed">The MV3 Service Worker validates sender origin, checks URL allowlists, and injects credentials.</div>
        </div>
      </div>
    </div>
  )
}
