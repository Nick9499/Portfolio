"use client"

import { useEffect, useRef, useState } from "react"
import { Play, Video, X } from "lucide-react"

export interface DemoChapter {
  timeLabel: string
  seconds: number
  title: string
  detail: string
}

type VideoQuality = "1080p" | "2k"

const QUALITY_SOURCES: Record<VideoQuality, { src: string; label: string }> = {
  "1080p": { src: "/demos/searchy-demo-1080.mp4", label: "1080p HD" },
  "2k": { src: "/demos/searchy-demo-2k.mp4", label: "2K Native" },
}

export const SEARCHY_DEMO_CHAPTERS: DemoChapter[] = [
  {
    timeLabel: "00:00",
    seconds: 0,
    title: "Sign-In & 2FA",
    detail: "Invite-only login + 6-digit TOTP authenticator flow",
  },
  {
    timeLabel: "00:15",
    seconds: 15,
    title: "Drive & Previews",
    detail: "S3 files, in-app PDF & formatted DOCX document viewers",
  },
  {
    timeLabel: "00:31",
    seconds: 31,
    title: "Folders, Trash & Sync",
    detail: "Folder CRUD, S3 Empty Trash, Google Drive import & upload",
  },
  {
    timeLabel: "01:12",
    seconds: 72,
    title: "AI → XLSX, DOCX & PDF",
    detail: "Web search + generating & previewing multi-format reports",
  },
  {
    timeLabel: "02:57",
    seconds: 177,
    title: "AI Image Synthesis",
    detail: "Prompt-to-image generated & saved directly to Drive",
  },
  {
    timeLabel: "03:32",
    seconds: 212,
    title: "Settings, Usage & Theme",
    detail: "2FA/Sessions, Recharts AI analytics & Light mode switch",
  },
]

