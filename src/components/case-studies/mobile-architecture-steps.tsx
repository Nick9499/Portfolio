"use client"

import React from "react"
import { useReactFlow } from "@xyflow/react"
import { ArrowDown, GitBranch, Maximize2, Minus, Network, Plus, RotateCcw } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export interface MobileArchitectureStep {
  id: string
  title: string
  subtitle: string
  badge: string
  metrics?: string
  highlight?: boolean
}

interface MobileArchitectureStepsProps {
  steps: MobileArchitectureStep[]
  showGraph: boolean
  onToggleGraph: () => void
}

/** Mobile-first vertical pipeline view with an optional toggle to open the interactive pan/zoom graph. */
export function MobileArchitectureSteps({
  steps,
  showGraph,
  onToggleGraph,
}: MobileArchitectureStepsProps) {
  return (
    <div className="sm:hidden space-y-3">
      <div className="flex items-center justify-between gap-2 rounded-[8px] border border-rule bg-paper-2 px-3 py-2">
        <span className="console-measured text-[11px] text-muted-ink truncate">
          {showGraph ? "Pan & Zoom Canvas" : `${steps.length}-Tier Flow`}
        </span>
        <button
          type="button"
          onClick={onToggleGraph}
          className="console-btn-secondary h-8 px-3 text-[11px] font-mono gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {showGraph ? (
            <>
              <GitBranch className="h-3 w-3 text-console-accent" />
              <span>Step View</span>
            </>
          ) : (
            <>
              <Network className="h-3 w-3 text-cool" />
              <span>Graph View</span>
            </>
          )}
        </button>
      </div>

      {!showGraph && (
        <div className="space-y-0">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div
                className={`rounded-[10px] border p-3.5 space-y-2 ${
                  step.highlight
                    ? "border-rule-2 bg-cool-soft"
                    : "border-rule bg-paper-2"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="console-measured text-[11px] text-cool shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={
                        step.highlight
                          ? "console-chip console-chip-cool console-measured text-[10px]"
                          : "console-chip console-measured text-[10px]"
                      }
                    >
                      {step.badge}
                    </span>
                  </div>
                  {step.metrics && (
                    <span className="console-chip console-chip-amber console-measured text-[10px] shrink-0">
                      {step.metrics}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-medium text-ink leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-ink-2 leading-relaxed mt-1">
                    {step.subtitle}
                  </p>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="flex justify-center py-1" aria-hidden="true">
                  <div className="flex flex-col items-center text-muted-ink">
                    <div className="h-2 w-px bg-rule-2" />
                    <ArrowDown className="h-3 w-3 -mt-0.5 text-cool" />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  )
}

interface ConsoleFlowToolbarProps {
  onReset?: () => void
  fitPadding?: number
}

/** Shared Console-styled ReactFlow zoom/fit toolbar (hides tooltips on narrow touch screens). */
export function ConsoleFlowToolbar({
  onReset,
  fitPadding = 0.16,
}: ConsoleFlowToolbarProps) {
  const { zoomIn, zoomOut, fitView } = useReactFlow()

  const handleReset = () => {
    if (onReset) {
      onReset()
    } else {
      fitView({ duration: 400, padding: 0.2 })
    }
  }

  return (
    <TooltipProvider delayDuration={150}>
      <div className="absolute bottom-3 left-3 z-20 flex flex-col rounded-[8px] border border-rule bg-paper-2 overflow-hidden transition-colors">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => zoomIn({ duration: 300 })}
              className="flex h-8 w-8 items-center justify-center text-ink-2 hover:bg-paper-3 hover:text-ink transition-colors border-b border-rule cursor-pointer"
              aria-label="Zoom In"
            >
              <Plus className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="hidden sm:block">
            <p className="font-mono text-xs">Zoom In</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => zoomOut({ duration: 300 })}
              className="flex h-8 w-8 items-center justify-center text-ink-2 hover:bg-paper-3 hover:text-ink transition-colors border-b border-rule cursor-pointer"
              aria-label="Zoom Out"
            >
              <Minus className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="hidden sm:block">
            <p className="font-mono text-xs">Zoom Out</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => fitView({ padding: fitPadding, duration: 400 })}
              className="flex h-8 w-8 items-center justify-center text-ink-2 hover:bg-paper-3 hover:text-ink transition-colors border-b border-rule cursor-pointer"
              aria-label="Fit to Screen"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="hidden sm:block">
            <p className="font-mono text-xs">Fit to Screen</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={handleReset}
              className="flex h-8 w-8 items-center justify-center text-ink-2 hover:bg-paper-3 hover:text-ink transition-colors cursor-pointer"
              aria-label="Reset View"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="hidden sm:block">
            <p className="font-mono text-xs">Reset View</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}
