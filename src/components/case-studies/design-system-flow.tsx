"use client"

import React, { useMemo, useState } from "react"
import {
  ReactFlow,
  Background,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
  type Edge,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { CustomArchitectureNode, type CustomNode } from "./flow-node"
import { ConsoleFlowToolbar, MobileArchitectureSteps } from "./mobile-architecture-steps"
import { useTheme } from "@/components/theme/ThemeProvider"

const nodeTypes = {
  customNode: CustomArchitectureNode,
}

const initialNodes: CustomNode[] = [
  {
    id: "1",
    type: "customNode",
    position: { x: 260, y: 0 },
    data: {
      title: "Figma Design Tokens",
      subtitle:
        "Colors, spacing scale, typography, and border radii exported into Tailwind preset.",
      badge: "PHASE 1: FOUNDATION",
      badgeVariant: "zinc",
    },
  },
  {
    id: "2",
    type: "customNode",
    position: { x: 260, y: 140 },
    data: {
      title: "Primitives & Composites (@internal/ui)",
      subtitle: "Figma specs converted into pure Tailwind + TS components. Zero runtime CSS.",
      badge: "PRIMITIVES & COMPOSITES",
      badgeVariant: "emerald",
      metrics: "0kb Runtime",
    },
  },
  {
    id: "3",
    type: "customNode",
    position: { x: 40, y: 300 },
    data: {
      title: "Dual Coexistence Migration",
      subtitle:
        "Screen-by-screen refactor across sprints. Scoped JSS resets prevent CSS collisions.",
      badge: "PHASE 2: SPRINT ROLLOUT",
      badgeVariant: "zinc",
    },
  },
  {
    id: "4",
    type: "customNode",
    position: { x: 480, y: 300 },
    data: {
      title: "TipTap RTE & Checklists",
      subtitle:
        "Replaced legacy Quill. Custom slash commands and in-house checkbox nodes.",
      badge: "RICH TEXT ENGINE",
      badgeVariant: "zinc",
      metrics: "-85KB Gzip",
    },
  },
  {
    id: "5",
    type: "customNode",
    position: { x: 260, y: 470 },
    data: {
      title: "react-scan Profiling",
      subtitle:
        "Audited render cycles, memoized high-frequency tables, and stabilized props.",
      badge: "PERF AUDIT",
      badgeVariant: "emerald",
      metrics: "-60% Rerenders",
    },
  },
  {
    id: "6",
    type: "customNode",
    position: { x: 260, y: 620 },
    data: {
      title: "MUI v4 Deprecated ➔ React 19",
      subtitle:
        "Removed @material-ui/core. Unblocked React 19 compiler and server actions.",
      badge: "PHASE 3: COMPLETE",
      badgeVariant: "emerald",
      metrics: "Bundle -58.9%",
    },
  },
]

export function DesignSystemFlow() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const [showMobileGraph, setShowMobileGraph] = useState(false)

  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const mobileSteps = useMemo(
    () =>
      initialNodes.map((n) => ({
        id: n.id,
        title: n.data.title,
        subtitle: n.data.subtitle,
        badge: n.data.badge ?? "STAGE",
        metrics: n.data.metrics,
        highlight: n.data.badgeVariant === "emerald",
      })),
    []
  )

  const edges = useMemo<Edge[]>(() => {
    const zincStroke = "var(--console-rule-2)"
    const emeraldStroke = "var(--console-cool)"

    return [
      {
        id: "e1-2",
        source: "1",
        target: "2",
        animated: true,
        style: { stroke: zincStroke, strokeWidth: 2 },
      },
      {
        id: "e2-3",
        source: "2",
        target: "3",
        animated: true,
        style: { stroke: zincStroke, strokeWidth: 2 },
      },
      {
        id: "e2-4",
        source: "2",
        target: "4",
        animated: true,
        style: { stroke: zincStroke, strokeWidth: 2 },
      },
      {
        id: "e3-5",
        source: "3",
        target: "5",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
      },
      {
        id: "e4-5",
        source: "4",
        target: "5",
        animated: true,
        style: { stroke: emeraldStroke, strokeWidth: 2 },
      },
      {
        id: "e5-6",
        source: "5",
        target: "6",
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
              Design System Migration Pipeline
            </h3>
            <span className="console-chip console-chip-cool console-measured whitespace-nowrap shrink-0">
              Interactive Graph
            </span>
          </div>
          <p className="text-xs text-ink-2 leading-relaxed">
            Architectural sequence from Figma design tokens to Material-UI v4 deprecation and React 19 modernization.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs console-measured text-muted-ink shrink-0 md:justify-end">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-rule-2 shrink-0" /> Migration Stages
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span className="h-2 w-2 rounded-full bg-cool shrink-0" /> Verified Outcome
          </span>
        </div>
      </div>

      <MobileArchitectureSteps
        steps={mobileSteps}
        showGraph={showMobileGraph}
        onToggleGraph={() => setShowMobileGraph((v) => !v)}
      />

      <div
        className={`${
          showMobileGraph ? "block" : "hidden sm:block"
        } h-[420px] sm:h-[520px] lg:h-[640px] w-full rounded-[10px] border border-rule bg-paper overflow-hidden relative transition-colors`}
      >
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
          <ConsoleFlowToolbar fitPadding={0.18} />
        </ReactFlow>

        <div className="hidden sm:block console-measured absolute top-4 right-4 z-10 pointer-events-none bg-paper-2/90 border border-rule px-3 py-1 rounded-[6px] text-[11px] text-muted-ink backdrop-blur">
          Interactive Canvas (Scroll to Zoom / Drag to Pan)
        </div>
      </div>
    </div>
  )
}
