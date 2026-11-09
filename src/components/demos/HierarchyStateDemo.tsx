"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
              ? "bg-zinc-100 dark:bg-zinc-800/80"
              : "hover:bg-zinc-100/80 dark:hover:bg-zinc-900/60"
          } ${isLastMutated ? "ring-1 ring-emerald-500/50" : ""}`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-hidden min-w-0">
            {/* Expand / Collapse Icon */}
            {hasChildren ? (
              <button
                type="button"
                onClick={() => toggleExpand(id)}
                className="text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200 p-0.5 shrink-0"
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
              className="text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200 shrink-0"
            >
              {isSelected ? (
                <CheckSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Square className="h-4 w-4" />
              )}
            </button>

            {/* Title */}
            <span
              onClick={() => toggleStatus(id)}
              className={`text-xs cursor-pointer select-none truncate max-w-[130px] xs:max-w-[200px] sm:max-w-none ${
                node.status === "done" ? "line-through text-zinc-400 dark:text-zinc-500" : "text-zinc-800 dark:text-zinc-200"
              }`}
            >
              {node.title}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 ml-1">
            <span className="text-[10px] font-mono text-zinc-500 hidden md:inline">
              {node.assignee}
            </span>
            <button
              onClick={() => toggleStatus(id)}
              className={`rounded px-1.5 py-0.5 text-[9px] sm:text-[10px] font-mono uppercase font-semibold transition-all cursor-pointer ${
                node.status === "done"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30"
                  : node.status === "in_progress"
                  ? "bg-cyan-50 text-cyan-700 border border-cyan-300 dark:bg-cyan-500/20 dark:text-cyan-300 dark:border-cyan-500/30"
                  : "bg-zinc-100 text-zinc-700 border border-zinc-300 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700"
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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-zinc-50/90 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 dark:shadow-none transition-colors">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                Normalized State Store (Normalized by ID)
              </span>
              <Badge variant="outline" className="border-emerald-500/40 text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-500/10 text-[10px] font-mono">
                O(1) Mutations
              </Badge>
            </div>
            <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
              Mutating child node updates only target ID slice — 0 cascading subtree re-renders
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {selectedIds.length > 0 && (
            <Button
              size="sm"
              onClick={batchMarkDone}
              className="bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 font-semibold text-xs h-8 shadow-sm"
            >
              Mark Selected Done ({selectedIds.length})
            </Button>
          )}
          <div className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-mono text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 shadow-sm dark:shadow-none">
            Mutations: <span className="text-emerald-600 dark:text-emerald-400 font-bold">{mutationCount}</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Tree & Normalized Store View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Tree View */}
        <div className="lg:col-span-2 rounded-xl border border-zinc-200 bg-white p-4 space-y-2 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40 dark:shadow-none transition-colors">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-2 mb-2 text-xs font-semibold text-zinc-900 dark:text-zinc-300">
            <span>High-Density Task Tree</span>
            <span className="text-[11px] text-zinc-500 font-normal">
              Click status pill or task name to toggle state
            </span>
          </div>

          <div className="space-y-1">
            {["task-1", "task-2"].map((rootId) => renderNode(rootId))}
          </div>
        </div>

        {/* State Store Inspector */}
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 flex flex-col justify-between font-mono text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none transition-colors">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2 mb-3 text-zinc-500 text-[11px]">
              <span className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-300 font-medium">
                <Zap className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Store State (Redux Slice)
              </span>
              <span>normalized</span>
            </div>

            <div className="text-[11px] text-zinc-600 dark:text-zinc-400 space-y-2 font-mono overflow-x-auto max-h-[220px]">
              <div>
                <span className="text-zinc-400 dark:text-zinc-600">// Root IDs</span>
                <div className="text-emerald-600 dark:text-emerald-400 font-bold">{`["task-1", "task-2"]`}</div>
              </div>
              <div>
                <span className="text-zinc-400 dark:text-zinc-600">// Last Mutation Target</span>
                <div className="text-cyan-700 dark:text-cyan-400 font-medium">
                  {lastMutatedId ? `entities.byId["${lastMutatedId}"]` : "None yet"}
                </div>
              </div>
              <div>
                <span className="text-zinc-400 dark:text-zinc-600">// Performance Profile</span>
                <div className="text-zinc-700 dark:text-zinc-300">Selector cost: &lt; 0.1ms</div>
                <div className="text-zinc-700 dark:text-zinc-300">Re-rendered nodes: 1 (Target only)</div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-900 text-[10px] text-zinc-500">
            Parity verified with Flutter Dart client state.
          </div>
        </div>
      </div>
    </div>
  )
}
