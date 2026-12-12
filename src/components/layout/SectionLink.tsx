"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const STICKY_HEADER_OFFSET = 56

interface SectionLinkProps {
  sectionId: string
  href?: string
  className?: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
  children: React.ReactNode
}

/** Smoothly scrolls to the top edge of an in-page section below the sticky navbar. */
export function SectionLink({
  sectionId,
  href,
  className,
  onClick,
  children,
}: SectionLinkProps) {
  const pathname = usePathname()
  const resolvedHref = href ?? `/#${sectionId}`

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || pathname !== "/") return

    const target = document.getElementById(sectionId)
    if (!target) return

    e.preventDefault()
    window.history.replaceState(null, "", `#${sectionId}`)

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const top = Math.max(
      0,
      Math.round(target.getBoundingClientRect().top + window.scrollY - STICKY_HEADER_OFFSET)
    )

    window.scrollTo({
      top,
      behavior: reducedMotion ? "auto" : "smooth",
    })
  }

  return (
    <Link href={resolvedHref} onClick={handleClick} className={className}>
      {children}
    </Link>
  )
}
