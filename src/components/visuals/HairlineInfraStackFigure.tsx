"use client"

import * as React from "react"
import Link from "next/link"
import { Cloud, Database, Globe, Lock, Server } from "lucide-react"
import { useTheme } from "@/components/theme/ThemeProvider"
import {
  buildIsoBoxPaths,
  isoProject,
  STROKE_TRANSITION,
} from "@/lib/hairline"

interface InfraTier {
  id: string
  index: number
  title: string
  badge: string
  detail: string
  icon: React.ComponentType<{ className?: string }>
}

// Ordered bottom-to-top for painter's depth order (0 = bottom, 3 = top)
const TIERS: InfraTier[] = [
  {
    id: "tier-s3",
    index: 0,
    title: "AWS S3 + Multi-LLM Agent",
    badge: "BullMQ Jobs",
    detail: "Presigned uploads, Gemini/Groq tools, PDF/DOCX/XLSX/PPTX",
    icon: Cloud,
  },
  {
    id: "tier-ec2",
    index: 1,
    title: "AWS EC2 (t3.micro)",
    badge: "5 Containers",
    detail: "Express 5, OpenBao (192MB Raft), isolated Postgres 17 & Redis 7",
    icon: Server,
  },
  {
    id: "tier-caddy",
    index: 2,
    title: "Caddy 2 Reverse Proxy",
    badge: "Auto TLS",
    detail: "Automatic HTTPS terminating directly into app:5000",
    icon: Lock,
  },
  {
    id: "tier-vercel",
    index: 3,
    title: "Vercel Frontend SPA",
    badge: "React 19",
    detail: "Rewrites /api/* and /health to EC2 edge with Zero-CORS",
    icon: Globe,
  },
]

const VIEW_W = 340
const VIEW_H = 190
const CX = 170
const CY = 148
const UNIT = 66
const SLAB_HALF = 0.92
const SLAB_THICKNESS = 0.14
const LAYER_GAP = 0.36
const MAX_REACH = 120

