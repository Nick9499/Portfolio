"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  List,
  ListOrdered,
  CheckSquare,
  Command,
  AtSign,
  AlertCircle,
  FileCode,
  Search,
  Check,
  User,
  ExternalLink,
  X,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface TeamMember {
  id: string
  name: string
  email: string
  role: string
  avatarColor: string
  initials: string
}

interface SlashCommand {
  type: "task" | "bullet" | "number" | "code" | "callout" | "mention"
  label: string
  sublabel: string
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
}

const SLASH_COMMANDS: SlashCommand[] = [
  {
    type: "task",
    label: "/task",
    sublabel: "Interactive task checkbox",
    icon: CheckSquare,
    iconColor: "text-emerald-500",
  },
  {
    type: "bullet",
    label: "/bullet",
    sublabel: "Unordered bullet list",
    icon: List,
    iconColor: "text-zinc-600 dark:text-zinc-400",
  },
  {
    type: "number",
    label: "/number",
    sublabel: "Numbered sequence",
    icon: ListOrdered,
    iconColor: "text-zinc-600 dark:text-zinc-400",
  },
  {
    type: "code",
    label: "/code",
    sublabel: "Syntax highlighted block",
    icon: FileCode,
    iconColor: "text-zinc-600 dark:text-zinc-400",
  },
  {
    type: "callout",
    label: "/callout",
    sublabel: "Architecture notice box",
    icon: AlertCircle,
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    type: "mention",
    label: "@mention",
    sublabel: "Tag a team member",
    icon: AtSign,
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
]

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah.chen@taghash.io",
    role: "Lead Product Designer",
    avatarColor: "bg-pink-600 text-white",
    initials: "SC",
  },
  {
    id: "2",
    name: "Alex Rivera",
    email: "alex.rivera@taghash.io",
    role: "Staff Backend Architect",
    avatarColor: "bg-blue-600 text-white",
    initials: "AR",
  },
  {
    id: "3",
    name: "Priya Sharma",
    email: "priya.sharma@taghash.io",
    role: "Senior QA Automation",
    avatarColor: "bg-purple-600 text-white",
    initials: "PS",
  },
  {
    id: "4",
    name: "Marcus Vance",
    email: "marcus.v@taghash.io",
    role: "DevOps & SRE Lead",
    avatarColor: "bg-emerald-600 text-white",
    initials: "MV",
  },
  {
    id: "5",
    name: "Elena Rostova",
    email: "elena.r@taghash.io",
    role: "Chrome Extension Lead",
    avatarColor: "bg-amber-600 text-white",
    initials: "ER",
  },
  {
    id: "6",
    name: "David Kim",
    email: "david.kim@taghash.io",
    role: "Senior Frontend Engineer",
    avatarColor: "bg-indigo-600 text-white",
    initials: "DK",
  },
  {
    id: "7",
    name: "Maya Patel",
    email: "maya.patel@taghash.io",
    role: "Design Systems Engineer",
    avatarColor: "bg-rose-600 text-white",
    initials: "MP",
  },
  {
    id: "8",
    name: "Lucas Zhang",
    email: "lucas.z@taghash.io",
    role: "Principal Product Manager",
    avatarColor: "bg-teal-600 text-white",
    initials: "LZ",
  },
  {
    id: "9",
    name: "Amara Okafor",
    email: "amara.o@taghash.io",
    role: "Application Security Lead",
    avatarColor: "bg-red-600 text-white",
    initials: "AO",
  },
  {
    id: "10",
    name: "Liam O'Connor",
    email: "liam.oc@taghash.io",
    role: "Core Infrastructure Architect",
    avatarColor: "bg-cyan-600 text-white",
    initials: "LO",
  },
  {
    id: "11",
    name: "Sofia Gomez",
    email: "sofia.g@taghash.io",
    role: "Full Stack Engineer",
    avatarColor: "bg-violet-600 text-white",
    initials: "SG",
  },
  {
    id: "12",
    name: "Kenji Sato",
    email: "kenji.s@taghash.io",
    role: "Performance & Observability",
    avatarColor: "bg-orange-600 text-white",
    initials: "KS",
  },
]

