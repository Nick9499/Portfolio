"use client"

import * as React from "react"
import { useTheme } from "@/components/theme/ThemeProvider"
import {
  buildIsoBoxPaths,
  isoProject,
  STROKE_TRANSITION,
} from "@/lib/hairline"

interface PairSpec {
  id: string
  sliceKey: string
  label: string
  treePos: { gx: number; gy: number; height: number }
  storePos: { gx: number; gy: number; height: number }
}

const PAIRS: PairSpec[] = [
  {
    id: "leaf-a",
    sliceKey: 'entities.byId["task-101"]',
    label: "Subtask 101 (O(1) Update)",
    treePos: { gx: -1.15, gy: -0.9, height: 0.32 },
    storePos: { gx: -0.95, gy: 0.95, height: 0.24 },
  },
  {
    id: "leaf-b",
    sliceKey: 'entities.byId["task-102"]',
    label: "Subtask 102 (O(1) Update)",
    treePos: { gx: -0.25, gy: -0.9, height: 0.44 },
    storePos: { gx: 0.0, gy: 0.95, height: 0.24 },
  },
  {
    id: "leaf-c",
    sliceKey: 'entities.byId["task-201"]',
    label: "Subtask 201 (O(1) Update)",
    treePos: { gx: 0.65, gy: -0.9, height: 0.34 },
    storePos: { gx: 0.95, gy: 0.95, height: 0.24 },
  },
]

const VIEW_W = 460
const VIEW_H = 270
const CX = 228
const CY = 138
const UNIT = 52
const HALF = 0.29
const MAX_REACH = 120

