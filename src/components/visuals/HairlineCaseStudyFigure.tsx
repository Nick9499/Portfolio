"use client"

import * as React from "react"
import { useTheme } from "@/components/theme/ThemeProvider"
import {
  buildIsoBoxPaths,
  isoProject,
  STROKE_TRANSITION,
} from "@/lib/hairline"

interface DiagramNode {
  id: string
  gx: number
  gy: number
  height: number
  label: string
  detail: string
  featured?: boolean
}

interface DiagramEdge {
  from: [number, number]
  to: [number, number]
  linkedNodeId?: string
}

interface DiagramSpec {
  caption: string
  nodes: DiagramNode[]
  edges: DiagramEdge[]
}

const CASE_STUDY_DIAGRAMS: Record<string, DiagramSpec> = {
  "multi-app-design-system-migration": {
    caption: "Token-to-App Inheritance Graph",
    nodes: [
      { id: "tokens", gx: -1.1, gy: -0.7, height: 0.45, label: "Figma Tokens", detail: "Colors, spacing & typography presets" },
      { id: "ui", gx: -0.1, gy: -0.1, height: 0.65, label: "@internal/ui", detail: "Zero-runtime Tailwind primitives & composites", featured: true },
      { id: "web", gx: 1.05, gy: -0.95, height: 0.36, label: "Core Web App", detail: "React 19 • -58.9% JS bundle" },
      { id: "ext1", gx: 1.05, gy: -0.15, height: 0.32, label: "Extension A", detail: "Gmail MV3 • 0ms CSS injection" },
      { id: "ext2", gx: 1.05, gy: 0.65, height: 0.32, label: "Extension B", detail: "LinkedIn MV3 • Shared UI atoms" },
      { id: "ext3", gx: 0.25, gy: 0.95, height: 0.32, label: "Extension C", detail: "Portal MV3 • TipTap RTE" },
    ],
    edges: [
      { from: [-1.1, -0.7], to: [-0.1, -0.1], linkedNodeId: "tokens" },
      { from: [-0.1, -0.1], to: [1.05, -0.95], linkedNodeId: "web" },
      { from: [-0.1, -0.1], to: [1.05, -0.15], linkedNodeId: "ext1" },
      { from: [-0.1, -0.1], to: [1.05, 0.65], linkedNodeId: "ext2" },
      { from: [-0.1, -0.1], to: [0.25, 0.95], linkedNodeId: "ext3" },
    ],
  },
  "genai-document-visualization-workspace": {
    caption: "Multi-Modal Query & Sandbox Boundary",
    nodes: [
      { id: "prompt", gx: -1.15, gy: 0, height: 0.44, label: "LLM Router", detail: "Classifies query into Text, Cube.js, or iFrame" },
      { id: "sse", gx: -0.05, gy: -0.95, height: 0.34, label: "SSE Stream", detail: "<180ms TTFT conversational response" },
      { id: "cube", gx: 0.05, gy: 0, height: 0.66, label: "Cube.js Schema", detail: "Verified SQL aggregations (0 math hallucinations)", featured: true },
      { id: "sandbox", gx: -0.05, gy: 1.0, height: 0.36, label: "Opaque iFrame", detail: "sandbox=\"allow-scripts\" (0 DOM access)" },
      { id: "ipc", gx: 1.1, gy: 0.55, height: 0.48, label: "Host IPC Guard", detail: "Endpoint allowlist + Bearer token proxy" },
    ],
    edges: [
      { from: [-1.15, 0], to: [-0.05, -0.95], linkedNodeId: "sse" },
      { from: [-1.15, 0], to: [0.05, 0], linkedNodeId: "cube" },
      { from: [-1.15, 0], to: [-0.05, 1.0], linkedNodeId: "sandbox" },
      { from: [-0.05, 1.0], to: [1.1, 0.55], linkedNodeId: "ipc" },
      { from: [0.05, 0], to: [1.1, 0.55], linkedNodeId: "cube" },
    ],
  },
  "chrome-extension-architecture": {
    caption: "4-Tier MV3 Isolation Pipeline",
    nodes: [
      { id: "host", gx: -1.2, gy: -0.5, height: 0.26, label: "Host Page DOM", detail: "Untrusted DOM (LinkedIn / Gmail) • 0 secrets" },
      { id: "content", gx: -0.45, gy: -0.25, height: 0.38, label: "Content Script", detail: "Sanitized DOM observer & postMessage sender" },
      { id: "iframe", gx: 0.25, gy: 0.15, height: 0.66, label: "Sandboxed iFrame", detail: "React + Tailwind UI with 100% CSS insulation", featured: true },
      { id: "sw", gx: 0.95, gy: 0.5, height: 0.5, label: "MV3 Firewall SW", detail: "Origin verification, URL allowlist & Token Vault" },
      { id: "api", gx: 1.25, gy: -0.65, height: 0.34, label: "Backend API", detail: "Authorized egress with attached Bearer token" },
    ],
    edges: [
      { from: [-1.2, -0.5], to: [-0.45, -0.25], linkedNodeId: "content" },
      { from: [-0.45, -0.25], to: [0.25, 0.15], linkedNodeId: "iframe" },
      { from: [0.25, 0.15], to: [0.95, 0.5], linkedNodeId: "sw" },
      { from: [0.95, 0.5], to: [1.25, -0.65], linkedNodeId: "api" },
    ],
  },
}

