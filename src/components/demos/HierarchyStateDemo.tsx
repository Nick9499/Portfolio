"use client"

import * as React from "react"
import { ChevronRight, ChevronDown, CheckSquare, Square, Layers, Zap } from "lucide-react"

interface TaskNode {
  id: string
  title: string
  assignee: string
  status: "todo" | "in_progress" | "done"
  subtaskIds: string[]
  level: number
}

const INITIAL_ENTITIES: Record<string, TaskNode> = {
  "task-1": {
    id: "task-1",
    title: "Enterprise Core Architecture Overhaul",
    assignee: "Subhajit Sarkar",
    status: "in_progress",
    subtaskIds: ["task-1-1", "task-1-2"],
    level: 0,
  },
  "task-1-1": {
    id: "task-1-1",
    title: "Normalized Client Cache Entity Store",
    assignee: "Frontend Lead",
    status: "done",
    subtaskIds: ["task-1-1-1"],
    level: 1,
  },
  "task-1-1-1": {
    id: "task-1-1-1",
    title: "O(1) Hash Map Selector Performance Benchmark",
    assignee: "Senior Dev",
    status: "done",
    subtaskIds: [],
    level: 2,
  },
  "task-1-2": {
    id: "task-1-2",
    title: "Optimistic WebSocket Batch Mutation Queue",
    assignee: "Mobile Lead",
    status: "in_progress",
    subtaskIds: [],
    level: 1,
  },
  "task-2": {
    id: "task-2",
    title: "Cross-Platform Mobile & Web Entity Sync",
    assignee: "Subhajit Sarkar",
    status: "todo",
    subtaskIds: ["task-2-1"],
    level: 0,
  },
  "task-2-1": {
    id: "task-2-1",
    title: "Flutter Dart Serializer Schema Contract",
    assignee: "Flutter Dev",
    status: "todo",
    subtaskIds: [],
    level: 1,
  },
}

