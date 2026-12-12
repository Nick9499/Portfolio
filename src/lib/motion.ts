export const MOTION_EASE = [0.16, 1, 0.3, 1] as const

/** Snappy initial load animation for above-the-fold hero elements. */
export function mountReveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay, ease: MOTION_EASE },
  } as const
}

/** Lightweight scroll-triggered entrance for section headers and cards. */
export function scrollReveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 0.4, delay, ease: MOTION_EASE },
  } as const
}