const VIEW_W = 460
const VIEW_H = 250
const CX = 225
const CY = 138
const UNIT = 54
const HALF = 0.28
const MAX_REACH = 128

export function HairlineCaseStudyFigure({ slug }: { slug: string }) {
  const spec = CASE_STUDY_DIAGRAMS[slug]
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  const containerRef = React.useRef<HTMLDivElement>(null)
  const svgRef = React.useRef<SVGSVGElement>(null)
  const groupRefs = React.useRef<Record<string, SVGGElement | null>>({})

  const defaultId = React.useMemo(
    () => spec?.nodes.find((n) => n.featured)?.id ?? spec?.nodes[0]?.id ?? "",
    [spec]
  )

  const [activeId, setActiveId] = React.useState<string>(defaultId)
  const activeIdRef = React.useRef<string>(defaultId)

  React.useEffect(() => {
    setActiveId(defaultId)
    activeIdRef.current = defaultId
  }, [defaultId])

  const pointerRef = React.useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: CX,
    y: CY,
  })
  const springsRef = React.useRef<Record<string, { y: number; vy: number }>>({})
  const inViewRef = React.useRef<boolean>(true)
  const rafRef = React.useRef<number | null>(null)
  const reducedMotionRef = React.useRef<boolean>(false)

  const sortedShapes = React.useMemo(() => {
    if (!spec) return []
    const sorted = [...spec.nodes].sort((a, b) => a.gx + a.gy - (b.gx + b.gy))
    return sorted.map((node) => {
      if (!springsRef.current[node.id]) {
        springsRef.current[node.id] = { y: 0, vy: 0 }
      }
      return {
        node,
        ...buildIsoBoxPaths(
          node.gx - HALF,
          node.gx + HALF,
          node.gy - HALF,
          node.gy + HALF,
          0,
          node.height,
          CX,
          CY,
          UNIT,
          4,
          3
        ),
      }
    })
  }, [spec])

  const edgePaths = React.useMemo(() => {
    if (!spec) return []
    return spec.edges.map((e) => {
      const p1 = isoProject(e.from[0], e.from[1], 0, CX, CY, UNIT)
      const p2 = isoProject(e.to[0], e.to[1], 0, CX, CY, UNIT)
      return {
        linkedNodeId: e.linkedNodeId,
        d: `M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} L ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`,
      }
    })
  }, [spec])

  const stepSprings = React.useCallback(() => {
    rafRef.current = null
    if (!inViewRef.current) return

    let moving = false
    const ptr = pointerRef.current

    for (const item of sortedShapes) {
      const { node, anchor } = item
      const spring = springsRef.current[node.id] ?? { y: 0, vy: 0 }
      springsRef.current[node.id] = spring

      let targetY = 0
      let stiffness = 0.13

      if (ptr.active && !reducedMotionRef.current) {
        const dist = Math.hypot(ptr.x - anchor[0], ptr.y - anchor[1])
        if (dist < MAX_REACH) {
          const influence = Math.pow(1 - dist / MAX_REACH, 1.4)
          targetY = -18 * influence
          stiffness = 0.08 + 0.1 * influence
        }
      }

      const damping = 0.74
      spring.vy = (spring.vy + (targetY - spring.y) * stiffness) * damping
      spring.y += spring.vy

      if (Math.abs(spring.y - targetY) > 0.04 || Math.abs(spring.vy) > 0.04) {
        moving = true
      } else {
        spring.y = targetY
        spring.vy = 0
      }

      const el = groupRefs.current[node.id]
      if (el) el.setAttribute("transform", `translate(0, ${spring.y.toFixed(2)})`)
    }

    if (moving) {
      rafRef.current = requestAnimationFrame(stepSprings)
    }
  }, [sortedShapes])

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

  if (!spec) return null

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const svg = svgRef.current
    if (!svg) return

    const rect = svg.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * VIEW_W
    const py = ((e.clientY - rect.top) / rect.height) * VIEW_H

    pointerRef.current = { active: true, x: px, y: py }

    let closest = defaultId
    let bestDist = MAX_REACH * 0.7

    for (const item of sortedShapes) {
      const d = Math.hypot(px - item.anchor[0], py - item.anchor[1])
      if (d < bestDist) {
        bestDist = d
        closest = item.node.id
      }
    }

    if (closest !== activeIdRef.current) {
      activeIdRef.current = closest
      setActiveId(closest)
    }

    kickLoop()
  }

  const handlePointerLeave = () => {
    pointerRef.current.active = false
    if (activeIdRef.current !== defaultId) {
      activeIdRef.current = defaultId
      setActiveId(defaultId)
    }
    kickLoop()
  }

  const activeNode = spec.nodes.find((n) => n.id === activeId) ?? spec.nodes[0]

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
      <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between font-mono text-[11px] text-zinc-500">
        <span className="text-zinc-800 dark:text-zinc-200 font-medium">{spec.caption}</span>
        <span>Move pointer over modules</span>
      </div>

      <div className="h-[220px] sm:h-[245px] w-full flex items-center justify-center">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="h-full w-full"
          role="img"
          aria-label={spec.caption}
        >
          <g fill="none" strokeLinecap="round">
            {edgePaths.map((edge, idx) => {
              const isLinked = edge.linkedNodeId === activeId
              return (
                <path
                  key={idx}
                  d={edge.d}
                  stroke={isLinked ? highlightStroke : traceStroke}
                  strokeWidth={isLinked ? 1.55 : 1.15}
                  style={{ transition: STROKE_TRANSITION }}
                />
              )
            })}
          </g>

          {sortedShapes.map(({ node, outerSilhouette, topFace, spine }) => {
            const isHighlighted = activeId === node.id
            const strokeColor = isHighlighted ? highlightStroke : baseStroke
            const strokeW = isHighlighted ? 1.7 : 1.15

            return (
              <g
                key={node.id}
                ref={(el) => {
                  groupRefs.current[node.id] = el
                }}
                onPointerEnter={() => {
                  activeIdRef.current = node.id
                  setActiveId(node.id)
                }}
              >
                <path
                  d={outerSilhouette}
                  fill={prismFill}
                  stroke={strokeColor}
                  strokeWidth={strokeW}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: STROKE_TRANSITION }}
                />
                <path
                  d={topFace}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeW * 0.85}
                  strokeOpacity={isHighlighted ? 0.95 : 0.65}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: STROKE_TRANSITION }}
                />
                <path
                  d={spine}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeW * 0.85}
                  strokeOpacity={isHighlighted ? 0.95 : 0.65}
                  strokeLinecap="round"
                  style={{ transition: STROKE_TRANSITION }}
                />
              </g>
            )
          })}
        </svg>
      </div>

      {/* External Readout Bar (Rule 10) */}
      <div className="border-t border-zinc-200 dark:border-zinc-800 px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-zinc-50/70 dark:bg-zinc-900/40 font-mono text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
          <span className="font-medium text-zinc-950 dark:text-zinc-100">
            {activeNode.label}
          </span>
        </div>
        <span className="text-[11px] text-zinc-600 dark:text-zinc-400 truncate">
          {activeNode.detail}
        </span>
      </div>
    </div>
  )
}
