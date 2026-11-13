"use client"

import * as React from "react"
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
} from "@/components/ui/command"
import {
  FileText,
  Mail,
  SunMoon,
  FolderGit2,
  BriefcaseBusiness,
  Layers,
  ExternalLink,
  Check,
  Code2,
  ShieldCheck,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useTheme } from "@/components/theme/ThemeProvider"

interface CommandMenuProps {
  open: boolean
  setOpen: (open: boolean) => void
}

export function CommandMenu({ open, setOpen }: CommandMenuProps) {
  const router = useRouter()
  const { resolvedTheme, toggleTheme: cycleTheme } = useTheme()
  const [copiedEmail, setCopiedEmail] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen(!open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [open, setOpen])

  const runCommand = React.useCallback(
    (command: () => void) => {
      setOpen(false)
      command()
    },
    [setOpen]
  )

  const copyEmail = () => {
    navigator.clipboard.writeText("sarkarsubhajit9499@gmail.com")
    setCopiedEmail(true)
    setTimeout(() => {
      setCopiedEmail(false)
      setOpen(false)
    }, 1200)
  }

  const scrollTo = (id: string) => {
    setOpen(false)
    if (window.location.pathname !== "/") {
      router.push(`/#${id}`)
      return
    }
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const toggleTheme = () => {
    setOpen(false)
    cycleTheme()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-3 sm:pt-28 sm:px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => setOpen(false)}
      />

      <div className="relative z-50 w-full max-w-xl rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 shadow-black/20 dark:shadow-black/60 overflow-hidden ring-1 ring-zinc-200 dark:ring-zinc-800">
        <Command>
          <CommandInput placeholder="Type a command or search..." autoFocus />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandGroup heading="Navigation">
              <CommandItem onSelect={() => scrollTo("case-studies")}>
                <FolderGit2 className="mr-2 h-4 w-4 text-zinc-400" />
                <span>Jump to Case Studies</span>
                <CommandShortcut>#work</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => scrollTo("experience")}>
                <BriefcaseBusiness className="mr-2 h-4 w-4 text-zinc-400" />
                <span>Jump to Experience</span>
                <CommandShortcut>#career</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => scrollTo("skills")}>
                <Layers className="mr-2 h-4 w-4 text-zinc-400" />
                <span>Jump to Skills & Architecture</span>
                <CommandShortcut>#stack</CommandShortcut>
              </CommandItem>
            </CommandGroup>

            <CommandGroup heading="Case Studies">
              <CommandItem
                onSelect={() => {
                  setOpen(false)
                  router.push("/work/multi-app-design-system-migration")
                }}
              >
                <Code2 className="mr-2 h-4 w-4 text-amber-400" />
                <span>CS-01: Design System & Tailwind Migration</span>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  setOpen(false)
                  router.push("/work/genai-document-visualization-workspace")
                }}
              >
                <Code2 className="mr-2 h-4 w-4 text-cyan-400" />
                <span>CS-02: GenAI Document Streaming & Viz Engine</span>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  setOpen(false)
                  router.push("/work/enterprise-hierarchical-state-engine")
                }}
              >
                <Code2 className="mr-2 h-4 w-4 text-purple-400" />
                <span>CS-03: Normalized Hierarchical State Engine</span>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  setOpen(false)
                  router.push("/work/chrome-extension-architecture")
                }}
              >
                <ShieldCheck className="mr-2 h-4 w-4 text-emerald-400" />
                <span>CS-04: Chrome Extension MV3 & API Firewall</span>
              </CommandItem>
            </CommandGroup>

            <CommandGroup heading="Actions & Contact">
              <CommandItem
                onSelect={() =>
                  runCommand(() => {
                    window.open("/Subhajit_Sarkar_Resume.pdf", "_blank")
                  })
                }
              >
                <FileText className="mr-2 h-4 w-4 text-zinc-400" />
                <span>Download Resume (PDF)</span>
                <ExternalLink className="ml-auto h-3 w-3 text-zinc-500" />
              </CommandItem>
              <CommandItem onSelect={copyEmail}>
                {copiedEmail ? (
                  <Check className="mr-2 h-4 w-4 text-emerald-400" />
                ) : (
                  <Mail className="mr-2 h-4 w-4 text-zinc-400" />
                )}
                <span>
                  {copiedEmail ? "Email copied to clipboard!" : "Copy Email Address (sarkarsubhajit9499@gmail.com)"}
                </span>
              </CommandItem>
              <CommandItem onSelect={toggleTheme}>
                <SunMoon className="mr-2 h-4 w-4 text-zinc-400" />
                <span>
                  {resolvedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                </span>
                <CommandShortcut>Theme</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    </div>
  )
}
