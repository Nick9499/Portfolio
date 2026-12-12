"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { useTheme } from "@/components/theme/ThemeProvider"
import {
  buildIsoBoxPaths,
  isoProject,
  STROKE_TRANSITION,
} from "@/lib/hairline"

interface NodeSpec {
  id: string
  gx: number
  gy: number
  baseHeight: number
  label: string
  role: string
  href: string
}

const NODES: NodeSpec[] = [
  {
    id: "n-0",
    gx: -1,
    gy: -1,
    baseHeight: 0.28,
    label: "Auth & Vault",
    role: "OpenBao + MV3 SW",
    href: "/projects/searchy#architecture",
  },
  {
    id: "n-1",
    gx: 0,
    gy: -1,
    baseHeight: 0.44,
    label: "Edge Proxy",
    role: "Vercel + Caddy TLS",
    href: "/projects/searchy",
  },
  {
    id: "n-2",
    gx: 1,
    gy: -1,
    baseHeight: 0.32,
    label: "GenBI Sandbox",
    role: "Cube.js + IPC Proxy",
    href: "/work/genai-document-visualization-workspace",
  },
  {
    id: "n-3",
    gx: -1,
    gy: 0,
    baseHeight: 0.42,
    label: "Design Tokens",
    role: "Tailwind Primitives",
    href: "/work/multi-app-design-system-migration",
  },
  {
    id: "n-4",
    gx: 0,
    gy: 0,
    baseHeight: 0.74,
    label: "Core Engine",
    role: "React 19 + State",
    href: "/work/multi-app-design-system-migration",
  },
  {
    id: "n-5",
    gx: 1,
    gy: 0,
    baseHeight: 0.48,
    label: "Queues & DB",
    role: "Postgres + BullMQ",
    href: "/projects/searchy#explorer",
  },
  {
    id: "n-6",
    gx: -1,
    gy: 1,
    baseHeight: 0.3,
    label: "Normalized Tree",
    role: "O(1) State + Flutter",
    href: "/work/enterprise-hierarchical-state-engine",
  },
  {
    id: "n-7",
    gx: 0,
    gy: 1,
    baseHeight: 0.5,
    label: "Extensions",
    role: "Sandboxed iFrame",
    href: "/work/chrome-extension-architecture",
  },
  {
    id: "n-8",
    gx: 1,
    gy: 1,
    baseHeight: 0.62,
    label: "Object Store",
    role: "AWS S3 + AI SDK",
    href: "/projects/searchy",
  },
]

const SORTED_NODES = [...NODES].sort((a, b) => a.gx + a.gy - (b.gx + b.gy))

const VIEW_W = 380
const VIEW_H = 310
const CX = 190
const CY = 166
const UNIT = 52
const HALF = 0.36
const MAX_REACH = 132

const TRACE_PATHS = [
  `M ${isoProject(-1, -1, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(-1, -1, 0, CX, CY, UNIT)[1].toFixed(2)} L ${isoProject(1, -1, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(1, -1, 0, CX, CY, UNIT)[1].toFixed(2)}`,
  `M ${isoProject(-1, 0, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(-1, 0, 0, CX, CY, UNIT)[1].toFixed(2)} L ${isoProject(1, 0, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(1, 0, 0, CX, CY, UNIT)[1].toFixed(2)}`,
  `M ${isoProject(-1, 1, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(-1, 1, 0, CX, CY, UNIT)[1].toFixed(2)} L ${isoProject(1, 1, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(1, 1, 0, CX, CY, UNIT)[1].toFixed(2)}`,
  `M ${isoProject(-1, -1, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(-1, -1, 0, CX, CY, UNIT)[1].toFixed(2)} L ${isoProject(-1, 1, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(-1, 1, 0, CX, CY, UNIT)[1].toFixed(2)}`,
  `M ${isoProject(0, -1, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(0, -1, 0, CX, CY, UNIT)[1].toFixed(2)} L ${isoProject(0, 1, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(0, 1, 0, CX, CY, UNIT)[1].toFixed(2)}`,
  `M ${isoProject(1, -1, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(1, -1, 0, CX, CY, UNIT)[1].toFixed(2)} L ${isoProject(1, 1, 0, CX, CY, UNIT)[0].toFixed(2)} ${isoProject(1, 1, 0, CX, CY, UNIT)[1].toFixed(2)}`,
]

