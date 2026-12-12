export const COS30 = 0.8660254
export const SIN30 = 0.5

/** Maps 3D isometric coordinates (gx, gy, gz) to 2D SVG coordinates. */
export function isoProject(
  gx: number,
  gy: number,
  gz: number,
  cx: number,
  cy: number,
  unit: number
): [number, number] {
  return [
    cx + (gx - gy) * COS30 * unit,
    cy + (gx + gy) * SIN30 * unit - gz * unit,
  ]
}

/** Builds a rounded-corner closed SVG path string from polygon vertices (Hairline Rule 9). */
export function roundedPolyPath(pts: [number, number][], radius: number): string {
  const n = pts.length
  if (n < 3) return ""

  const segments: string[] = []
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n]
    const curr = pts[i]
    const next = pts[(i + 1) % n]

    const v1x = prev[0] - curr[0]
    const v1y = prev[1] - curr[1]
    const l1 = Math.hypot(v1x, v1y) || 1

    const v2x = next[0] - curr[0]
    const v2y = next[1] - curr[1]
    const l2 = Math.hypot(v2x, v2y) || 1

    const r = Math.min(radius, l1 * 0.4, l2 * 0.4)
    const p1x = curr[0] + (v1x / l1) * r
    const p1y = curr[1] + (v1y / l1) * r
    const p2x = curr[0] + (v2x / l2) * r
    const p2y = curr[1] + (v2y / l2) * r

    if (i === 0) {
      segments.push(`M ${p1x.toFixed(2)} ${p1y.toFixed(2)}`)
    } else {
      segments.push(`L ${p1x.toFixed(2)} ${p1y.toFixed(2)}`)
    }
    segments.push(
      `Q ${curr[0].toFixed(2)} ${curr[1].toFixed(2)} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`
    )
  }
  segments.push("Z")
  return segments.join(" ")
}

/** Builds outer silhouette, top deck, and center front spine paths for an isometric prism/slab. */
export function buildIsoBoxPaths(
  gx0: number,
  gx1: number,
  gy0: number,
  gy1: number,
  gz0: number,
  gz1: number,
  cx: number,
  cy: number,
  unit: number,
  outerRadius = 4.5,
  topRadius = 3.5
) {
  const tN = isoProject(gx0, gy0, gz1, cx, cy, unit)
  const tE = isoProject(gx1, gy0, gz1, cx, cy, unit)
  const tS = isoProject(gx1, gy1, gz1, cx, cy, unit)
  const tW = isoProject(gx0, gy1, gz1, cx, cy, unit)

  const bE = isoProject(gx1, gy0, gz0, cx, cy, unit)
  const bS = isoProject(gx1, gy1, gz0, cx, cy, unit)
  const bW = isoProject(gx0, gy1, gz0, cx, cy, unit)

  return {
    outerSilhouette: roundedPolyPath([tN, tE, bE, bS, bW, tW], outerRadius),
    topFace: roundedPolyPath([tN, tE, tS, tW], topRadius),
    spine: `M ${tS[0].toFixed(2)} ${tS[1].toFixed(2)} L ${bS[0].toFixed(2)} ${bS[1].toFixed(2)}`,
    anchor: tS,
    center: [
      (tN[0] + tS[0]) * 0.5,
      (tN[1] + bS[1]) * 0.5,
    ] as [number, number],
  }
}

export const STROKE_TRANSITION =
  "stroke 700ms cubic-bezier(0.22, 1, 0.36, 1), stroke-width 700ms cubic-bezier(0.22, 1, 0.36, 1), stroke-opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)"
