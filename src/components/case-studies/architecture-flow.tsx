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
    const cardBg = isDark ? "#09090b" : "#ffffff"
    const titleColor = isDark ? "text-zinc-100" : "text-zinc-950"
    const subColor = isDark ? "text-zinc-400" : "text-zinc-600"
    const shadowStyle = isDark
      ? "0 4px 16px rgba(0, 0, 0, 0.4)"
      : "0 4px 16px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)"

    return [
      {
        id: "1",
        position: { x: 40, y: 30 },
        data: {
          label: (
            <div className="text-left font-sans select-none">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                <span className={isDark ? "text-red-400" : "text-red-600 font-extrabold"}>
                  Untrusted Context
                </span>
              </div>
              <div className={`text-sm font-bold ${titleColor} mt-1`}>Host Page DOM</div>
              <div className={`text-[11px] ${subColor} font-mono mt-0.5`}>LinkedIn / Salesforce / Web</div>
            </div>
          ),
        },
        style: {
          background: cardBg,
          border: isDark ? "2px solid #ef4444" : "2px solid #dc2626",
          borderRadius: "12px",
          padding: "14px",
          width: 250,
          boxShadow: `${shadowStyle}, 0 0 0 1px ${isDark ? "rgba(239, 68, 68, 0.2)" : "rgba(220, 38, 38, 0.15)"}`,
        },
      },
      {
        id: "2",
        position: { x: 40, y: 190 },
        data: {
          label: (
            <div className="text-left font-sans select-none">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider">
                <span className={isDark ? "text-amber-400" : "text-amber-600 font-extrabold"}>
                  DOM Bridge
                </span>
              </div>
              <div className={`text-sm font-bold ${titleColor} mt-1`}>Content Script</div>
              <div className={`text-[11px] ${subColor} font-mono mt-0.5`}>Scraper & MutationObserver</div>
            </div>
          ),
        },
        style: {
          background: cardBg,
          border: isDark ? "2px solid #f59e0b" : "2px solid #d97706",
          borderRadius: "12px",
          padding: "14px",
          width: 250,
          boxShadow: `${shadowStyle}, 0 0 0 1px ${isDark ? "rgba(245, 158, 11, 0.2)" : "rgba(217, 119, 6, 0.15)"}`,
        },
      },
      {
        id: "3",
        position: { x: 450, y: 190 },
        data: {
          label: (
            <div className="text-left font-sans select-none">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider">
                <Shield className={`h-3 w-3 ${isDark ? "text-emerald-400" : "text-emerald-600"}`} />
                <span className={isDark ? "text-emerald-400" : "text-emerald-600 font-extrabold"}>
                  CSS & DOM Isolation
                </span>
              </div>
              <div className={`text-sm font-bold ${titleColor} mt-1`}>Sandboxed iFrame</div>
              <div className={`text-[11px] ${subColor} font-mono mt-0.5`}>React + Tailwind UI (Zero Bleed)</div>
            </div>
          ),
        },
        style: {
          background: cardBg,
          border: isDark ? "2px solid #10b981" : "2px solid #059669",
          borderRadius: "12px",
          padding: "14px",
          width: 260,
          boxShadow: `${shadowStyle}, 0 0 0 1px ${isDark ? "rgba(16, 185, 129, 0.2)" : "rgba(5, 150, 105, 0.15)"}`,
        },
      },
      {
        id: "4",
        position: { x: 245, y: 350 },
        data: {
          label: (
            <div className="text-left font-sans select-none">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider">
                <Lock className={`h-3 w-3 ${isDark ? "text-purple-400" : "text-purple-600"}`} />
                <span className={isDark ? "text-purple-400" : "text-purple-600 font-extrabold"}>
                  Zero-Trust Firewall
                </span>
              </div>
              <div className={`text-sm font-bold ${titleColor} mt-1`}>Manifest V3 Service Worker</div>
              <div className={`text-[11px] ${subColor} font-mono mt-0.5`}>Allowlist Check & Token Vault</div>
            </div>
          ),
        },
        style: {
          background: cardBg,
          border: isDark ? "2px solid #8b5cf6" : "2px solid #7c3aed",
          borderRadius: "12px",
          padding: "14px",
          width: 280,
          boxShadow: `${shadowStyle}, 0 0 0 1px ${isDark ? "rgba(139, 92, 246, 0.2)" : "rgba(124, 58, 237, 0.15)"}`,
        },
      },
      {
        id: "5",
        position: { x: 245, y: 505 },
        data: {
          label: (
            <div className="text-left font-sans select-none">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider">
                <Server className={`h-3 w-3 ${isDark ? "text-sky-400" : "text-sky-600"}`} />
                <span className={isDark ? "text-sky-400" : "text-sky-600 font-extrabold"}>
                  Secure Enterprise API
                </span>
              </div>
              <div className={`text-sm font-bold ${titleColor} mt-1`}>Dedicated Backend API</div>
              <div className={`text-[11px] ${subColor} font-mono mt-0.5`}>https://api.taghash.io/v1</div>
            </div>
          ),
        },
        style: {
          background: cardBg,
          border: isDark ? "2px solid #0284c7" : "2px solid #0284c7",
          borderRadius: "12px",
          padding: "14px",
          width: 280,
          boxShadow: `${shadowStyle}, 0 0 0 1px ${isDark ? "rgba(2, 132, 199, 0.2)" : "rgba(2, 132, 199, 0.15)"}`,
        },
      },
    ]
  }, [isDark])

  const edges = useMemo<Edge[]>(() => {
    return [
      {
        id: "e1-2",
        source: "1",
        target: "2",
        label: "DOM Mutations",
        animated: true,
        style: {
          stroke: isDark ? "#f59e0b" : "#d97706",
          strokeWidth: 2.5,
        },
        labelStyle: {
          fill: isDark ? "#fbbf24" : "#92400e",
          fontFamily: "monospace",
          fontSize: 11,
          fontWeight: 700,
        },
        labelBgStyle: {
          fill: isDark ? "#09090b" : "#ffffff",
          fillOpacity: 0.98,
          stroke: isDark ? "#78350f" : "#fde68a",
          strokeWidth: 1.5,
        },
        labelBgPadding: [8, 4] as [number, number],
        labelBgBorderRadius: 6,
      },
      {
        id: "e2-3",
        source: "2",
        target: "3",
        label: "postMessage(originCheck)",
        animated: true,
        style: {
          stroke: isDark ? "#38bdf8" : "#0284c7",
          strokeWidth: 2.5,
        },
        labelStyle: {
          fill: isDark ? "#38bdf8" : "#0369a1",
          fontFamily: "monospace",
          fontSize: 11,
          fontWeight: 700,
        },
        labelBgStyle: {
          fill: isDark ? "#09090b" : "#ffffff",
          fillOpacity: 0.98,
          stroke: isDark ? "#0369a1" : "#bae6fd",
          strokeWidth: 1.5,
        },
        labelBgPadding: [8, 4] as [number, number],
        labelBgBorderRadius: 6,
      },
      {
        id: "e3-4",
        source: "3",
        target: "4",
        label: "chrome.runtime.sendMessage",
        animated: true,
        style: {
          stroke: isDark ? "#a855f7" : "#7c3aed",
          strokeWidth: 2.5,
        },
        labelStyle: {
          fill: isDark ? "#c084fc" : "#6d28d9",
          fontFamily: "monospace",
          fontSize: 11,
          fontWeight: 700,
        },
        labelBgStyle: {
          fill: isDark ? "#09090b" : "#ffffff",
          fillOpacity: 0.98,
          stroke: isDark ? "#581c87" : "#ddd6fe",
          strokeWidth: 1.5,
        },
        labelBgPadding: [8, 4] as [number, number],
        labelBgBorderRadius: 6,
      },
      {
        id: "e4-5",
        source: "4",
        target: "5",
        label: "Authorized fetch (Bearer Attached)",
        animated: true,
        style: {
          stroke: isDark ? "#10b981" : "#059669",
          strokeWidth: 2.5,
        },
        labelStyle: {
          fill: isDark ? "#34d399" : "#047857",
          fontFamily: "monospace",
          fontSize: 11,
          fontWeight: 700,
        },
        labelBgStyle: {
          fill: isDark ? "#09090b" : "#ffffff",
          fillOpacity: 0.98,
          stroke: isDark ? "#064e3b" : "#a7f3d0",
          strokeWidth: 1.5,
        },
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
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Interactive Manifest V3 Topology Flow
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold whitespace-nowrap shrink-0">
              Pan & Zoom Enabled
            </span>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Click, drag, and inspect the 4-tier security isolation boundaries from untrusted Host DOM to enterprise API.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono text-zinc-600 dark:text-zinc-400 shrink-0 md:justify-end">
          <span className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-red-500 shrink-0" /> Host
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" /> Scraper
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" /> iFrame
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-purple-500 shrink-0" /> Worker
          </span>
        </div>
      </div>

      {/* Canvas Box */}
      <div className="h-[540px] w-full rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 overflow-hidden shadow-inner relative transition-colors duration-200">
        <ReactFlow
          key={resolvedTheme}
          nodes={nodes}
          edges={edges}
          fitView
          fitViewOptions={{ padding: 0.16 }}
          attributionPosition="bottom-right"
        >
          <Background
            color={isDark ? "#27272a" : "#cbd5e1"}
            gap={20}
            size={1.5}
          />
          <CustomFlowToolbar />
        </ReactFlow>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs pt-1">
        <div className="p-3.5 rounded-lg border border-red-500/30 bg-red-500/10 text-zinc-800 dark:text-zinc-300">
          <div className="text-red-600 dark:text-red-400 font-bold mb-1">1. Untrusted Boundary</div>
          <div className="text-[11px] leading-relaxed">The host webpage DOM is treated as potentially adversarial. Zero auth headers or internal states reside here.</div>
        </div>
        <div className="p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-zinc-800 dark:text-zinc-300">
          <div className="text-emerald-600 dark:text-emerald-400 font-bold mb-1">2. Sandboxed iFrame</div>
          <div className="text-[11px] leading-relaxed">React app executes in a sandboxed frame with its own CSS scope. Prevents host CSS bleeding and DOM inspection.</div>
        </div>
        <div className="p-3.5 rounded-lg border border-purple-500/30 bg-purple-500/10 text-zinc-800 dark:text-zinc-300">
          <div className="text-purple-600 dark:text-purple-400 font-bold mb-1">3. Background Firewall</div>
          <div className="text-[11px] leading-relaxed">The MV3 Service Worker validates sender origin, inspects URL allowlists, and injects auth credentials securely.</div>
        </div>
      </div>
    </div>
  )
}