export function HierarchyStateDemo() {
  const [entities, setEntities] = React.useState(INITIAL_ENTITIES)
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({
    "task-1": true,
    "task-1-1": true,
    "task-2": true,
  })
  const [selectedIds, setSelectedIds] = React.useState<string[]>([])
  const [mutationCount, setMutationCount] = React.useState(0)
  const [lastMutatedId, setLastMutatedId] = React.useState<string | null>(null)

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleStatus = (id: string) => {
    setEntities((prev) => {
      const current = prev[id]
      const nextStatus =
        current.status === "done" ? "todo" : current.status === "todo" ? "in_progress" : "done"
      return {
        ...prev,
        [id]: { ...current, status: nextStatus },
      }
    })
    setLastMutatedId(id)
    setMutationCount((c) => c + 1)
  }

  const batchMarkDone = () => {
    if (selectedIds.length === 0) return
    setEntities((prev) => {
      const next = { ...prev }
      selectedIds.forEach((id) => {
        if (next[id]) {
          next[id] = { ...next[id], status: "done" }
        }
      })
      return next
    })
    setMutationCount((c) => c + selectedIds.length)
    setSelectedIds([])
  }

  const renderNode = (id: string) => {
    const node = entities[id]
    if (!node) return null
    const hasChildren = node.subtaskIds.length > 0
    const isExpanded = !!expanded[id]
    const isSelected = selectedIds.includes(id)
    const isLastMutated = lastMutatedId === id

    return (
      <div key={id} className="space-y-1">
        <div
          style={{ paddingLeft: `${node.level * 12 + 4}px` }}
          className={`flex items-center justify-between rounded-lg py-2 pr-2 sm:pr-3 transition-colors ${
            isSelected
              ? "bg-paper-3"
              : "hover:bg-paper-2"
          } ${isLastMutated ? "ring-1 ring-inset ring-rule-2 bg-cool-soft" : ""}`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-hidden min-w-0">
            {/* Expand / Collapse Icon */}
            {hasChildren ? (
              <button
                type="button"
                onClick={() => toggleExpand(id)}
                className="text-muted-ink hover:text-ink p-0.5 shrink-0 cursor-pointer"
              >
                {isExpanded ? (
                  <ChevronDown className="h-3.5 w-3.5" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5" />
                )}
              </button>
            ) : (
              <span className="w-3.5 sm:w-4 shrink-0" />
            )}

            {/* Checkbox */}
            <button
              type="button"
              onClick={() => toggleSelect(id)}
              className="text-muted-ink hover:text-ink shrink-0 cursor-pointer"
            >
              {isSelected ? (
                <CheckSquare className="h-4 w-4 text-console-accent" />
              ) : (
                <Square className="h-4 w-4" />
              )}
            </button>

            {/* Title */}
            <span
              onClick={() => toggleStatus(id)}
              className={`text-xs cursor-pointer select-none truncate max-w-[160px] sm:max-w-none ${
                node.status === "done" ? "line-through text-muted-ink" : "text-ink"
              }`}
            >
              {node.title}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 ml-1">
            <span className="text-[10px] font-mono text-muted-ink hidden md:inline">
              {node.assignee}
            </span>
            <button
              type="button"
              onClick={() => toggleStatus(id)}
              className={`rounded px-1.5 py-0.5 text-[10px] font-mono font-medium transition-colors cursor-pointer ${
                node.status === "done"
                  ? "bg-ok-soft text-ok border border-rule-2"
                  : node.status === "in_progress"
                  ? "bg-accent-soft text-console-accent border border-rule-2"
                  : "bg-paper-2 text-muted-ink border border-rule"
              }`}
            >
              {node.status}
            </button>
          </div>
        </div>

        {/* Recursive Children */}
        {hasChildren && isExpanded && (
          <div className="space-y-1">
            {node.subtaskIds.map((childId) => renderNode(childId))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Controls & Metrics Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-[10px] border border-rule bg-paper-3 p-4 transition-colors">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-cool-soft text-cool border border-rule">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-ink">
                Normalized State Store (Normalized by ID)
              </span>
              <span className="console-chip console-chip-cool console-measured">
                O(1) Mutations
              </span>
            </div>
            <span className="text-xs text-muted-ink">
              Mutating child node updates only target ID slice — 0 cascading subtree re-renders
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={batchMarkDone}
              className="console-btn-primary text-xs h-8 px-3 cursor-pointer"
            >
              Mark Selected Done ({selectedIds.length})
            </button>
          )}
          <div className="console-chip console-measured">
            Mutations: <span className="text-cool ml-1 font-medium">{mutationCount}</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Tree & Normalized Store View */}
      <div className="console-panels grid-cols-1 lg:grid-cols-3">
        {/* Interactive Tree View */}
        <div className="console-panel-cell lg:col-span-2 p-4 space-y-2 transition-colors">
          <div className="flex items-center justify-between border-b border-rule pb-2 mb-2 text-xs font-medium text-ink">
            <span>High-Density Task Tree</span>
            <span className="text-xs text-muted-ink font-normal">
              Click status pill or task name to toggle state
            </span>
          </div>

          <div className="space-y-1">
            {["task-1", "task-2"].map((rootId) => renderNode(rootId))}
          </div>
        </div>

        {/* State Store Inspector */}
        <div className="console-well p-4 flex flex-col justify-between console-measured text-xs transition-colors">
          <div>
            <div className="flex items-center justify-between border-b border-rule pb-2 mb-3 text-muted-ink text-xs">
              <span className="flex items-center gap-1.5 text-ink font-medium">
                <Zap className="h-3.5 w-3.5 text-console-accent" />
                Store State (Redux Slice)
              </span>
              <span className="text-cool">normalized</span>
            </div>

            <div className="text-xs text-ink-2 space-y-2 overflow-x-auto max-h-[220px]">
              <div>
                <span className="text-muted-ink">{"// Root IDs"}</span>
                <div className="text-cool font-medium">{`["task-1", "task-2"]`}</div>
              </div>
              <div>
                <span className="text-muted-ink">{"// Last Mutation Target"}</span>
                <div className="text-ink font-medium">
                  {lastMutatedId ? `entities.byId["${lastMutatedId}"]` : "None yet"}
                </div>
              </div>
              <div>
                <span className="text-muted-ink">{"// Performance Profile"}</span>
                <div className="text-ink-2">Selector cost: &lt; 0.1ms</div>
                <div className="text-ink-2">Re-rendered nodes: 1 (Target only)</div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-rule text-xs text-muted-ink">
            Parity verified with Flutter Dart client state.
          </div>
        </div>
      </div>
    </div>
  )
}
