"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface TooltipContextType {
  open: boolean
  setOpen: (open: boolean) => void
}

const TooltipContext = React.createContext<TooltipContextType | undefined>(undefined)

export function TooltipProvider({ children }: { children: React.ReactNode; delayDuration?: number }) {
  return <>{children}</>
}

export function Tooltip({
  children,
  open: controlledOpen,
  onOpenChange,
  className,
}: {
  children: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen

  const setOpen = React.useCallback(
    (newOpen: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(newOpen)
      }
      onOpenChange?.(newOpen)
    },
    [isControlled, onOpenChange]
  )

  return (
    <TooltipContext.Provider value={{ open, setOpen }}>
      <div className={cn("relative inline-flex items-center justify-center", className)}>
        {children}
      </div>
    </TooltipContext.Provider>
  )
}

export function TooltipTrigger({
  children,
  asChild = false,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }) {
  const context = React.useContext(TooltipContext)
  if (!context) {
    throw new Error("TooltipTrigger must be used within Tooltip")
  }

  const { setOpen } = context

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      onMouseEnter: (e: any) => {
        (children as any).props?.onMouseEnter?.(e)
        setOpen(true)
      },
      onMouseLeave: (e: any) => {
        (children as any).props?.onMouseLeave?.(e)
        setOpen(false)
      },
      onFocus: (e: any) => {
        (children as any).props?.onFocus?.(e)
        setOpen(true)
      },
      onBlur: (e: any) => {
        (children as any).props?.onBlur?.(e)
        setOpen(false)
      },
    })
  }

  return (
    <button
      type="button"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      className={className}
      {...props}
    >
      {children}
    </button>
  )
}

export function TooltipContent({
  children,
  side = "right",
  align = "center",
  className,
  sideOffset = 8,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  sideOffset?: number
}) {
  const context = React.useContext(TooltipContext)
  if (!context) {
    throw new Error("TooltipContent must be used within Tooltip")
  }

  const { open } = context

  if (!open) return null

  const horizontalAlign =
    align === "start"
      ? "left-0"
      : align === "end"
      ? "right-0"
      : "left-1/2 -translate-x-1/2"

  const sideClasses = {
    top: `bottom-full ${horizontalAlign} mb-2`,
    right: "left-full top-1/2 -translate-y-1/2 ml-2.5",
    bottom: `top-full ${horizontalAlign} mt-2`,
    left: "right-full top-1/2 -translate-y-1/2 mr-2.5",
  }

  return (
    <div
      role="tooltip"
      className={cn(
        "pointer-events-none absolute z-50 whitespace-nowrap rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-all shadow-md",
        "bg-zinc-900 text-zinc-50 border border-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-200",
        "animate-in fade-in-0 zoom-in-95",
        sideClasses[side],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
