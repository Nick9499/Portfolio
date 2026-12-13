"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import {
  Activity,
  Bot,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  FileText,
  GitBranch,
  HardDrive,
  KeyRound,
  Lock,
  Play,
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type ExplorerTab = "infra" | "ai" | "api"

const CONTAINERS = [
  {
    name: "caddy",
    image: "caddy:2-alpine",
    exposure: "Ports 80 / 443 (Public)",
    role: "Automatic HTTPS via Let's Encrypt / ZeroSSL for searchy-api.duckdns.org; reverse proxies to app:5000.",
    icon: Lock,
    publicFacing: true,
  },
  {
    name: "app",
    image: "ghcr.io/nick9499/searchy:latest",
    exposure: "Port 5000 (Docker-only)",
    role: "Node 24 multi-stage build bundled via esbuild. Runs Express 5 API + BullMQ workers with /health checks every 10s.",
    icon: Server,
    publicFacing: false,
  },
  {
    name: "openbao",
    image: "quay.io/openbao/openbao:latest",
    exposure: "Port 8200 (192MB Cap)",
    role: "Raft storage backend. Issues 1h AppRole tokens, KV v2 runtime secrets, and Transit encryption (searchy-app-key).",
    icon: KeyRound,
    publicFacing: false,
  },
  {
    name: "db",
    image: "postgres:17-alpine",
    exposure: "Port 5432 (Unexposed)",
    role: "Primary relational store managed with Drizzle ORM schemas and automated deploy-time migrations.",
    icon: Database,
    publicFacing: false,
  },
  {
    name: "redis",
    image: "redis:7-alpine",
    exposure: "Port 6379 (Unexposed)",
    role: "Powers BullMQ job queues (Google Drive background sync + midnight trash cleanup cron) & caching.",
    icon: Cpu,
    publicFacing: false,
  },
]

const AGENT_TOOLS = [
  {
    name: "search_files",
    desc: "Queries indexed user & workspace documents stored in Postgres + S3 metadata.",
    sampleArg: '{ query: "Q4 financials" }',
    sampleResult: "Found 3 matching files across /Finance and /Board Decks.",
  },
  {
    name: "web_search",
    desc: "Executes live web retrieval through Tavily API for grounded citations.",
    sampleArg: '{ query: "EC2 t3.micro memory specs" }',
    sampleResult: "Synthesized 4 verified sources with inline source links.",
  },
  {
    name: "create_pdf / create_docx",
    desc: "Generates structured PDFs (pdfkit) and Word documents (docx), uploads directly to AWS S3.",
    sampleArg: '{ title: "Architecture Audit", sections: [...] }',
    sampleResult: "Generated & uploaded s3://searchy/users/.../audit.pdf (142 KB).",
  },
  {
    name: "create_xlsx / create_pptx",
    desc: "Builds multi-sheet spreadsheets (exceljs) & slide decks (pptxgenjs) with instant UI preview.",
    sampleArg: '{ title: "Cloud Cost Breakdown", sheets: 2 }',
    sampleResult: "Uploaded presentation deck; rendered preview via pptx-preview.",
  },
]

const API_MODULES = [
  { path: "/api/users", scope: "Auth, Email/TOTP 2FA, Google OAuth, Sessions" },
  { path: "/api/files", scope: "Upload, Presigned S3 URLs, Metadata & Previews" },
  { path: "/api/folders", scope: "Nested Folder Trees & Breadcrumb Hierarchy" },
  { path: "/api/trash", scope: "Soft Deletes, Restore & BullMQ Midnight Purge" },
  { path: "/api/integrations", scope: "Google Drive OAuth & Async Worker Sync" },
  { path: "/api/admin/organizations", scope: "Multi-Tenant Workspaces & Polar.sh Billing" },
  { path: "/api/invites", scope: "Email Team Invitations & Role Assignment" },
  { path: "/api/chat", scope: "NDJSON Streaming AI Agent & Conversation History" },
  { path: "/api/ai", scope: "Quota Enforcement & Daily Activity Heatmap" },
]