export function HairlineSystemFigure() {
  const router = useRouter()
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  const containerRef = React.useRef<HTMLDivElement>(null)
  const svgRef = React.useRef<SVGSVGElement>(null)
  const groupRefs = React.useRef<Record<string, SVGGElement | null>>({})

  const [activeId, setActiveId] = React.useState<string>("n-4")
  const activeIdRef = React.useRef<string>("n-4")

  const pointerRef = React.useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: CX,
    y: CY,
  })
  const springsRef = React.useRef<
    Record<string, { y: number; vy: number; x: number; vx: number }>
  >(
    Object.fromEntries(NODES.map((n) => [n.id, { y: 0, vy: 0, x: 0, vx: 0 }]))
  )
  const inViewRef = React.useRef<boolean>(true)
  const rafRef = React.useRef<number | null>(null)
  const reducedMotionRef = React.useRef<boolean>(false)

  const nodeShapes = React.useMemo(
    () =>
      SORTED_NODES.map((node) => ({
        node,
        ...buildIsoBoxPaths(
          node.gx - HALF,
          node.gx + HALF,
          node.gy - HALF,
          node.gy + HALF,
          0,
          node.baseHeight,
          CX,
          CY,
          UNIT
        ),
      })),
    []
  )

  const stepSprings = React.useCallback(() => {
    rafRef.current = null
    if (!inViewRef.current) return

    let moving = false
    const ptr = pointerRef.current

    for (const item of nodeShapes) {
      const { node, anchor } = item
      const spring = springsRef.current[node.id]

      let targetY = 0
      let targetX = 0
      let stiffness = 0.14

      if (ptr.active && !reducedMotionRef.current) {
        const dx = ptr.x - anchor[0]
        const dy = ptr.y - anchor[1]
        const dist = Math.hypot(dx, dy)

        if (dist < MAX_REACH) {
          const influence = Math.pow(1 - dist / MAX_REACH, 1.4)
          targetY = -20 * influence
          targetX = (dx / MAX_REACH) * 4 * influence
          stiffness = 0.08 + 0.11 * influence
        }
      }

      const damping = 0.74
      spring.vy = (spring.vy + (targetY - spring.y) * stiffness) * damping
      spring.vx = (spring.vx + (targetX - spring.x) * stiffness) * damping
      spring.y += spring.vy
      spring.x += spring.vx

      if (
        Math.abs(spring.y - targetY) > 0.04 ||
        Math.abs(spring.vy) > 0.04 ||
        Math.abs(spring.x - targetX) > 0.04 ||
        Math.abs(spring.vx) > 0.04
      ) {
        moving = true
      } else {
        spring.y = targetY
        spring.x = targetX
        spring.vy = 0
        spring.vx = 0
      }

      const el = groupRefs.current[node.id]
      if (el) {
        el.setAttribute(
          "transform",
          `translate(${spring.x.toFixed(2)}, ${spring.y.toFixed(2)})`
        )
      }
    }

    if (moving) {
      rafRef.current = requestAnimationFrame(stepSprings)
    }
  }, [nodeShapes])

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

    pointerRef.current = { active: true, x: px, y: py }

    let closestId = "n-4"
    let bestDist = MAX_REACH * 0.68

    for (const item of nodeShapes) {
      const d = Math.hypot(px - item.anchor[0], py - item.anchor[1])
      if (d < bestDist) {
        bestDist = d
        closestId = item.node.id
      }
    }

    if (closestId !== activeIdRef.current) {
      activeIdRef.current = closestId
      setActiveId(closestId)
    }

    kickLoop()
  }

  const handlePointerLeave = () => {
    pointerRef.current.active = false
    if (activeIdRef.current !== "n-4") {
      activeIdRef.current = "n-4"
      setActiveId("n-4")
    }
    kickLoop()
  }

  const activeNode = NODES.find((n) => n.id === activeId) ?? NODES[4]

  const prismFill = "var(--console-paper-2)"
  const baseStroke = "var(--console-rule-2)"
  const traceStroke = "var(--console-rule)"
  const highlightStroke = "var(--console-cool)"

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative rounded-[10px] border border-rule bg-paper-3 select-none overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-rule bg-paper-2 px-4 py-2.5 text-xs">
        <span className="font-medium text-ink">
          Platform Topology
        </span>
        <span className="console-measured text-cool">
          web / mv3 / flutter / aws
        </span>
      </div>

      <div className="aspect-[380/310] w-full flex items-center justify-center">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="h-full w-full"
          role="img"
          aria-label="Interactive isometric multi-platform system architecture map"
        >
          <g stroke={traceStroke} strokeWidth={1.15} strokeLinecap="round" fill="none">
            {TRACE_PATHS.map((d, idx) => (
              <path key={idx} d={d} />
            ))}
          </g>

          {nodeShapes.map(({ node, outerSilhouette, topFace, spine }) => {
            const isHighlighted = activeId === node.id
            const strokeColor = isHighlighted ? highlightStroke : baseStroke
            const strokeW = isHighlighted ? 1.7 : 1.15

            return (
              <g
                key={node.id}
                ref={(el) => {
                  groupRefs.current[node.id] = el
                }}
                tabIndex={0}
                role="link"
                aria-label={`${node.label} (${node.role})`}
                onClick={() => router.push(node.href)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    router.push(node.href)
                  }
                }}
                onFocus={() => {
                  activeIdRef.current = node.id
                  setActiveId(node.id)
                  const shape = nodeShapes.find((s) => s.node.id === node.id)
                  if (shape) {
                    pointerRef.current = {
                      active: true,
                      x: shape.anchor[0],
                      y: shape.anchor[1],
                    }
                    kickLoop()
                  }
                }}
                onBlur={() => {
                  pointerRef.current.active = false
                  kickLoop()
                }}
                onPointerEnter={() => {
                  activeIdRef.current = node.id
                  setActiveId(node.id)
                }}
                className="cursor-pointer focus:outline-none"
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

      {/* External Readout + Direct Navigation Trigger (Rule 10) */}
      <button
        type="button"
        onClick={() => router.push(activeNode.href)}
        className="w-full border-t border-rule px-4 py-3 flex items-center justify-between gap-3 bg-paper-2 hover:bg-paper transition-colors text-xs text-left cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="console-measured text-cool shrink-0">
            {activeNode.id}
          </span>
          <span className="font-medium text-ink truncate">
            {activeNode.label}
          </span>
          <span className="text-muted-ink truncate hidden sm:inline">
            {activeNode.role}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-console-accent font-medium shrink-0">
          <span>Inspect</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </button>
    </div>
  )
}
