export const MOTION_EASE = [0.22, 1, 0.36, 1] as const

/** Calm, unhurried entrance animation for above-the-fold hero elements. */
export function mountReveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: MOTION_EASE },
  } as const
}

/** Smooth scroll-triggered entrance for section headers and cards. */
export function scrollReveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 0.65, delay, ease: MOTION_EASE },
  } as const
}
