"use client"

import * as React from "react"
import { STROKE_TRANSITION } from "@/lib/hairline"

interface BrandLogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string
  className?: string
}

/**
 * Hairline-adopted BrandLogo (follows lucasmarkes/hairline rules):
 * Fixed outer SVG frame while interior monogram strokes respond with differential spring physics.
 */
export function BrandLogo({ size = 28, className = "", ...props }: BrandLogoProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)
  const leftRef = React.useRef<SVGPathElement>(null)
  const rightRef = React.useRef<SVGPathElement>(null)
  const [isHovered, setIsHovered] = React.useState(false)

  const pointerRef = React.useRef<{ active: boolean; nx: number; ny: number }>({
    active: false,
    nx: 0,
    ny: 0,
  })
  const springsRef = React.useRef({
    lx: 0,
    ly: 0,
    lvx: 0,
    lvy: 0,
    rx: 0,
    ry: 0,
    rvx: 0,
    rvy: 0,
  })
  const rafRef = React.useRef<number | null>(null)
  const reducedMotionRef = React.useRef(false)

  const stepSprings = React.useCallback(() => {
    rafRef.current = null
    const ptr = pointerRef.current
    const s = springsRef.current

    const active = ptr.active && !reducedMotionRef.current
    // Differential motion between left white bolt and right emerald bolt (Hairline Rule 2 & 3)
    const tlx = active ? ptr.nx * 2.5 : 0
    const tly = active ? ptr.ny * 2.5 : 0
    const trx = active ? ptr.nx * 4.0 : 0
    const try_ = active ? ptr.ny * 4.0 - 1.5 : 0

    const damp = 0.72
    s.lvx = (s.lvx + (tlx - s.lx) * 0.14) * damp
    s.lvy = (s.lvy + (tly - s.ly) * 0.14) * damp
    s.lx += s.lvx
    s.ly += s.lvy

    s.rvx = (s.rvx + (trx - s.rx) * 0.18) * damp
    s.rvy = (s.rvy + (try_ - s.ry) * 0.18) * damp
    s.rx += s.rvx
    s.ry += s.rvy

    if (leftRef.current) {
      leftRef.current.setAttribute(
        "transform",
        `translate(${s.lx.toFixed(2)}, ${s.ly.toFixed(2)})`
      )
    }
    if (rightRef.current) {
      rightRef.current.setAttribute(
        "transform",
        `translate(${s.rx.toFixed(2)}, ${s.ry.toFixed(2)})`
      )
    }

    const moving =
      Math.abs(tlx - s.lx) > 0.03 ||
      Math.abs(tly - s.ly) > 0.03 ||
      Math.abs(trx - s.rx) > 0.03 ||
      Math.abs(try_ - s.ry) > 0.03 ||
      Math.abs(s.lvx) > 0.03 ||
      Math.abs(s.rvx) > 0.03

    if (moving) {
      rafRef.current = requestAnimationFrame(stepSprings)
    } else {
      s.lx = tlx
      s.ly = tly
      s.rx = trx
      s.ry = try_
      s.lvx = 0
      s.lvy = 0
      s.rvx = 0
      s.rvy = 0
    }
  }, [])

  const kick = React.useCallback(() => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(stepSprings)
    }
  }, [stepSprings])

  React.useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    pointerRef.current = { active: true, nx, ny }
    if (!isHovered) setIsHovered(true)
    kick()
  }

  const handlePointerLeave = () => {
    pointerRef.current = { active: false, nx: 0, ny: 0 }
    setIsHovered(false)
    kick()
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`shrink-0 rounded-lg select-none ${className}`}
      aria-label="Subhajit Sarkar Logo"
      role="img"
      {...props}
    >
      <rect width="100" height="100" rx="24" fill="#09090b" />
      <rect
        x="2"
        y="2"
        width="96"
        height="96"
        rx="22"
        stroke={isHovered ? "#10b981" : "#27272a"}
        strokeWidth="3"
        style={{ transition: STROKE_TRANSITION }}
      />
      <path
        ref={leftRef}
        d="M38 28L24 48H48L34 72"
        stroke="#ffffff"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        ref={rightRef}
        d="M66 28L52 48H76L62 72"
        stroke={isHovered ? "#34d399" : "#10b981"}
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transition: STROKE_TRANSITION }}
      />
    </svg>
  )
}