/** Embedded video walkthrough player with clickable timestamp chapters for the Searchy demo. */
export function SearchyDemoPlayer({
  autoPlay = false,
  autoPlayOnView = false,
}: {
  autoPlay?: boolean
  autoPlayOnView?: boolean
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const pendingSwitchRef = useRef<{ time: number; resume: boolean } | null>(null)
  const userPausedRef = useRef(false)
  const autoPausedRef = useRef(false)
  const [activeChapterIdx, setActiveChapterIdx] = useState(0)
  const [quality, setQuality] = useState<VideoQuality>("1080p")

  useEffect(() => {
    if (!autoPlayOnView) return
    const video = videoRef.current
    if (!video || typeof IntersectionObserver === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (entry.isIntersecting) {
          if (!userPausedRef.current && video.paused) {
            video.muted = true
            void video.play().catch(() => {})
          }
        } else if (!video.paused) {
          autoPausedRef.current = true
          video.pause()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [autoPlayOnView])

  const handleTimeUpdate = () => {
    const current = videoRef.current?.currentTime ?? 0
    let matchedIdx = 0
    for (let i = 0; i < SEARCHY_DEMO_CHAPTERS.length; i += 1) {
      if (current >= SEARCHY_DEMO_CHAPTERS[i].seconds) {
        matchedIdx = i
      }
    }
    setActiveChapterIdx(matchedIdx)
  }

  const jumpToChapter = (seconds: number, idx: number) => {
    setActiveChapterIdx(idx)
    const video = videoRef.current
    if (!video) return
    video.currentTime = seconds
    void video.play().catch(() => {})
  }

  const switchQuality = (nextQuality: VideoQuality) => {
    if (nextQuality === quality) return
    const video = videoRef.current
    if (video) {
      pendingSwitchRef.current = {
        time: video.currentTime,
        resume: !video.paused,
      }
    }
    setQuality(nextQuality)
  }

  const handleLoadedMetadata = () => {
    const pending = pendingSwitchRef.current
    const video = videoRef.current
    if (!pending || !video) return
    pendingSwitchRef.current = null
    video.currentTime = pending.time
    if (pending.resume) {
      void video.play().catch(() => {})
    }
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[8px] border border-rule bg-black w-full">
        <video
          ref={videoRef}
          src={QUALITY_SOURCES[quality].src}
          poster="/demos/searchy-poster.webp"
          controls
          autoPlay={autoPlay}
          muted={autoPlay || autoPlayOnView}
          playsInline
          preload="metadata"
          onPlay={() => {
            userPausedRef.current = false
          }}
          onPause={() => {
            if (autoPausedRef.current) {
              autoPausedRef.current = false
              return
            }
            if (!videoRef.current?.ended) {
              userPausedRef.current = true
            }
          }}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          className="w-full h-auto block"
        />
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-ink">
            Jump to Feature Chapter
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="inline-flex items-center rounded-[6px] border border-rule bg-paper-2 p-0.5"
              role="group"
              aria-label="Video resolution quality"
            >
              {(Object.keys(QUALITY_SOURCES) as VideoQuality[]).map((key) => {
                const isSelected = quality === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => switchQuality(key)}
                    aria-pressed={isSelected}
                    className={`console-measured rounded-[4px] px-2 py-0.5 text-[10px] transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-paper text-console-accent font-medium"
                        : "text-muted-ink hover:text-ink"
                    }`}
                  >
                    {QUALITY_SOURCES[key].label}
                  </button>
                )
              })}
            </div>

            <span className="console-measured text-[11px] text-muted-ink">
              4m 14s Walkthrough
            </span>
          </div>
        </div>

        <div className="console-panels grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {SEARCHY_DEMO_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeChapterIdx
            return (
              <button
                key={chapter.timeLabel}
                type="button"
                onClick={() => jumpToChapter(chapter.seconds, idx)}
                className={`p-3 text-left transition-colors cursor-pointer flex flex-col gap-1 ${
                  isActive
                    ? "bg-paper text-ink"
                    : "console-panel-cell-interactive"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-medium ${
                      isActive ? "text-console-accent" : "text-ink"
                    }`}
                  >
                    {chapter.title}
                  </span>
                  <span
                    className={`console-chip console-measured text-[10px] shrink-0 ${
                      isActive ? "console-chip-amber" : ""
                    }`}
                  >
                    {chapter.timeLabel}
                  </span>
                </div>
                <p className="text-[11px] text-muted-ink leading-snug">
                  {chapter.detail}
                </p>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/** Button + Console modal dialog for watching the recorded Searchy walkthrough from any view. */
export function SearchyDemoModalTrigger({
  label = "Watch Demo",
  variant = "secondary",
  className = "",
}: {
  label?: string
  variant?: "primary" | "secondary"
  className?: string
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  const buttonBase =
    variant === "primary"
      ? "console-btn-primary"
      : "console-btn-secondary"

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${buttonBase} inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${className}`}
      >
        <Play
          className={`h-3.5 w-3.5 fill-current ${
            variant === "secondary" ? "text-console-accent" : ""
          }`}
        />
        <span>{label}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="searchy-demo-modal-title"
        >
          <div
            className="console-dialog-backdrop transition-opacity"
            onClick={() => setOpen(false)}
          />

          <div className="console-dialog-frame relative z-10 w-full sm:max-w-6xl flex flex-col max-h-[92dvh] overflow-hidden">
            {/* Mobile Pull Handle */}
            <div className="bg-paper-2 pt-2.5 sm:hidden shrink-0">
              <div className="mx-auto h-1.5 w-12 rounded-full bg-muted-ink/25" />
            </div>

            {/* Console Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-rule bg-paper-2 px-4 py-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <Video className="h-4 w-4 text-cool shrink-0" />
                <div className="min-w-0">
                  <h2
                    id="searchy-demo-modal-title"
                    className="text-sm font-medium text-ink leading-none truncate"
                  >
                    Searchy — Full Platform Walkthrough
                  </h2>
                  <p className="console-measured text-[11px] text-muted-ink truncate mt-1">
                    Auth/2FA · S3 Drive · AI XLSX/DOCX/PDF/Image · Credit Analytics
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close walkthrough modal"
                className="rounded-[6px] border border-rule bg-paper p-1.5 text-muted-ink hover:text-ink hover:border-rule-2 transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Video + Chapters Body */}
            <div className="overflow-y-auto hover-scrollbar p-4 sm:p-5">
              <SearchyDemoPlayer autoPlay />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