export function HairlineNormalizedStateFigure() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  const containerRef = React.useRef<HTMLDivElement>(null)
  const svgRef = React.useRef<SVGSVGElement>(null)
  const treeRefs = React.useRef<Record<string, SVGGElement | null>>({})
  const storeRefs = React.useRef<Record<string, SVGGElement | null>>({})

  const [activeId, setActiveId] = React.useState<string>("leaf-b")
  const activeIdRef = React.useRef<string>("leaf-b")
  const pointerActiveRef = React.useRef<boolean>(false)

  const springsRef = React.useRef<
    Record<string, { treeY: number; treeVy: number; storeY: number; storeVy: number }>
  >(
    Object.fromEntries(
      PAIRS.map((p) => [p.id, { treeY: 0, treeVy: 0, storeY: 0, storeVy: 0 }])
    )
  )
  const inViewRef = React.useRef<boolean>(true)
  const rafRef = React.useRef<number | null>(null)
  const reducedMotionRef = React.useRef<boolean>(false)

  // Static root container prism on the hierarchy tree side
  const rootPrism = React.useMemo(
    () => buildIsoBoxPaths(-0.55, 0.05, -1.75, -1.25, 0, 0.52, CX, CY, UNIT, 4.5, 3.5),
    []
  )

  const pairShapes = React.useMemo(
    () =>
      PAIRS.map((pair) => {
        const treeBox = buildIsoBoxPaths(
          pair.treePos.gx - HALF,
          pair.treePos.gx + HALF,
          pair.treePos.gy - HALF,
          pair.treePos.gy + HALF,
          0,
          pair.treePos.height,
          CX,
          CY,
          UNIT,
          4,
          3
        )
        const storeBox = buildIsoBoxPaths(
          pair.storePos.gx - HALF,
          pair.storePos.gx + HALF,
          pair.storePos.gy - HALF,
          pair.storePos.gy + HALF,
          0,
          pair.storePos.height,
          CX,
          CY,
          UNIT,
          4,
          3
        )

        const rootBase = isoProject(-0.25, -1.5, 0, CX, CY, UNIT)
        const treeBase = isoProject(pair.treePos.gx, pair.treePos.gy, 0, CX, CY, UNIT)
        const storeBase = isoProject(pair.storePos.gx, pair.storePos.gy, 0, CX, CY, UNIT)

        return {
          pair,
          treeBox,
          storeBox,
          treeBranchPath: `M ${rootBase[0].toFixed(2)} ${rootBase[1].toFixed(2)} L ${treeBase[0].toFixed(2)} ${treeBase[1].toFixed(2)}`,
          mappingPath: `M ${treeBase[0].toFixed(2)} ${treeBase[1].toFixed(2)} Q ${((treeBase[0] + storeBase[0]) * 0.5).toFixed(2)} ${((treeBase[1] + storeBase[1]) * 0.5 + 14).toFixed(2)} ${storeBase[0].toFixed(2)} ${storeBase[1].toFixed(2)}`,
        }
      }),
    []
  )

  const stepSprings = React.useCallback(() => {
    rafRef.current = null
    if (!inViewRef.current) return

    let moving = false
    const active = activeIdRef.current
    const hovering = pointerActiveRef.current && !reducedMotionRef.current

    for (const { pair } of pairShapes) {
      const sp = springsRef.current[pair.id]
      const isSelected = hovering && pair.id === active

      // Only the targeted leaf + its flat byId slice lift — siblings remain completely still (0 cascading renders)
      const targetTreeY = isSelected ? -14 : 0
      const targetStoreY = isSelected ? -16 : 0
      const stiffness = 0.14
      const damping = 0.74

      sp.treeVy = (sp.treeVy + (targetTreeY - sp.treeY) * stiffness) * damping
      sp.treeY += sp.treeVy
      sp.storeVy = (sp.storeVy + (targetStoreY - sp.storeY) * stiffness) * damping
      sp.storeY += sp.storeVy

      if (
        Math.abs(sp.treeY - targetTreeY) > 0.04 ||
        Math.abs(sp.treeVy) > 0.04 ||
        Math.abs(sp.storeY - targetStoreY) > 0.04 ||
        Math.abs(sp.storeVy) > 0.04
      ) {
        moving = true
      } else {
        sp.treeY = targetTreeY
        sp.treeVy = 0
        sp.storeY = targetStoreY
        sp.storeVy = 0
      }

      const tEl = treeRefs.current[pair.id]
      if (tEl) tEl.setAttribute("transform", `translate(0, ${sp.treeY.toFixed(2)})`)

      const sEl = storeRefs.current[pair.id]
      if (sEl) sEl.setAttribute("transform", `translate(0, ${sp.storeY.toFixed(2)})`)
    }

    if (moving) {
      rafRef.current = requestAnimationFrame(stepSprings)
    }
  }, [pairShapes])

  const kickLoop = React.useCallback(() => {
    if (rafRef.current === null && inViewRef.current) {
      rafRef.current = requestAnimationFrame(stepSprings)
    }
  }, [stepSprings])

  React.useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting
        if (entry.isIntersecting) {
          kickLoop()
        } else if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current)
          rafRef.current = null
        }
      },
      { threshold: 0.05 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [kickLoop])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const svg = svgRef.current
    if (!svg) return

    const rect = svg.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * VIEW_W
    const py = ((e.clientY - rect.top) / rect.height) * VIEW_H

    pointerActiveRef.current = true

    let closest = activeIdRef.current
    let bestDist = MAX_REACH

    for (const { pair, treeBox, storeBox } of pairShapes) {
      const dTree = Math.hypot(px - treeBox.center[0], py - treeBox.center[1])
      const dStore = Math.hypot(px - storeBox.center[0], py - storeBox.center[1])
      const d = Math.min(dTree, dStore)
      if (d < bestDist) {
        bestDist = d
        closest = pair.id
      }
    }

    if (closest !== activeIdRef.current) {
      activeIdRef.current = closest
      setActiveId(closest)
    }

    kickLoop()
  }

  const handlePointerLeave = () => {
    pointerActiveRef.current = false
    kickLoop()
  }

  const activePair = PAIRS.find((p) => p.id === activeId) ?? PAIRS[1]

  const prismFill = isDark ? "#09090b" : "#ffffff"
  const baseStroke = isDark ? "#3f3f46" : "#d4d4d8"
  const traceStroke = isDark ? "#27272a" : "#e4e4e7"
  const highlightStroke = isDark ? "#34d399" : "#059669"

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 select-none overflow-hidden"
    >
      <div className="h-[250px] sm:h-[270px] w-full flex items-center justify-center">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="h-full w-full"
          role="img"
          aria-label="Normalized entity store mapping isometric diagram"
        >
          {/* Tree branches & O(1) slice links */}
          <g fill="none" strokeLinecap="round">
            {pairShapes.map(({ pair, treeBranchPath, mappingPath }) => {
              const isSelected = activeId === pair.id
              return (
                <React.Fragment key={`paths-${pair.id}`}>
                  <path d={treeBranchPath} stroke={traceStroke} strokeWidth={1.2} />
                  <path
                    d={mappingPath}
                    stroke={isSelected ? highlightStroke : traceStroke}
                    strokeWidth={isSelected ? 1.65 : 1.1}
                    strokeDasharray={isSelected ? "4 3" : undefined}
                    style={{ transition: STROKE_TRANSITION }}
                  />
                </React.Fragment>
              )
            })}
          </g>

          {/* Static Tree Root */}
          <g>
            <path
              d={rootPrism.outerSilhouette}
              fill={prismFill}
              stroke={baseStroke}
              strokeWidth={1.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={rootPrism.topFace}
              fill="none"
              stroke={baseStroke}
              strokeWidth={1}
              strokeOpacity={0.65}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={rootPrism.spine}
              fill="none"
              stroke={baseStroke}
              strokeWidth={1}
              strokeOpacity={0.65}
              strokeLinecap="round"
            />
          </g>

          {/* Tree Leaves (Top Row) */}
          {pairShapes.map(({ pair, treeBox }) => {
            const isSelected = activeId === pair.id
            const strokeColor = isSelected ? highlightStroke : baseStroke
            const strokeW = isSelected ? 1.7 : 1.15

            return (
              <g
                key={`tree-${pair.id}`}
                ref={(el) => {
                  treeRefs.current[pair.id] = el
                }}
              >
                <path
                  d={treeBox.outerSilhouette}
                  fill={prismFill}
                  stroke={strokeColor}
                  strokeWidth={strokeW}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: STROKE_TRANSITION }}
                />
                <path
                  d={treeBox.topFace}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeW * 0.85}
                  strokeOpacity={isSelected ? 0.95 : 0.65}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: STROKE_TRANSITION }}
                />
                <path
                  d={treeBox.spine}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeW * 0.85}
                  strokeOpacity={isSelected ? 0.95 : 0.65}
                  strokeLinecap="round"
                  style={{ transition: STROKE_TRANSITION }}
                />
              </g>
            )
          })}

          {/* Flat Normalized byId Slabs (Bottom Row) */}
          {pairShapes.map(({ pair, storeBox }) => {
            const isSelected = activeId === pair.id
            const strokeColor = isSelected ? highlightStroke : baseStroke
            const strokeW = isSelected ? 1.7 : 1.15

            return (
              <g
                key={`store-${pair.id}`}
                ref={(el) => {
                  storeRefs.current[pair.id] = el
                }}
              >
                <path
                  d={storeBox.outerSilhouette}
                  fill={prismFill}
                  stroke={strokeColor}
                  strokeWidth={strokeW}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: STROKE_TRANSITION }}
                />
                <path
                  d={storeBox.topFace}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeW * 0.85}
                  strokeOpacity={isSelected ? 0.95 : 0.65}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: STROKE_TRANSITION }}
                />
                <path
                  d={storeBox.spine}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeW * 0.85}
                  strokeOpacity={isSelected ? 0.95 : 0.65}
                  strokeLinecap="round"
                  style={{ transition: STROKE_TRANSITION }}
                />
              </g>
            )
          })}
        </svg>
      </div>

      {/* External Readout (Rule 10) */}
      <div className="border-t border-zinc-200 dark:border-zinc-800 px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-zinc-50/70 dark:bg-zinc-900/40 font-mono text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
          <span className="font-medium text-zinc-950 dark:text-zinc-100">
            {activePair.sliceKey}
          </span>
        </div>
        <span className="text-[11px] text-emerald-700 dark:text-emerald-400">
          Re-rendered nodes: 1 (0 sibling ripples)
        </span>
      </div>
    </div>
  )
}
