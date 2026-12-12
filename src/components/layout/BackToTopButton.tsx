"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUp } from "lucide-react"
import { MOTION_EASE } from "@/lib/motion"

const SCROLL_SHOW_THRESHOLD = 360

/** Floating Console button that returns the viewport to the top once scrolled. */
export function BackToTopButton() {
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const updateVisibility = () => {
      setVisible(window.scrollY > SCROLL_SHOW_THRESHOLD)
    }

    updateVisibility()
    window.addEventListener("scroll", updateVisibility, { passive: true })
    return () => window.removeEventListener("scroll", updateVisibility)
  }, [])

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.18, ease: MOTION_EASE }}
          aria-label="Scroll back to top"
          title="Back to top"
          className="console-btn-secondary fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 h-10 w-10 p-0 rounded-[8px] border-rule-2 bg-paper-2 text-ink hover:border-console-accent hover:text-console-accent shadow-sm cursor-pointer"
        >
          <ArrowUp className="h-4 w-4 text-console-accent shrink-0" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