export function HairlineInfraStackFigure({
  href,
  className = "lg:col-span-5",
}: {
  href: string
  className?: string
}) {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  const containerRef = React.useRef<HTMLDivElement>(null)
  const svgRef = React.useRef<SVGSVGElement>(null)
  const groupRefs = React.useRef<Record<string, SVGGElement | null>>({})

  const [activeTierId, setActiveTierId] = React.useState<string>("tier-ec2")
  const activeTierRef = React.useRef<string>("tier-ec2")
  const isExpandedRef = React.useRef<boolean>(false)

  const springsRef = React.useRef<Record<string, { y: number; vy: number }>>(
    Object.fromEntries(TIERS.map((t) => [t.id, { y: 0, vy: 0 }]))
  )
  const inViewRef = React.useRef<boolean>(true)
  const rafRef = React.useRef<number | null>(null)
  const reducedMotionRef = React.useRef<boolean>(false)

  const tierShapes = React.useMemo(
    () =>
      TIERS.map((tier) => {
        const z0 = tier.index * LAYER_GAP
        const z1 = z0 + SLAB_THICKNESS
        return {
          tier,
          ...buildIsoBoxPaths(
            -SLAB_HALF,
            SLAB_HALF,
            -SLAB_HALF,
            SLAB_HALF,
            z0,
            z1,
            CX,
            CY,
            UNIT,
            5,
            4
          ),
        }
      }),
    []
  )

  const centerSpinePath = React.useMemo(() => {
    const bot = isoProject(0, 0, 0, CX, CY, UNIT)
    const top = isoProject(0, 0, 3 * LAYER_GAP + SLAB_THICKNESS + 0.18, CX, CY, UNIT)
    return `M ${bot[0].toFixed(2)} ${bot[1].toFixed(2)} L ${top[0].toFixed(2)} ${top[1].toFixed(2)}`
  }, [])

  const stepSprings = React.useCallback(() => {
    rafRef.current = null
    if (!inViewRef.current) return

    let moving = false
    const expanded = isExpandedRef.current && !reducedMotionRef.current
    const activeObj = TIERS.find((t) => t.id === activeTierRef.current)
    const activeIdx = activeObj ? activeObj.index : 1

    for (const { tier } of tierShapes) {
      const sp = springsRef.current[tier.id]

      // Fan slabs vertically on hover & give active slab a slight extra lift
      let targetY = 0
      if (expanded) {
        const baseSpread = -(tier.index * 8)
        const aboveOffset = tier.index > activeIdx ? -7 : 0
        const focusOffset = tier.index === activeIdx ? -4 : 0
        targetY = baseSpread + aboveOffset + focusOffset
      }

      // Distance-scaled stiffness (Rule 2)
      const distFromFocus = Math.abs(tier.index - activeIdx)
      const stiffness = 0.15 - distFromFocus * 0.02
      const damping = 0.74

      sp.vy = (sp.vy + (targetY - sp.y) * stiffness) * damping
      sp.y += sp.vy

      if (Math.abs(sp.y - targetY) > 0.04 || Math.abs(sp.vy) > 0.04) {
        moving = true
      } else {
        sp.y = targetY
        sp.vy = 0
      }

      const el = groupRefs.current[tier.id]
      if (el) {
        el.setAttribute("transform", `translate(0, ${sp.y.toFixed(2)})`)
      }
    }

    if (moving) {
      rafRef.current = requestAnimationFrame(stepSprings)
    }
  }, [tierShapes])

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

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current
    if (!svg) return

    const rect = svg.getBoundingClientRect()
    const py = ((e.clientY - rect.top) / rect.height) * VIEW_H

    isExpandedRef.current = true

    let closest = activeTierRef.current
    let bestDist = MAX_REACH

    for (const { tier, center } of tierShapes) {
      const d = Math.abs(py - center[1])
      if (d < bestDist) {
        bestDist = d
        closest = tier.id
      }
    }

    if (closest !== activeTierRef.current) {
      activeTierRef.current = closest
      setActiveTierId(closest)
    }

    kickLoop()
  }

  const selectTier = (tierId: string, expanded = true) => {
    isExpandedRef.current = expanded
    if (tierId !== activeTierRef.current) {
      activeTierRef.current = tierId
      setActiveTierId(tierId)
    }
    kickLoop()
  }

  const handleContainerLeave = () => {
    isExpandedRef.current = false
    kickLoop()
  }

  const slabFill = isDark ? "#09090b" : "#ffffff"
  const baseStroke = isDark ? "#3f3f46" : "#d4d4d8"
  const spineAxisStroke = isDark ? "#27272a" : "#e4e4e7"
  const highlightStroke = isDark ? "#34d399" : "#059669"

  // Display top-to-bottom in external legend list (Vercel -> Caddy -> EC2 -> S3)
  const displayTiers = [...TIERS].reverse()

  return (
    <div
      ref={containerRef}
      onPointerLeave={handleContainerLeave}
      className={`${className} rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950 p-4 sm:p-5 flex flex-col justify-between space-y-3 select-none`}
    >
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2.5 font-mono text-xs">
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          Production Topology
        </span>
        <span className="text-[11px] text-emerald-700 dark:text-emerald-400">
          Vercel ➔ AWS EC2
        </span>
      </div>

      {/* Isometric 4-Tier Hairline Stack */}
      <div className="h-[175px] w-full flex items-center justify-center rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-950/90 overflow-hidden">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          onPointerMove={handleSvgPointerMove}
          className="h-full w-full cursor-pointer"
          role="img"
          aria-label="Searchy 4-tier Vercel and AWS EC2 stacked isometric topology"
        >
          <path
            d={centerSpinePath}
            stroke={spineAxisStroke}
            strokeWidth={1.15}
            strokeDasharray="3 3"
            strokeLinecap="round"
            fill="none"
          />

          {tierShapes.map(({ tier, outerSilhouette, topFace, spine }) => {
            const isHighlighted = activeTierId === tier.id
            const strokeColor = isHighlighted ? highlightStroke : baseStroke
            const strokeW = isHighlighted ? 1.7 : 1.15

            return (
              <g
                key={tier.id}
                ref={(el) => {
                  groupRefs.current[tier.id] = el
                }}
              >
                <path
                  d={outerSilhouette}
                  fill={slabFill}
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

      {/* Synchronized External Tier Breakdown (Rule 10) */}
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 text-xs">
        {displayTiers.map((tier) => {
          const Icon = tier.icon
          const isSelected = activeTierId === tier.id

          return (
            <Link
              key={tier.id}
              href={href}
              onPointerEnter={() => selectTier(tier.id, true)}
              className={`py-2 px-2 -mx-2 rounded-md flex items-start gap-2.5 transition-colors ${
                isSelected
                  ? "bg-emerald-500/5 dark:bg-emerald-500/10"
                  : "hover:bg-zinc-100/70 dark:hover:bg-zinc-900/50"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 shrink-0 mt-0.5 transition-colors ${
                  isSelected
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-zinc-500 dark:text-zinc-400"
                }`}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 font-mono">
                  <span
                    className={`font-medium truncate ${
                      isSelected
                        ? "text-zinc-950 dark:text-zinc-50"
                        : "text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    {tier.title}
                  </span>
                  <span
                    className={`text-[10px] shrink-0 ${
                      isSelected
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-zinc-500"
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5 truncate">
                  {tier.detail}
                </p>
              </div>
            </Link>
          )
        })}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-800 text-[11px] font-mono text-zinc-500">
        <span className="flex items-center gap-1.5">
          <Database className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>GH Actions ➔ GHCR ➔ Drizzle Migrate</span>
        </span>
      </div>
    </div>
  )
}
