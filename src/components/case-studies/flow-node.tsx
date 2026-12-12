"use client"

import React, { memo } from "react"
import { Handle, Position, type NodeProps, type Node } from "@xyflow/react"

export interface FlowNodeData extends Record<string, unknown> {
  title: string
  subtitle: string
  badge: string
  badgeVariant?: "sky" | "emerald" | "amber" | "violet" | "zinc"
  metrics?: string
}

export type CustomNode = Node<FlowNodeData, "customNode">

export const CustomArchitectureNode = memo(
  ({ data }: NodeProps<CustomNode>) => {
    const badgeStyles = {
      sky: "border-sky-500/40 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-400",
      emerald: "border-emerald-500/40 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400",
      amber: "border-amber-500/40 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400",
      violet: "border-violet-500/40 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-400",
      zinc: "border-zinc-300 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200",
    }[data.badgeVariant || "sky"]

    const accentBorder = {
      sky: "hover:border-sky-500/60",
      emerald: "hover:border-emerald-500/60",
      amber: "hover:border-amber-500/60",
      violet: "hover:border-violet-500/60",
      zinc: "hover:border-zinc-400 dark:hover:border-zinc-600",
    }[data.badgeVariant || "sky"]

    return (
      <div className={`w-80 rounded-xl border border-zinc-200 bg-white p-4 shadow-md transition-all hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950/95 dark:shadow-2xl backdrop-blur-md ${accentBorder}`}>
        <Handle
          type="target"
          position={Position.Top}
          className="!bg-zinc-400 dark:!bg-zinc-600 !w-2.5 !h-2.5 !border-white dark:!border-zinc-950"
        />

        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span
            className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${badgeStyles}`}
          >
            {data.badge}
          </span>
          {data.metrics && (
            <span className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 whitespace-nowrap shrink-0">
              {data.metrics}
            </span>
          )}
        </div>

        <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{data.title}</div>
        <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed font-sans">
          {data.subtitle}
        </div>

        <Handle
          type="source"
          position={Position.Bottom}
          className="!bg-zinc-400 dark:!bg-zinc-600 !w-2.5 !h-2.5 !border-white dark:!border-zinc-950"
        />
      </div>
    )
  }
)

CustomArchitectureNode.displayName = "CustomArchitectureNode"