export function TipTapPlayground() {
  const [activeEngine, setActiveEngine] = React.useState<"tiptap" | "quill">("tiptap")
  const [showMentionPopover, setShowMentionPopover] = React.useState(false)
  const [mentionSearch, setMentionSearch] = React.useState("")
  const [selectedMentionIndex, setSelectedMentionIndex] = React.useState(0)
  const [showSlashPopover, setShowSlashPopover] = React.useState(false)
  const [selectedSlashIndex, setSelectedSlashIndex] = React.useState(0)
  const [charCount, setCharCount] = React.useState(0)
  const [isEmpty, setIsEmpty] = React.useState(false)

  const editorRef = React.useRef<HTMLDivElement>(null)
  const savedRangeRef = React.useRef<Range | null>(null)
  const mentionItemRefs = React.useRef<(HTMLButtonElement | null)[]>([])
  const slashItemRefs = React.useRef<(HTMLButtonElement | null)[]>([])
  const mentionPopoverRef = React.useRef<HTMLDivElement>(null)
  const slashPopoverRef = React.useRef<HTMLDivElement>(null)
  const mentionTriggerRef = React.useRef<HTMLButtonElement>(null)
  const slashTriggerRef = React.useRef<HTMLButtonElement>(null)

  // Auto-scroll the viewport to keep the keyboard-navigated active item visible
  React.useEffect(() => {
    if (showMentionPopover && mentionItemRefs.current[selectedMentionIndex]) {
      mentionItemRefs.current[selectedMentionIndex]?.scrollIntoView({
        block: "nearest",
      })
    }
  }, [selectedMentionIndex, showMentionPopover])

  React.useEffect(() => {
    if (showSlashPopover && slashItemRefs.current[selectedSlashIndex]) {
      slashItemRefs.current[selectedSlashIndex]?.scrollIntoView({
        block: "nearest",
      })
    }
  }, [selectedSlashIndex, showSlashPopover])

  // Close popovers on click outside or global Escape keypress
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (!target) return

      if (
        showMentionPopover &&
        mentionPopoverRef.current &&
        !mentionPopoverRef.current.contains(target) &&
        !mentionTriggerRef.current?.contains(target)
      ) {
        setShowMentionPopover(false)
      }

      if (
        showSlashPopover &&
        slashPopoverRef.current &&
        !slashPopoverRef.current.contains(target) &&
        !slashTriggerRef.current?.contains(target)
      ) {
        setShowSlashPopover(false)
      }
    }

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showMentionPopover || showSlashPopover) {
          e.preventDefault()
          setShowMentionPopover(false)
          setShowSlashPopover(false)
          restoreSavedRange()
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    window.addEventListener("keydown", handleGlobalKeyDown)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      window.removeEventListener("keydown", handleGlobalKeyDown)
    }
  }, [showMentionPopover, showSlashPopover])

  // Save selection/cursor range within the editor
  const saveCurrentRange = () => {
    const sel = window.getSelection()
    if (
      sel &&
      sel.rangeCount > 0 &&
      editorRef.current &&
      editorRef.current.contains(sel.anchorNode)
    ) {
      savedRangeRef.current = sel.getRangeAt(0).cloneRange()
    }
  }

  // Restore the saved cursor position
  const restoreSavedRange = () => {
    if (!savedRangeRef.current || !editorRef.current) return
    editorRef.current.focus()
    const sel = window.getSelection()
    if (sel) {
      sel.removeAllRanges()
      sel.addRange(savedRangeRef.current)
    }
  }

  // Remove the typed trigger character ('/' or '@') preceding the cursor
  const removeTriggerChar = (char: "/" | "@") => {
    restoreSavedRange()
    const sel = window.getSelection()
    if (!sel || sel.rangeCount === 0) return
    const range = sel.getRangeAt(0)

    if (range.startContainer.nodeType === Node.TEXT_NODE) {
      const textNode = range.startContainer as Text
      const offset = range.startOffset
      if (offset > 0 && textNode.textContent && textNode.textContent[offset - 1] === char) {
        textNode.deleteData(offset - 1, 1)
        const newRange = document.createRange()
        newRange.setStart(textNode, offset - 1)
        newRange.collapse(true)
        sel.removeAllRanges()
        sel.addRange(newRange)
        savedRangeRef.current = newRange.cloneRange()
        return
      }
    }

    if (range.startContainer instanceof HTMLElement) {
      const container = range.startContainer
      const offset = range.startOffset
      if (offset > 0) {
        const prevChild = container.childNodes[offset - 1]
        if (prevChild && prevChild.nodeType === Node.TEXT_NODE) {
          const textNode = prevChild as Text
          if (textNode.textContent && textNode.textContent.endsWith(char)) {
            textNode.deleteData(textNode.length - 1, 1)
            const newRange = document.createRange()
            newRange.setStart(textNode, textNode.length)
            newRange.collapse(true)
            sel.removeAllRanges()
            sel.addRange(newRange)
            savedRangeRef.current = newRange.cloneRange()
          }
        }
      }
    }
  }

  // Initialize editor content on mount
  React.useEffect(() => {
    if (editorRef.current && !editorRef.current.innerHTML) {
      editorRef.current.innerHTML = `
        <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem;">Rich Text Editor Migration (Quill ➔ TipTap)</h2>
        <p style="margin-bottom: 0.75rem;">TipTap represents documents as immutable <strong>ProseMirror AST nodes</strong> rather than mutating host DOM directly. Try selecting text, clicking toolbar items, or typing <code>/</code> for block commands and <code>@</code> to mention teammates.</p>
        <ul style="list-style-type: disc; padding-left: 1.5rem; margin-bottom: 0.75rem;">
          <li>Figma design tokens mapped to CSS custom properties (@internal/ui)</li>
          <li>In-house Tailwind primitives & composite components with zero runtime CSS-in-JS overhead</li>
        </ul>
        <ol style="list-style-type: decimal; padding-left: 1.5rem; margin-bottom: 0.75rem;">
          <li>Audit legacy @material-ui/core and Quill dependencies</li>
          <li>Deploy multi-sprint coexistence facades via StylesProvider injectFirst</li>
          <li>Unblock React 19 compiler with zero downtime</li>
        </ol>
        <div class="task-item" data-type="task-item" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
          <input type="checkbox" checked contenteditable="false" style="width: 1rem; height: 1rem; accent-color: #10b981; cursor: pointer;" />
          <span contenteditable="true" style="flex: 1; outline: none; text-decoration: line-through; opacity: 0.7;">Eliminate Quill monolithic bundle overhead (-85KB gzip)</span>
        </div>
        <div class="task-item" data-type="task-item" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem;">
          <input type="checkbox" contenteditable="false" style="width: 1rem; height: 1rem; accent-color: #10b981; cursor: pointer;" />
          <span contenteditable="true" style="flex: 1; outline: none;">Integrate react-scan profiling for zero wasted renders</span>
        </div>
      `
      updateMetrics()
    }
  }, [])

  const updateMetrics = () => {
    if (editorRef.current) {
      const text = editorRef.current.innerText || ""
      setCharCount(text.length)
      const cleanText = text.replace(/[\n\r\s\u200B]/g, "")
      const hasInteractiveChildren =
        editorRef.current.querySelector(
          "img, input, pre, ul, ol, [data-type='task-item'], h1, h2, h3"
        ) !== null
      setIsEmpty(cleanText.length === 0 && !hasInteractiveChildren)
    }
  }

  // Formatting commands that execute directly inside the editor
  const formatText = (command: string, value: string | undefined = undefined) => {
    if (!editorRef.current) return
    restoreSavedRange()
    editorRef.current.focus()
    document.execCommand(command, false, value)
    saveCurrentRange()
    updateMetrics()
  }

  const insertHtmlAtCursor = (html: string, selectInsideSelector?: string) => {
    if (!editorRef.current) return
    restoreSavedRange()

    const sel = window.getSelection()
    if (sel && sel.rangeCount > 0 && editorRef.current.contains(sel.anchorNode)) {
      const range = sel.getRangeAt(0)
      range.deleteContents()

      const el = document.createElement("div")
      el.innerHTML = html

      const frag = document.createDocumentFragment()
      let node: ChildNode | null
      let firstEl: HTMLElement | null = null
      let lastNode: ChildNode | null = null
      while ((node = el.firstChild)) {
        if (!firstEl && node instanceof HTMLElement) {
          firstEl = node
        }
        lastNode = frag.appendChild(node)
      }

      const parentBlock =
        range.startContainer instanceof HTMLElement
          ? range.startContainer
          : range.startContainer.parentElement

      const isBlockLevel = /^(ul|ol|pre|div)$/i.test(firstEl?.tagName || "")
      const isParentEmpty =
        parentBlock &&
        parentBlock !== editorRef.current &&
        parentBlock.tagName === "P" &&
        (parentBlock.textContent?.replace(/\u200B/g, "").trim() || "") === ""

      if (isBlockLevel && isParentEmpty) {
        parentBlock.replaceWith(frag)
      } else {
        range.insertNode(frag)
      }

      editorRef.current.focus()

      if (firstEl && selectInsideSelector) {
        const target = firstEl.querySelector(selectInsideSelector) || firstEl
        const newRange = document.createRange()
        newRange.selectNodeContents(target)
        newRange.collapse(false)
        sel.removeAllRanges()
        sel.addRange(newRange)
        savedRangeRef.current = newRange.cloneRange()
      } else if (lastNode) {
        const newRange = document.createRange()
        newRange.setStartAfter(lastNode)
        newRange.collapse(true)
        sel.removeAllRanges()
        sel.addRange(newRange)
        savedRangeRef.current = newRange.cloneRange()
      }
    } else {
      editorRef.current.innerHTML += html
    }
    updateMetrics()
  }

  // Helper to find parent checklist item
  const findTaskItem = (node: Node | null): HTMLElement | null => {
    let curr = node
    while (curr && curr !== editorRef.current) {
      if (curr instanceof HTMLElement) {
        if (
          curr.classList.contains("task-item") ||
          curr.getAttribute("data-type") === "task-item" ||
          (curr.tagName === "DIV" && curr.querySelector('input[type="checkbox"]'))
        ) {
          return curr
        }
      }
      curr = curr.parentNode
    }
    return null
  }

  // Helper to find parent list item (li)
  const findListItem = (node: Node | null): HTMLElement | null => {
    let curr = node
    while (curr && curr !== editorRef.current) {
      if (curr instanceof HTMLElement && curr.tagName === "LI") {
        return curr
      }
      curr = curr.parentNode
    }
    return null
  }

  // Intercept Enter, Backspace, and Arrow keys to handle slash/mention palettes, checklists, and lists
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // 0A. Keyboard navigation when Slash Command palette is open
    if (showSlashPopover) {
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedSlashIndex((prev) => (prev + 1) % SLASH_COMMANDS.length)
        return
      }
      if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedSlashIndex((prev) => (prev - 1 + SLASH_COMMANDS.length) % SLASH_COMMANDS.length)
        return
      }
      if (e.key === "Enter") {
        e.preventDefault()
        const selected = SLASH_COMMANDS[selectedSlashIndex]
        if (selected) {
          handleSelectSlashCommand(selected.type)
        }
        return
      }
      if (e.key === "Escape") {
        e.preventDefault()
        setShowSlashPopover(false)
        restoreSavedRange()
        return
      }
    }

    // 0B. Keyboard navigation when Mention popover is open (if focus remains in editor)
    if (showMentionPopover) {
      if (e.key === "ArrowDown") {
        e.preventDefault()
        if (filteredMembers.length > 0) {
          setSelectedMentionIndex((prev) => (prev + 1) % filteredMembers.length)
        }
        return
      }
      if (e.key === "ArrowUp") {
        e.preventDefault()
        if (filteredMembers.length > 0) {
          setSelectedMentionIndex((prev) => (prev - 1 + filteredMembers.length) % filteredMembers.length)
        }
        return
      }
      if (e.key === "Enter") {
        e.preventDefault()
        if (filteredMembers.length > 0) {
          const selected = filteredMembers[selectedMentionIndex] || filteredMembers[0]
          selectMention(selected)
        }
        return
      }
      if (e.key === "Escape") {
        e.preventDefault()
        setShowMentionPopover(false)
        restoreSavedRange()
        return
      }
    }

    if (e.key === "Enter" && !e.shiftKey) {
      const sel = window.getSelection()
      if (!sel || sel.rangeCount === 0) return
      const range = sel.getRangeAt(0)

      // 1. Check if inside a checklist item
      const taskItem = findTaskItem(range.startContainer)
      if (taskItem && editorRef.current?.contains(taskItem)) {
        e.preventDefault()

        const span = taskItem.querySelector("span") || taskItem
        const text = span.textContent?.replace(/\u200B/g, "").trim() || ""

        // Double Enter: If current task item is empty, exit list and create clean line
        if (text === "") {
          const p = document.createElement("p")
          p.style.cssText = "margin-bottom: 0.75rem; min-height: 1.5rem;"
          p.innerHTML = "<br>"
          taskItem.replaceWith(p)

          const newRange = document.createRange()
          newRange.setStart(p, 0)
          newRange.collapse(true)
          sel.removeAllRanges()
          sel.addRange(newRange)
          updateMetrics()
          return
        }

        // Single Enter: Split content and create new unchecked task item below
        if (!range.collapsed) {
          range.deleteContents()
        }

        let trailingFrag: DocumentFragment | null = null
        try {
          const splitRange = range.cloneRange()
          splitRange.selectNodeContents(span)
          splitRange.setStart(range.endContainer, range.endOffset)
          trailingFrag = splitRange.extractContents()
        } catch {
          trailingFrag = null
        }

        const newTaskItem = document.createElement("div")
        newTaskItem.className = "task-item"
        newTaskItem.setAttribute("data-type", "task-item")
        newTaskItem.style.cssText =
          "display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;"

        const newCheckbox = document.createElement("input")
        newCheckbox.type = "checkbox"
        newCheckbox.setAttribute("contenteditable", "false")
        newCheckbox.style.cssText =
          "width: 1rem; height: 1rem; accent-color: #10b981; cursor: pointer;"

        const newSpan = document.createElement("span")
        newSpan.setAttribute("contenteditable", "true")
        newSpan.style.cssText = "flex: 1; outline: none;"

        if (
          trailingFrag &&
          trailingFrag.textContent &&
          trailingFrag.textContent.replace(/\u200B/g, "").trim() !== ""
        ) {
          newSpan.appendChild(trailingFrag)
        } else {
          newSpan.innerHTML = "<br>"
        }

        newTaskItem.appendChild(newCheckbox)
        newTaskItem.appendChild(newSpan)

        taskItem.after(newTaskItem)

        const newRange = document.createRange()
        newRange.setStart(newSpan, 0)
        newRange.collapse(true)
        sel.removeAllRanges()
        sel.addRange(newRange)
        updateMetrics()
        return
      }

      // 2. Check if inside a list item (bullet or numbered)
      const li = findListItem(range.startContainer)
      if (li && editorRef.current?.contains(li)) {
        e.preventDefault()

        const liText = li.textContent?.replace(/\u200B/g, "").trim() || ""

        // Double Enter: If current li is empty, exit list and create clean line
        if (liText === "") {
          const listParent = li.parentElement
          const p = document.createElement("p")
          p.style.cssText = "margin-bottom: 0.75rem; min-height: 1.5rem;"
          p.innerHTML = "<br>"

          if (!listParent || listParent.children.length <= 1) {
            ;(listParent || li).replaceWith(p)
          } else if (li === listParent.lastElementChild) {
            li.remove()
            listParent.after(p)
          } else if (li === listParent.firstElementChild) {
            li.remove()
            listParent.before(p)
          } else {
            const nextList = listParent.cloneNode(false) as HTMLElement
            while (li.nextSibling) {
              nextList.appendChild(li.nextSibling)
            }
            li.remove()
            listParent.after(p)
            p.after(nextList)
          }

          const newRange = document.createRange()
          newRange.setStart(p, 0)
          newRange.collapse(true)
          sel.removeAllRanges()
          sel.addRange(newRange)
          updateMetrics()
          return
        }

        // Single Enter: Split content and create next li
        if (!range.collapsed) {
          range.deleteContents()
        }

        let trailingFrag: DocumentFragment | null = null
        try {
          const splitRange = range.cloneRange()
          splitRange.selectNodeContents(li)
          splitRange.setStart(range.endContainer, range.endOffset)
          trailingFrag = splitRange.extractContents()
        } catch {
          trailingFrag = null
        }

        const newLi = document.createElement("li")
        if (
          trailingFrag &&
          trailingFrag.textContent &&
          trailingFrag.textContent.replace(/\u200B/g, "").trim() !== ""
        ) {
          newLi.appendChild(trailingFrag)
        } else {
          newLi.innerHTML = "<br>"
        }

        li.after(newLi)

        const newRange = document.createRange()
        newRange.setStart(newLi, 0)
        newRange.collapse(true)
        sel.removeAllRanges()
        sel.addRange(newRange)
        updateMetrics()
        return
      }
    }

    // Backspace: if empty task item or empty li, convert to standard line
    if (e.key === "Backspace") {
      const sel = window.getSelection()
      if (!sel || sel.rangeCount === 0) return
      const range = sel.getRangeAt(0)

      if (range.collapsed) {
        const taskItem = findTaskItem(range.startContainer)
        if (taskItem && editorRef.current?.contains(taskItem)) {
          const span = taskItem.querySelector("span") || taskItem
          const text = span.textContent?.replace(/\u200B/g, "").trim() || ""
          if (text === "") {
            e.preventDefault()
            const p = document.createElement("p")
            p.style.cssText = "margin-bottom: 0.75rem; min-height: 1.5rem;"
            p.innerHTML = "<br>"
            taskItem.replaceWith(p)

            const newRange = document.createRange()
            newRange.setStart(p, 0)
            newRange.collapse(true)
            sel.removeAllRanges()
            sel.addRange(newRange)
            updateMetrics()
            return
          }
        }

        const li = findListItem(range.startContainer)
        if (li && editorRef.current?.contains(li)) {
          const liText = li.textContent?.replace(/\u200B/g, "").trim() || ""
          if (liText === "") {
            e.preventDefault()
            const listParent = li.parentElement
            const p = document.createElement("p")
            p.style.cssText = "margin-bottom: 0.75rem; min-height: 1.5rem;"
            p.innerHTML = "<br>"

            if (!listParent || listParent.children.length <= 1) {
              ;(listParent || li).replaceWith(p)
            } else if (li === listParent.lastElementChild) {
              li.remove()
              listParent.after(p)
            } else if (li === listParent.firstElementChild) {
              li.remove()
              listParent.before(p)
            } else {
              const nextList = listParent.cloneNode(false) as HTMLElement
              while (li.nextSibling) {
                nextList.appendChild(li.nextSibling)
              }
              li.remove()
              listParent.after(p)
              p.after(nextList)
            }

            const newRange = document.createRange()
            newRange.setStart(p, 0)
            newRange.collapse(true)
            sel.removeAllRanges()
            sel.addRange(newRange)
            updateMetrics()
            return
          }
        }
      }
    }
  }

  // Handle interactive checkbox toggles inside the contenteditable editor
  const handleEditorClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      const parent = target.closest(".task-item, [data-type='task-item']") || target.parentElement
      const span = parent?.querySelector("span")
      if (span) {
        if (target.checked) {
          span.style.textDecoration = "line-through"
          span.style.opacity = "0.7"
        } else {
          span.style.textDecoration = "none"
          span.style.opacity = "1"
        }
      }
      updateMetrics()
    }
  }

  const handleEditorChange = (e: React.FormEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      const parent = target.closest(".task-item, [data-type='task-item']") || target.parentElement
      const span = parent?.querySelector("span")
      if (span) {
        if (target.checked) {
          span.style.textDecoration = "line-through"
          span.style.opacity = "0.7"
        } else {
          span.style.textDecoration = "none"
          span.style.opacity = "1"
        }
      }
      updateMetrics()
    }
  }

  // Handle key events: detect typing '/' or '@'
  const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
    updateMetrics()
    saveCurrentRange()

    // Detect @ for mention
    if (e.key === "@") {
      saveCurrentRange()
      setShowMentionPopover(true)
      setSelectedMentionIndex(0)
      setShowSlashPopover(false)
      setMentionSearch("")
      return
    }

    // Detect / for slash command
    if (e.key === "/") {
      saveCurrentRange()
      setShowSlashPopover(true)
      setSelectedSlashIndex(0)
      setShowMentionPopover(false)
      return
    }

    // Close on Escape
    if (e.key === "Escape") {
      setShowMentionPopover(false)
      setShowSlashPopover(false)
      restoreSavedRange()
    }
  }

  // Handle slash command palette item selection
  const handleSelectSlashCommand = (
    type: "task" | "bullet" | "number" | "code" | "callout" | "mention"
  ) => {
    restoreSavedRange()
    removeTriggerChar("/")
    setShowSlashPopover(false)

    if (type === "task") {
      const checklistHtml = `
        <div class="task-item" data-type="task-item" style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.25rem; margin-bottom: 0.5rem;">
          <input type="checkbox" contenteditable="false" style="width: 1rem; height: 1rem; accent-color: #10b981; cursor: pointer;" />
          <span contenteditable="true" style="flex: 1; outline: none;"><br></span>
        </div>
      `
      insertHtmlAtCursor(checklistHtml, "span")
    } else if (type === "bullet") {
      const bulletHtml = `
        <ul style="list-style-type: disc; padding-left: 1.5rem; margin-bottom: 0.75rem;">
          <li><br></li>
        </ul>
      `
      insertHtmlAtCursor(bulletHtml, "li")
    } else if (type === "number") {
      const numberHtml = `
        <ol style="list-style-type: decimal; padding-left: 1.5rem; margin-bottom: 0.75rem;">
          <li><br></li>
        </ol>
      `
      insertHtmlAtCursor(numberHtml, "li")
    } else if (type === "code") {
      const codeHtml = `
        <pre style="background: #09090b; color: #34d399; padding: 0.75rem; border-radius: 0.5rem; font-family: monospace; font-size: 0.75rem; margin: 0.5rem 0; border: 1px solid #27272a;"><code>// TipTap Schema Extension\nTaskItem.configure({ nested: true });</code></pre>
      `
      insertHtmlAtCursor(codeHtml, "code")
    } else if (type === "callout") {
      const calloutHtml = `
        <div style="padding: 0.75rem; border-radius: 0.5rem; background: rgba(168, 85, 247, 0.1); border: 1px solid rgba(168, 85, 247, 0.3); color: inherit; font-size: 0.8125rem; margin: 0.5rem 0;">
          <strong>Notice:</strong> All legacy Quill endpoints were fully migrated with zero client regression.
        </div>
      `
      insertHtmlAtCursor(calloutHtml)
    } else if (type === "mention") {
      setShowMentionPopover(true)
      setMentionSearch("")
    }
  }

  // Actions for toolbar lists & elements
  const handleInsertBulletList = () => {
    restoreSavedRange()
    const bulletHtml = `
      <ul style="list-style-type: disc; padding-left: 1.5rem; margin-bottom: 0.75rem;">
        <li>New bullet item...</li>
      </ul>
    `
    insertHtmlAtCursor(bulletHtml, "li")
  }

  const handleInsertNumberedList = () => {
    restoreSavedRange()
    const numberHtml = `
      <ol style="list-style-type: decimal; padding-left: 1.5rem; margin-bottom: 0.75rem;">
        <li>New numbered item...</li>
      </ol>
    `
    insertHtmlAtCursor(numberHtml, "li")
  }

  const handleInsertChecklist = () => {
    restoreSavedRange()
    const checklistHtml = `
      <div class="task-item" data-type="task-item" style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.25rem; margin-bottom: 0.5rem;">
        <input type="checkbox" contenteditable="false" style="width: 1rem; height: 1rem; accent-color: #10b981; cursor: pointer;" />
        <span contenteditable="true" style="flex: 1; outline: none;">New verification task item...</span>
      </div>
    `
    insertHtmlAtCursor(checklistHtml, "span")
  }

  const handleInsertCodeBlock = () => {
    restoreSavedRange()
    const codeHtml = `
      <pre style="background: #09090b; color: #34d399; padding: 0.75rem; border-radius: 0.5rem; font-family: monospace; font-size: 0.75rem; margin: 0.5rem 0; border: 1px solid #27272a;"><code>// TipTap Schema Extension\nTaskItem.configure({ nested: true });</code></pre>
    `
    insertHtmlAtCursor(codeHtml, "code")
    setShowSlashPopover(false)
  }

  const handleInsertCallout = () => {
    restoreSavedRange()
    const calloutHtml = `
      <div style="padding: 0.75rem; border-radius: 0.5rem; background: rgba(168, 85, 247, 0.1); border: 1px solid rgba(168, 85, 247, 0.3); color: inherit; font-size: 0.8125rem; margin: 0.5rem 0;">
        <strong>Notice:</strong> All legacy Quill endpoints were fully migrated with zero client regression.
      </div>
    `
    insertHtmlAtCursor(calloutHtml)
    setShowSlashPopover(false)
  }

  // Insert Selected Mention into Editor Input at the exact cursor position
  const selectMention = (member: TeamMember) => {
    restoreSavedRange()
    removeTriggerChar("@")
    const mentionBadge = `
      <span contenteditable="false" style="display: inline-flex; align-items: center; gap: 0.25rem; background: rgba(14, 165, 233, 0.15); color: #0284c7; padding: 0.1rem 0.5rem; border-radius: 9999px; font-weight: 600; font-size: 0.75rem; border: 1px solid rgba(14, 165, 233, 0.3); margin: 0 0.15rem; user-select: none;">
        @${member.name}
      </span>&nbsp;
    `
    insertHtmlAtCursor(mentionBadge)
    setShowMentionPopover(false)
    setMentionSearch("")
  }

  const filteredMembers = TEAM_MEMBERS.filter(
    (m) =>
      m.name.toLowerCase().includes(mentionSearch.toLowerCase()) ||
      m.email.toLowerCase().includes(mentionSearch.toLowerCase()) ||
      m.role.toLowerCase().includes(mentionSearch.toLowerCase())
  )

  return (
    <TooltipProvider delayDuration={150}>
      <div className="space-y-6">
        {/* Top Comparison Toggle Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Rich Text Engine Architecture
              </span>
              <Badge variant="outline" className="text-[11px] border-zinc-200 dark:border-zinc-800 font-mono">
                TipTap Canvas
              </Badge>
            </div>
            <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-100 mt-1">
              Headless TipTap (ProseMirror) vs Legacy Quill
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
              Live WYSIWYG editor input. Test bold, lists, checkboxes, and type <kbd className="px-1 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 font-mono text-[10px]">@</kbd> for team mentions or <kbd className="px-1 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 font-mono text-[10px]">/</kbd> for commands.
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-200/60 p-1 dark:border-zinc-800 dark:bg-zinc-900 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setActiveEngine("tiptap")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                activeEngine === "tiptap"
                  ? "bg-white text-emerald-700 border border-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-300"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              TipTap (Modern)
            </button>
            <button
              type="button"
              onClick={() => setActiveEngine("quill")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                activeEngine === "quill"
                  ? "bg-white text-zinc-950 border border-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              Legacy Quill (v1)
            </button>
          </div>
        </div>

        {/* Telemetry Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xs">
            <div className="text-[11px] font-mono text-zinc-500">Bundle Size (Gzip)</div>
            <div className="text-base font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
              {activeEngine === "tiptap" ? "127 KB (-58.9%)" : "310 KB (Monolithic)"}
            </div>
            <div className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 mt-1">
              {activeEngine === "tiptap" ? "Tree-shakable extensions" : "Heavy global stylesheets"}
            </div>
          </div>

          <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xs">
            <div className="text-[11px] font-mono text-zinc-500">Keystroke Latency</div>
            <div className="text-base font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
              {activeEngine === "tiptap" ? "< 8ms (4.7x faster)" : "38ms (DOM Thrashing)"}
            </div>
            <div className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 mt-1">
              {activeEngine === "tiptap" ? "Isolated AST state updates" : "Parent sidebar re-renders"}
            </div>
          </div>

          <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xs">
            <div className="text-[11px] font-mono text-zinc-500">Runtime CSS Overhead</div>
            <div className="text-base font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
              {activeEngine === "tiptap" ? "0 ms (Tailwind)" : "45 ms (MUI JSS Inject)"}
            </div>
            <div className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 mt-1">
              {activeEngine === "tiptap" ? "Zero runtime CSS-in-JS" : "Blocks React 19 compiler"}
            </div>
          </div>

          <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xs">
            <div className="text-[11px] font-mono text-zinc-500">React Core Version</div>
            <div className="text-base font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
              {activeEngine === "tiptap" ? "React 19 (Unblocked)" : "React 17 (Pinned by MUI)"}
            </div>
            <div className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 mt-1">
              {activeEngine === "tiptap" ? "Server actions & Auto-memo" : "Blocked by legacy JSS hooks"}
            </div>
          </div>
        </div>

        {/* Unified Rich Text Editor Container */}
        <div className="relative rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-md transition-colors">
          {/* Toolbar with shadcn Tooltips */}
          <div className="flex flex-wrap items-center gap-1 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/60 p-2 text-xs">
            {/* Bold */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatText("bold")}
                  className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                  aria-label="Bold"
                >
                  <Bold className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Bold (Ctrl+B)</TooltipContent>
            </Tooltip>

            {/* Italic */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatText("italic")}
                  className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                  aria-label="Italic"
                >
                  <Italic className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Italic (Ctrl+I)</TooltipContent>
            </Tooltip>

            {/* Strikethrough */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatText("strikeThrough")}
                  className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                  aria-label="Strikethrough"
                >
                  <Strikethrough className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Strikethrough</TooltipContent>
            </Tooltip>

            {/* Inline Code */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    const sel = window.getSelection()?.toString() || "code"
                    insertHtmlAtCursor(
                      `<code style="background: rgba(14, 165, 233, 0.1); color: #0284c7; padding: 0.1rem 0.35rem; border-radius: 0.25rem; font-family: monospace; font-size: 0.8em;">${sel}</code>&nbsp;`
                    )
                  }}
                  className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                  aria-label="Inline Code"
                >
                  <Code className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Inline Code (`code`)</TooltipContent>
            </Tooltip>

            <div className="h-4 w-px bg-zinc-300 dark:bg-zinc-800 mx-1.5" />

            {/* Bullet List */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleInsertBulletList}
                  className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                  aria-label="Bullet List"
                >
                  <List className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Bullet List (•)</TooltipContent>
            </Tooltip>

            {/* Ordered List */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleInsertNumberedList}
                  className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                  aria-label="Numbered List"
                >
                  <ListOrdered className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Numbered List (1.)</TooltipContent>
            </Tooltip>

            {/* Checklist */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleInsertChecklist}
                  className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                  aria-label="Task Checklist"
                >
                  <CheckSquare className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Task Checklist ([ ])</TooltipContent>
            </Tooltip>

            <div className="h-4 w-px bg-zinc-300 dark:bg-zinc-800 mx-1.5" />

            {/* Mention Member (@) Button */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  ref={mentionTriggerRef}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    saveCurrentRange()
                    setShowMentionPopover(!showMentionPopover)
                    setSelectedMentionIndex(0)
                    setShowSlashPopover(false)
                    setMentionSearch("")
                  }}
                  className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
                    showMentionPopover
                      ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 font-medium"
                      : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
                  }`}
                  aria-label="Mention Member"
                >
                  <AtSign className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-mono text-[11px]">@mention</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Mention Teammate (@)</TooltipContent>
            </Tooltip>

            {/* Slash Commands (/) Button */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  ref={slashTriggerRef}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    saveCurrentRange()
                    setShowSlashPopover(!showSlashPopover)
                    setSelectedSlashIndex(0)
                    setShowMentionPopover(false)
                  }}
                  className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
                    showSlashPopover
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-medium"
                      : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
                  }`}
                  aria-label="Block Commands"
                >
                  <Command className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-400" />
                  <span className="font-mono text-[11px]">/ commands</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Block Commands (/)</TooltipContent>
            </Tooltip>

            <div className="ml-auto flex items-center gap-2">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400">
                {activeEngine === "tiptap" ? "ProseMirror AST" : "Legacy Quill"}
              </span>
            </div>
          </div>

          {/* FLOATING POPOVER 1: Team Mention (@) Popover */}
          <AnimatePresence>
            {showMentionPopover && (
              <motion.div
                ref={mentionPopoverRef}
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="absolute top-12 left-4 sm:left-8 z-30 w-[380px] sm:w-[420px] max-w-[calc(100%-2rem)] rounded-xl border border-zinc-200 bg-white p-3 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex items-center gap-2 px-1.5 pb-2.5 mb-1.5 border-b border-zinc-100 dark:border-zinc-800">
                  <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <input
                    type="text"
                    value={mentionSearch}
                    onChange={(e) => {
                      setMentionSearch(e.target.value)
                      setSelectedMentionIndex(0)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault()
                        if (filteredMembers.length > 0) {
                          setSelectedMentionIndex((prev) => (prev + 1) % filteredMembers.length)
                        }
                        return
                      }
                      if (e.key === "ArrowUp") {
                        e.preventDefault()
                        if (filteredMembers.length > 0) {
                          setSelectedMentionIndex(
                            (prev) => (prev - 1 + filteredMembers.length) % filteredMembers.length
                          )
                        }
                        return
                      }
                      if (e.key === "Enter") {
                        e.preventDefault()
                        if (filteredMembers.length > 0) {
                          const selected =
                            filteredMembers[selectedMentionIndex] || filteredMembers[0]
                          selectMention(selected)
                        }
                        return
                      }
                      if (e.key === "Escape") {
                        e.preventDefault()
                        setShowMentionPopover(false)
                        restoreSavedRange()
                        return
                      }
                    }}
                    placeholder="Search people by name or email..."
                    className="w-full bg-transparent text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none placeholder:text-zinc-400"
                    autoFocus
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setShowMentionPopover(false)
                      restoreSavedRange()
                    }}
                    className="p-0.5 rounded text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors shrink-0"
                    aria-label="Close"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="max-h-72 sm:max-h-80 overflow-y-auto hover-scrollbar px-1.5 py-1 space-y-1">
                  {filteredMembers.length === 0 ? (
                    <div className="text-center py-4 text-xs text-zinc-500 font-mono">
                      No team members found
                    </div>
                  ) : (
                    filteredMembers.map((member, idx) => {
                      const isSelected = idx === selectedMentionIndex
                      return (
                        <button
                          key={member.id}
                          ref={(el) => {
                            mentionItemRefs.current[idx] = el
                          }}
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onMouseEnter={() => setSelectedMentionIndex(idx)}
                          onClick={() => selectMention(member)}
                          className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-left transition-colors group cursor-pointer ${
                            isSelected
                              ? "bg-emerald-500/10 text-zinc-950 dark:text-zinc-100 ring-1 ring-emerald-500/40"
                              : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            {/* Avatar */}
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 shadow-xs ${member.avatarColor}`}
                            >
                              {member.initials}
                            </div>

                            {/* Details */}
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate flex items-center gap-1.5">
                                <span className="shrink-0">{member.name}</span>
                                <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 font-normal truncate">
                                  • {member.role}
                                </span>
                              </div>
                              <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                                {member.email}
                              </div>
                            </div>
                          </div>

                          {isSelected && (
                            <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400 bg-emerald-500/15 px-1.5 py-0.5 rounded shrink-0 ml-1.5">
                              ↵
                            </span>
                          )}
                        </button>
                      )
                    })
                  )}
                </div>

                <div className="pt-2 mt-2 border-t border-zinc-100 dark:border-zinc-800 text-[10px] font-mono text-zinc-400 flex items-center justify-between px-1.5">
                  <span>↑↓ to navigate</span>
                  <span>↵ select • Esc</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* FLOATING POPOVER 2: Slash (/) Command Palette */}
          <AnimatePresence>
            {showSlashPopover && (
              <motion.div
                ref={slashPopoverRef}
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="absolute top-12 left-12 sm:left-32 z-30 w-80 sm:w-[340px] max-w-[calc(100%-2rem)] rounded-xl border border-zinc-200 bg-white p-2.5 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="text-[11px] font-mono font-medium text-emerald-700 dark:text-emerald-400 px-1.5 py-1 mb-1">
                  Insert Block Element
                </div>

                <div className="space-y-1 max-h-72 overflow-y-auto hover-scrollbar px-1.5 py-0.5">
                  {SLASH_COMMANDS.map((cmd, idx) => {
                    const isSelected = idx === selectedSlashIndex
                    const IconComponent = cmd.icon
                    return (
                      <button
                        key={cmd.type}
                        ref={(el) => {
                          slashItemRefs.current[idx] = el
                        }}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setSelectedSlashIndex(idx)}
                        onClick={() => handleSelectSlashCommand(cmd.type)}
                        className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-1.5 rounded-lg text-left transition-colors text-xs cursor-pointer ${
                          isSelected
                            ? "bg-emerald-500/10 text-zinc-950 dark:text-zinc-100 ring-1 ring-emerald-500/40 font-medium"
                            : "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <IconComponent className={`w-4 h-4 ${cmd.iconColor}`} />
                          <div>
                            <div className="font-medium">{cmd.label}</div>
                            <div className="text-[10px] text-zinc-500">{cmd.sublabel}</div>
                          </div>
                        </div>

                        {isSelected && (
                          <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400 bg-emerald-500/15 px-1.5 py-0.5 rounded shrink-0">
                            ↵
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="pt-2 mt-1 border-t border-zinc-100 dark:border-zinc-800 text-[10px] font-mono text-zinc-400 flex items-center justify-between px-1.5">
                  <span>↑↓ to navigate</span>
                  <span>↵ select • Esc</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* THE SINGLE UNIFIED CONTENTEDITABLE INPUT CANVAS */}
          <div className="relative">
            {isEmpty && (
              <div className="pointer-events-none absolute top-5 left-5 right-5 select-none text-zinc-400 dark:text-zinc-500 font-sans leading-relaxed z-10">
                {/* Primary inline line (aligned with initial cursor) */}
                <div className="flex items-center gap-1.5 text-sm text-zinc-400 dark:text-zinc-500">
                  <span>Type</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60 font-mono text-xs text-zinc-900 dark:text-zinc-100 font-medium">
                    /
                  </kbd>
                  <span>for block commands,</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60 font-mono text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                    @
                  </kbd>
                  <span>to mention teammates, or start writing...</span>
                </div>

                {/* Feature overview guide cards */}
                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/60 space-y-2">
                  <div className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 font-medium">
                    TipTap Engine Features
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-zinc-50/80 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/60">
                      <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <div>
                        <div className="font-medium text-zinc-800 dark:text-zinc-200">/task</div>
                        <div className="text-[10px] text-zinc-500">Task checkboxes with toggleable strikethrough</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-2 rounded-lg bg-zinc-50/80 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/60">
                      <AtSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <div>
                        <div className="font-medium text-zinc-800 dark:text-zinc-200">@mention</div>
                        <div className="text-[10px] text-zinc-500">12 team members with ↑↓ keyboard nav &amp; search</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-2 rounded-lg bg-zinc-50/80 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/60">
                      <List className="w-4 h-4 text-zinc-600 dark:text-zinc-400 shrink-0" />
                      <div>
                        <div className="font-medium text-zinc-800 dark:text-zinc-200">/bullet &amp; /number</div>
                        <div className="text-[10px] text-zinc-500">Enter creates next, Double Enter exits to new line</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-2 rounded-lg bg-zinc-50/80 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/60">
                      <FileCode className="w-4 h-4 text-zinc-600 dark:text-zinc-400 shrink-0" />
                      <div>
                        <div className="font-medium text-zinc-800 dark:text-zinc-200">/code &amp; /callout</div>
                        <div className="text-[10px] text-zinc-500">Syntax highlighted blocks &amp; notice boxes</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onKeyDown={(e) => {
                handleKeyDown(e)
                saveCurrentRange()
              }}
              onKeyUp={handleKeyUp}
              onClick={(e) => {
                handleEditorClick(e)
                saveCurrentRange()
              }}
              onMouseUp={saveCurrentRange}
              onSelect={saveCurrentRange}
              onChange={handleEditorChange}
              onInput={() => {
                updateMetrics()
                saveCurrentRange()
              }}
              className="min-h-[300px] max-h-[500px] overflow-y-auto hover-scrollbar p-5 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-0 selection:bg-emerald-500/20"
            />
          </div>

          {/* Bottom Live Telemetry Status Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950/70 px-4 py-2.5 text-xs text-zinc-500 gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                TipTap Headless Core Active
              </span>
              <span className="hidden sm:inline text-zinc-400 dark:text-zinc-600">•</span>
              <span className="text-zinc-600 dark:text-zinc-400 text-[11px]">
                Direct WYSIWYG Input Canvas
              </span>
            </div>

            <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 flex items-center gap-3">
              <span>Characters: {charCount}</span>
              <span>•</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                Latency: {activeEngine === "tiptap" ? "<8ms" : "38ms"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
