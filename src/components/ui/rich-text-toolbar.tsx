"use client"

import * as React from "react"
import { Bold, Code, Italic, List, ListOrdered, Strikethrough } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface RichTextCoreToolbarProps {
  onFormat: (command: string) => void
  onInsertInlineCode: () => void
  onInsertBulletList: () => void
  onInsertOrderedList: () => void
  children?: React.ReactNode
}

/** Shared formatting controls (bold, italic, strike, inline code, lists) reused across RTE canvases. */
export function RichTextCoreToolbar({
  onFormat,
  onInsertInlineCode,
  onInsertBulletList,
  onInsertOrderedList,
  children,
}: RichTextCoreToolbarProps) {
  const buttons = [
    { label: "Bold", hint: "Bold (Ctrl+B)", icon: Bold, onClick: () => onFormat("bold") },
    { label: "Italic", hint: "Italic (Ctrl+I)", icon: Italic, onClick: () => onFormat("italic") },
    {
      label: "Strikethrough",
      hint: "Strikethrough",
      icon: Strikethrough,
      onClick: () => onFormat("strikeThrough"),
    },
    { label: "Inline Code", hint: "Inline Code (`code`)", icon: Code, onClick: onInsertInlineCode },
  ]

  const listButtons = [
    { label: "Bullet List", hint: "Bullet List (•)", icon: List, onClick: onInsertBulletList },
    {
      label: "Numbered List",
      hint: "Numbered List (1.)",
      icon: ListOrdered,
      onClick: onInsertOrderedList,
    },
  ]

  return (
    <>
      {buttons.map((btn) => {
        const Icon = btn.icon
        return (
          <Tooltip key={btn.label}>
            <TooltipTrigger asChild>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={btn.onClick}
                className="p-1.5 rounded text-ink-2 hover:bg-paper-3 hover:text-ink transition-colors cursor-pointer"
                aria-label={btn.label}
              >
                <Icon className="w-4 h-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="hidden sm:block">
              {btn.hint}
            </TooltipContent>
          </Tooltip>
        )
      })}

      <div className="h-4 w-px bg-rule mx-1.5" />

      {listButtons.map((btn) => {
        const Icon = btn.icon
        return (
          <Tooltip key={btn.label}>
            <TooltipTrigger asChild>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={btn.onClick}
                className="p-1.5 rounded text-ink-2 hover:bg-paper-3 hover:text-ink transition-colors cursor-pointer"
                aria-label={btn.label}
              >
                <Icon className="w-4 h-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="hidden sm:block">
              {btn.hint}
            </TooltipContent>
          </Tooltip>
        )
      })}

      {children}
    </>
  )
}
