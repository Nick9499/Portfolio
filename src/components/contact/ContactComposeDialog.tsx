"use client"

import * as React from "react"
import { PROFILE_DATA } from "@/data/portfolio-data"
import { TooltipProvider } from "@/components/ui/tooltip"
import { RichTextCoreToolbar } from "@/components/ui/rich-text-toolbar"
import {
  handleListKeyNavigation,
  insertHtmlAtEditorCursor,
  restoreEditorSelection,
  saveEditorSelection,
} from "@/lib/rte-dom"
import { AlertCircle, CheckCircle2, Loader2, Mail, Send, Trash2, X } from "lucide-react"

interface ContactComposeDialogProps {
  open: boolean
  onClose: () => void
  initialSubject?: string
}

/** Gmail-styled Console compose modal reusing the portfolio's contentEditable RTE helpers. */
export function ContactComposeDialog({
  open,
  onClose,
  initialSubject = "",
}: ContactComposeDialogProps) {
  const [fromEmail, setFromEmail] = React.useState("")
  const [fromName, setFromName] = React.useState("")
  const [subject, setSubject] = React.useState(initialSubject)
  const [honeypot, setHoneypot] = React.useState("")
  const [charCount, setCharCount] = React.useState(0)
  const [isEmpty, setIsEmpty] = React.useState(true)
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle")
  const [errorMessage, setErrorMessage] = React.useState("")

  const editorRef = React.useRef<HTMLDivElement>(null)
  const savedRangeRef = React.useRef<Range | null>(null)
  const emailInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject)
    }
  }, [initialSubject])

  React.useEffect(() => {
    if (!open) return
    const t = setTimeout(() => emailInputRef.current?.focus(), 40)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      clearTimeout(t)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  const updateBodyMetrics = () => {
    if (!editorRef.current) return
    const text = editorRef.current.innerText || ""
    setCharCount(text.replace(/\u200B/g, "").length)
    const cleanText = text.replace(/[\n\r\s\u200B]/g, "")
    const hasBlocks = editorRef.current.querySelector("ul, ol, pre, blockquote") !== null
    setIsEmpty(cleanText.length === 0 && !hasBlocks)
  }

  const formatText = (command: string) => {
    if (!editorRef.current) return
    restoreEditorSelection(editorRef.current, savedRangeRef)
    editorRef.current.focus()
    document.execCommand(command, false)
    saveEditorSelection(editorRef.current, savedRangeRef)
    updateBodyMetrics()
  }

  const insertInlineCode = () => {
    const sel = window.getSelection()?.toString() || "code"
    insertHtmlAtEditorCursor(
      editorRef.current,
      savedRangeRef,
      `<code style="background: rgba(59, 130, 246, 0.12); color: inherit; padding: 0.1rem 0.35rem; border-radius: 0.25rem; font-family: monospace; font-size: 0.85em;">${sel}</code>&nbsp;`
    )
    updateBodyMetrics()
  }

  const insertBulletList = () => {
    insertHtmlAtEditorCursor(
      editorRef.current,
      savedRangeRef,
      `<ul style="list-style-type: disc; padding-left: 1.5rem; margin: 0.5rem 0;"><li></li></ul>`,
      "li"
    )
    updateBodyMetrics()
  }

  const insertOrderedList = () => {
    insertHtmlAtEditorCursor(
      editorRef.current,
      savedRangeRef,
      `<ol style="list-style-type: decimal; padding-left: 1.5rem; margin: 0.5rem 0;"><li></li></ol>`,
      "li"
    )
    updateBodyMetrics()
  }

  const clearDraft = () => {
    setFromEmail("")
    setFromName("")
    setSubject("")
    setErrorMessage("")
    setStatus("idle")
    if (editorRef.current) {
      editorRef.current.innerHTML = ""
    }
    savedRangeRef.current = null
    setCharCount(0)
    setIsEmpty(true)
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (status === "sending") return

    const emailTrimmed = fromEmail.trim()
    const subjectTrimmed = subject.trim()
    const html = editorRef.current?.innerHTML || ""
    const text = (editorRef.current?.innerText || "").replace(/\u200B/g, "").trim()

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setStatus("error")
      setErrorMessage("Please enter a valid reply email address.")
      emailInputRef.current?.focus()
      return
    }

    if (!subjectTrimmed) {
      setStatus("error")
      setErrorMessage("Please add a subject line.")
      return
    }

    if (!text) {
      setStatus("error")
      setErrorMessage("Message body cannot be empty.")
      editorRef.current?.focus()
      return
    }

    setStatus("sending")
    setErrorMessage("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromEmail: emailTrimmed,
          fromName: fromName.trim(),
          subject: subjectTrimmed,
          html,
          text,
          website: honeypot,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setStatus("error")
        setErrorMessage(data?.error || "Could not send your message. Please try again.")
        return
      }

      setStatus("sent")
    } catch {
      setStatus("error")
      setErrorMessage("Network error while sending. Please check your connection and retry.")
    }
  }

  if (!open) return null

  return (
    <TooltipProvider delayDuration={150}>
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-compose-title"
      >
        <div
          className="console-dialog-backdrop transition-opacity"
          onClick={onClose}
        />

        <div className="console-dialog-frame relative z-10 w-full sm:max-w-2xl flex flex-col max-h-[92dvh] overflow-hidden">
          {/* Mobile Drawer Pull Handle */}
          <div className="bg-paper-2 pt-2.5 sm:hidden shrink-0">
            <div className="mx-auto h-1.5 w-12 rounded-full bg-muted-ink/25" />
          </div>

          {/* Gmail-Style Window Header */}
          <div className="flex items-center justify-between gap-3 border-b border-rule bg-paper-2 px-4 py-3 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <Mail className="h-4 w-4 text-console-accent shrink-0" />
              <div className="min-w-0">
                <h2
                  id="contact-compose-title"
                  className="text-sm font-medium text-ink leading-none"
                >
                  New Message
                </h2>
                <p className="console-measured text-[11px] text-muted-ink truncate mt-1">
                  Direct to {PROFILE_DATA.email}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close mail composer"
              className="rounded-[6px] border border-rule bg-paper p-1.5 text-muted-ink hover:text-ink hover:border-rule-2 transition-colors cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {status === "sent" ? (
            <div className="p-6 sm:p-8 space-y-5 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-rule-2 bg-cool-soft text-cool">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-medium text-ink">
                  Message delivered to inbox
                </h3>
                <p className="text-xs sm:text-sm text-ink-2 max-w-md mx-auto leading-relaxed">
                  Sent to <span className="console-measured text-ink">{PROFILE_DATA.email}</span>. Replies will go straight to{" "}
                  <span className="console-measured text-cool">{fromEmail}</span>.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={clearDraft}
                  className="console-btn-secondary h-9 px-4 text-xs cursor-pointer"
                >
                  Send Another
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearDraft()
                    onClose()
                  }}
                  className="console-btn-primary h-9 px-4 text-xs cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0 min-w-0">
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="sr-only"
                aria-hidden="true"
              />

              {/* Recipient Row */}
              <div className="flex items-center justify-between gap-2 border-b border-rule px-4 py-2.5 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-muted-ink w-11 shrink-0">To</span>
                  <span className="console-chip console-chip-cool console-measured truncate">
                    {PROFILE_DATA.email}
                  </span>
                </div>
                <span className="hidden sm:inline console-measured text-[11px] text-muted-ink shrink-0">
                  Direct Inbox
                </span>
              </div>

              {/* From & Name Rows */}
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-rule border-b border-rule text-xs">
                <label className="flex items-center gap-2.5 px-4 py-2.5">
                  <span className="text-muted-ink w-11 shrink-0">From</span>
                  <input
                    ref={emailInputRef}
                    type="email"
                    name="fromEmail"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={fromEmail}
                    onChange={(e) => setFromEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full min-w-0 bg-transparent text-base sm:text-xs text-ink placeholder:text-muted-ink focus:outline-none"
                  />
                </label>

                <label className="flex items-center gap-2.5 px-4 py-2.5">
                  <span className="text-muted-ink w-11 shrink-0">Name</span>
                  <input
                    type="text"
                    name="fromName"
                    autoComplete="name"
                    value={fromName}
                    onChange={(e) => setFromName(e.target.value)}
                    placeholder="Optional"
                    className="w-full min-w-0 bg-transparent text-base sm:text-xs text-ink placeholder:text-muted-ink focus:outline-none"
                  />
                </label>
              </div>

              {/* Subject Row */}
              <label className="flex items-center gap-2.5 border-b border-rule px-4 py-2.5 text-xs">
                <span className="text-muted-ink w-11 shrink-0">Subject</span>
                <input
                  type="text"
                  name="subject"
                  required
                  maxLength={160}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Role inquiry, architecture review, or collaboration"
                  className="w-full min-w-0 bg-transparent text-base sm:text-xs text-ink placeholder:text-muted-ink focus:outline-none"
                />
              </label>

              {/* Gmail Compose Body */}
              <div className="relative flex-1 min-h-0 min-w-0 overflow-y-auto overflow-x-hidden hover-scrollbar">
                {isEmpty && (
                  <div className="pointer-events-none absolute top-3.5 left-4 right-4 text-sm text-muted-ink select-none">
                    Write your message…
                  </div>
                )}

                <div
                  ref={editorRef}
                  contentEditable
                  suppressContentEditableWarning
                  onPaste={(e) => {
                    const plain = e.clipboardData?.getData("text/plain")
                    if (plain === undefined) return
                    e.preventDefault()
                    const normalized = plain.replace(/\u00a0/g, " ")
                    document.execCommand("insertText", false, normalized)
                    updateBodyMetrics()
                    saveEditorSelection(editorRef.current, savedRangeRef)
                  }}
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                      e.preventDefault()
                      handleSubmit()
                      return
                    }
                    handleListKeyNavigation(e, editorRef.current, updateBodyMetrics)
                    saveEditorSelection(editorRef.current, savedRangeRef)
                  }}
                  onKeyUp={() => {
                    updateBodyMetrics()
                    saveEditorSelection(editorRef.current, savedRangeRef)
                  }}
                  onMouseUp={() => saveEditorSelection(editorRef.current, savedRangeRef)}
                  onSelect={() => saveEditorSelection(editorRef.current, savedRangeRef)}
                  onInput={() => {
                    updateBodyMetrics()
                    saveEditorSelection(editorRef.current, savedRangeRef)
                  }}
                  aria-label="Email message body"
                  className="console-rte-editor min-h-[180px] sm:min-h-[220px] p-4 text-base sm:text-sm leading-relaxed text-ink focus:outline-none selection:bg-accent-soft"
                />
              </div>

              {status === "error" && errorMessage && (
                <div className="flex items-center gap-2 border-t border-rule bg-bad-soft px-4 py-2 text-xs text-bad shrink-0">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Reused RTE Formatting Bar */}
              <div className="flex flex-wrap items-center gap-1 border-t border-rule bg-paper-2 px-3 py-1.5 text-xs shrink-0">
                <RichTextCoreToolbar
                  onFormat={formatText}
                  onInsertInlineCode={insertInlineCode}
                  onInsertBulletList={insertBulletList}
                  onInsertOrderedList={insertOrderedList}
                />
                <span className="ml-auto console-measured text-[10px] text-muted-ink hidden sm:inline">
                  Ctrl/Cmd+Enter to send
                </span>
              </div>

              {/* Bottom Send Bar */}
              <div className="flex items-center justify-between gap-3 border-t border-rule bg-paper-2 px-4 py-3 shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="console-btn-primary h-9 px-4 text-xs gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Sending…</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Send</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={clearDraft}
                    disabled={status === "sending"}
                    title="Clear draft"
                    aria-label="Clear draft"
                    className="console-btn-secondary h-9 w-9 p-0 cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-muted-ink" />
                  </button>
                </div>

                <span className="console-measured text-[11px] text-muted-ink">
                  {charCount} chars
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </TooltipProvider>
  )
}