export function SearchySpecExplorer() {
  const [activeTab, setActiveTab] = useState<ExplorerTab>("infra")
  const [selectedToolIdx, setSelectedToolIdx] = useState(0)
  const [healthState, setHealthState] = useState<{
    status: "idle" | "checking" | "ok" | "error"
    latencyMs?: number
    message: string
  }>({
    status: "idle",
    message: "Click Ping Live API to check https://searchy-frontend.vercel.app/health",
  })

  const checkLiveHealth = async () => {
    setHealthState({ status: "checking", message: "Resolving Vercel rewrite ➔ Caddy TLS ➔ EC2 Express /health..." })
    const start = performance.now()
    try {
      const res = await fetch("https://searchy-frontend.vercel.app/health", {
        method: "GET",
        cache: "no-store",
      })
      const elapsed = Math.round(performance.now() - start)
      if (res.ok) {
        const data = await res.json().catch(() => ({ status: "ok" }))
        setHealthState({
          status: "ok",
          latencyMs: elapsed,
          message: `200 OK (${elapsed}ms) — Payload: ${JSON.stringify(data)}`,
        })
      } else {
        setHealthState({
          status: "error",
          latencyMs: elapsed,
          message: `HTTP ${res.status} (${elapsed}ms) from edge proxy`,
        })
      }
    } catch {
      const elapsed = Math.round(performance.now() - start)
      setHealthState({
        status: "error",
        latencyMs: elapsed,
        message: `CORS or network blocked from external origin (${elapsed}ms) — live endpoint is proxied same-origin on Vercel.`,
      })
    }
  }

  return (
    <div className="rounded-2xl border border-rule bg-paper transition-colors">
      {/* Minimalistic Sliding Underline Tabs Header */}
      <TooltipProvider delayDuration={150}>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-t-2xl border-b border-rule bg-paper-2 px-2 sm:px-4 pt-1">
          <div className="grid grid-cols-3 w-full sm:w-auto sm:flex sm:items-center sm:gap-6 relative">
            {(
              [
                { id: "infra", label: "1. AWS EC2, Caddy & OpenBao", tabletLabel: "1. AWS & OpenBao", icon: Cloud },
                { id: "ai", label: "2. AI Agent & Doc Synthesis", tabletLabel: "2. AI & Docs", icon: Bot },
                { id: "api", label: "3. API Routes & Live Ping", tabletLabel: "3. API & Ping", icon: Terminal },
              ] as const
            ).map((tab, idx) => {
              const isActive = activeTab === tab.id
              const Icon = tab.icon
              const align = idx === 0 ? "start" : idx === 2 ? "end" : "center"
              return (
                <Tooltip key={tab.id} className="w-full sm:w-auto">
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-label={tab.label}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex w-full sm:w-auto items-center justify-center sm:justify-start gap-2 py-3 px-2 sm:px-0.5 text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? "text-ink font-medium"
                          : "text-muted-ink hover:text-ink font-normal"
                      }`}
                    >
                      <Icon className={`w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 ${isActive ? "text-console-accent" : "text-muted-ink"}`} />
                      <span className="hidden sm:inline xl:hidden">{tab.tabletLabel}</span>
                      <span className="hidden xl:inline">{tab.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="searchySpecActiveTab"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-console-accent"
                          transition={{ type: "spring", stiffness: 450, damping: 35 }}
                        />
                      )}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent
                    side="bottom"
                    align={align}
                    className="font-mono text-[11px] max-w-[calc(100vw-3rem)] truncate sm:hidden"
                  >
                    {tab.label}
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </div>

          <span className="hidden xl:flex text-[11px] font-mono text-muted-ink items-center gap-1.5 whitespace-nowrap shrink-0 py-2">
            <Activity className="w-3.5 h-3.5 text-cool shrink-0" />
            <span>Production Blueprint</span>
          </span>
        </div>
      </TooltipProvider>

      {/* Tab Body */}
      <div className="p-3.5 sm:p-6">
        {/* TAB 1: AWS EC2 + CADDY + OPENBAO + CI/CD */}
        {activeTab === "infra" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-display text-sm font-medium text-ink">
                  AWS EC2 t3.micro Docker Stack (.deploy/docker-compose.prod.yml)
                </h4>
                <p className="text-xs text-ink-2 mt-0.5">
                  Hardened single-host deployment where only Caddy exposes ports 80/443; Postgres, Redis, and OpenBao remain isolated on the internal bridge network.
                </p>
              </div>
              <span className="console-chip-cool w-fit whitespace-nowrap shrink-0">
                5 Services • Grafana Loki Logs
              </span>
            </div>

            <div className="console-panels grid-cols-1 md:grid-cols-2 lg:grid-cols-3 rounded-xl overflow-hidden">
              {CONTAINERS.map((svc) => {
                const Icon = svc.icon
                return (
                  <div
                    key={svc.name}
                    className="console-panel-cell min-w-0 p-4 flex flex-col justify-between space-y-2.5"
                  >
                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex items-center gap-2 font-mono text-xs font-medium text-ink">
                          <Icon className="h-4 w-4 text-cool shrink-0" />
                          <span>{svc.name}</span>
                        </div>
                        <span
                          className={`max-w-full truncate text-[11px] ${
                            svc.publicFacing ? "console-chip-amber" : "console-chip"
                          }`}
                        >
                          {svc.exposure}
                        </span>
                      </div>

                      <div className="text-[11px] font-mono text-muted-ink truncate">
                        {svc.image}
                      </div>

                      <p className="text-xs text-ink-2 leading-relaxed">
                        {svc.role}
                      </p>
                    </div>
                  </div>
                )
              })}

              {/* AWS S3 External Storage Card */}
              <div className="console-panel-cell min-w-0 bg-cool-soft p-4 flex flex-col justify-between space-y-2.5">
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-2 font-mono text-xs font-medium text-ink">
                      <HardDrive className="h-4 w-4 text-cool shrink-0" />
                      <span>aws-s3</span>
                    </div>
                    <span className="console-chip-cool max-w-full truncate text-[11px]">
                      Managed Storage
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-muted-ink">
                    @aws-sdk/client-s3 + s3-request-presigner
                  </div>
                  <p className="text-xs text-ink-2 leading-relaxed">
                    Zero local disk file bloat on the EC2 instance—direct presigned client uploads, Drive import staging, and generated document storage.
                  </p>
                </div>
              </div>
            </div>

            {/* CI/CD & Rollout Pipeline */}
            <div className="console-well rounded-xl p-3.5 sm:p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2">
                <span className="flex items-center gap-2 text-xs font-mono font-medium text-ink">
                  <GitBranch className="h-3.5 w-3.5 text-cool" />
                  <span>GitHub Actions CI/CD &amp; EC2 Rollout (deploy.sh)</span>
                </span>
                <span className="text-[10px] font-mono text-muted-ink">Zero manual build on EC2</span>
              </div>
              <div className="console-panels grid-cols-1 sm:grid-cols-3 rounded-lg overflow-hidden text-xs font-mono">
                <div className="console-panel-cell p-3 space-y-1">
                  <div className="text-[10px] text-cool font-medium">1. CI QUALITY GATES</div>
                  <p className="text-[11px] text-ink-2 font-sans">
                    Biome lint, <code className="font-mono">tsc --noEmit</code>, <code className="font-mono">esbuild</code> bundle, and Vitest tests against ephemeral Postgres 17 &amp; Redis 7 CI containers.
                  </p>
                </div>
                <div className="console-panel-cell p-3 space-y-1">
                  <div className="text-[10px] text-cool font-medium">2. GHCR MULTI-STAGE IMAGE</div>
                  <p className="text-[11px] text-ink-2 font-sans">
                    Builds lean <code className="font-mono">node:24-slim</code> production image and pushes <code className="font-mono">:latest</code> + commit SHA to GitHub Container Registry.
                  </p>
                </div>
                <div className="console-panel-cell p-3 space-y-1">
                  <div className="text-[10px] text-cool font-medium">3. EC2 ATOMIC DEPLOY</div>
                  <p className="text-[11px] text-ink-2 font-sans">
                    Pulls pre-built image, waits for <code className="font-mono">pg_isready</code>, executes Drizzle migrations (<code className="font-mono">dist/db/migrate.js</code>), and prunes old images.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AI AGENT TOOL CALLING & DOCUMENT SYNTHESIS */}
        {activeTab === "ai" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-display text-sm font-medium text-ink">
                  Vercel AI SDK Multi-Model Tool Calling (Gemini + Groq + Tavily)
                </h4>
                <p className="text-xs text-ink-2 mt-0.5">
                  Auto-routes queries between fast and reasoning models, streaming tool calls over NDJSON directly to React 19 UI components.
                </p>
              </div>
              <span className="console-chip-cool w-fit whitespace-nowrap shrink-0">
                Native S3 File Synthesis
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Left: Interactive Tool Selector */}
              <div className="lg:col-span-5 space-y-2">
                <div className="text-[11px] font-mono text-muted-ink font-medium px-1">
                  Select Agent Tool
                </div>
                {AGENT_TOOLS.map((t, idx) => {
                  const selected = selectedToolIdx === idx
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setSelectedToolIdx(idx)}
                      className={`w-full text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                        selected
                          ? "border-rule-2 bg-accent-soft"
                          : "border-rule bg-paper-2 hover:bg-paper-3 hover:border-rule-2"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium text-ink">
                          {t.name}()
                        </span>
                        {selected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-console-accent" />
                        )}
                      </div>
                      <p className="text-[11px] text-ink-2 mt-1 leading-relaxed">
                        {t.desc}
                      </p>
                    </button>
                  )
                })}
              </div>

              {/* Right: Live Simulated Tool Payload Trace */}
              <div className="lg:col-span-7 console-well rounded-xl p-4 font-mono text-xs flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-rule pb-2 text-[11px] text-muted-ink">
                    <span className="flex items-center gap-1.5 font-medium text-ink">
                      <FileText className="h-3.5 w-3.5 text-cool" />
                      <span>NDJSON Stream Event Inspector</span>
                    </span>
                    <span>Zod Validated</span>
                  </div>

                  <div className="space-y-2.5 text-[11px]">
                    <div className="rounded-lg border border-rule bg-paper p-3 space-y-1">
                      <div className="text-muted-ink text-[10px]">STEP 1 • TOOL_CALL DISPATCH</div>
                      <div className="text-ink font-medium">
                        {`{ type: "tool-call", toolName: "${AGENT_TOOLS[selectedToolIdx].name}", args: ${AGENT_TOOLS[selectedToolIdx].sampleArg} }`}
                      </div>
                    </div>

                    <div className="rounded-lg border border-rule bg-paper p-3 space-y-1">
                      <div className="text-muted-ink text-[10px]">STEP 2 • SERVER EXECUTION &amp; QUOTA LOGGING</div>
                      <div className="text-ink-2">
                        Verified against <code className="text-cool">aiUsage.service</code> &amp; user scope (<code className="text-muted-ink">userId</code>) before execution.
                      </div>
                    </div>

                    <div className="rounded-lg border border-rule-2 bg-cool-soft p-3 space-y-1">
                      <div className="text-cool text-[10px] font-medium">
                        STEP 3 • TOOL_RESULT STREAMED TO FRONTEND
                      </div>
                      <div className="text-ink">
                        {AGENT_TOOLS[selectedToolIdx].sampleResult}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-rule flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted-ink">
                  <span>In-browser previews: docx-preview, pptx-preview, xlsx</span>
                  <span className="text-cool font-medium">Heartbeat Keepalive</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: API SURFACE & LIVE HEALTH CHECK */}
        {activeTab === "api" && (
          <div className="space-y-5">
            {/* Live Health Ping Bar */}
            <div className="console-well rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-cool shrink-0" />
                  <span className="text-xs font-medium text-ink">
                    Live Edge-to-EC2 Health Probe
                  </span>
                </div>
                <p className="text-[11px] font-mono text-ink-2 break-all">
                  {healthState.message}
                </p>
              </div>

              <button
                type="button"
                onClick={checkLiveHealth}
                disabled={healthState.status === "checking"}
                className="console-btn-secondary h-8 px-3.5 font-mono text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                {healthState.status === "checking" ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-console-accent" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-console-accent fill-current" />
                )}
                <span>Ping /health</span>
              </button>
            </div>

            {/* Express 5 Route Surface Grid */}
            <div>
              <div className="text-[11px] font-mono text-muted-ink font-medium mb-2.5 px-1">
                Production Express 5 Route Modules (src/app.ts)
              </div>
              <div className="console-panels grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 rounded-xl overflow-hidden">
                {API_MODULES.map((mod) => (
                  <div
                    key={mod.path}
                    className="console-panel-cell p-3.5 space-y-1"
                  >
                    <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-ink">
                      <CheckCircle2 className="h-3.5 w-3.5 text-cool shrink-0" />
                      <span>{mod.path}</span>
                    </div>
                    <p className="text-[11px] text-ink-2 leading-snug">
                      {mod.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
