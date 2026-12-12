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
      sky: "console-chip console-chip-cool console-measured",
      emerald: "console-chip console-chip-cool console-measured",
      amber: "console-chip console-chip-amber console-measured",
      violet: "console-chip console-chip-amber console-measured",
      zinc: "console-chip console-measured",
    }[data.badgeVariant || "sky"]

    const accentBorder = {
      sky: "hover:border-cool",
      emerald: "hover:border-cool",
      amber: "hover:border-console-accent",
      violet: "hover:border-console-accent",
      zinc: "hover:border-rule-2",
    }[data.badgeVariant || "sky"]

    return (
      <div className={`w-80 rounded-[10px] border border-rule bg-paper-2 p-4 transition-colors ${accentBorder}`}>
        <Handle
          type="target"
          position={Position.Top}
          className="!bg-rule-2 !w-2.5 !h-2.5 !border-paper"
        />

        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className={`${badgeStyles} whitespace-nowrap shrink-0`}>
            {data.badge}
          </span>
          {data.metrics && (
            <span className="console-chip console-chip-amber console-measured whitespace-nowrap shrink-0">
              {data.metrics}
            </span>
          )}
        </div>

        <div className="text-sm font-medium text-ink">{data.title}</div>
        <div className="text-xs text-ink-2 mt-1.5 leading-relaxed font-sans">
          {data.subtitle}
        </div>

        <Handle
          type="source"
          position={Position.Bottom}
          className="!bg-rule-2 !w-2.5 !h-2.5 !border-paper"
        />
      </div>
    )
  }
)

CustomArchitectureNode.displayName = "CustomArchitectureNode"
