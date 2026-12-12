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
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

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
    exposure: "Port 8200 (Docker-only • 192MB Cap)",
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
    <div className="rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 overflow-hidden shadow-md dark:shadow-2xl transition-colors">
      {/* Minimalistic Sliding Underline Tabs Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 px-4 pt-1">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar relative">
          {(
            [
              { id: "infra", label: "1. AWS EC2, Caddy & OpenBao", icon: Cloud },
              { id: "ai", label: "2. AI Agent & Doc Synthesis", icon: Bot },
              { id: "api", label: "3. API Routes & Live Ping", icon: Terminal },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.id
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 py-3 px-0.5 text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "text-zinc-950 dark:text-zinc-100 font-bold"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 font-medium"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-400"}`} />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="searchySpecActiveTab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-600 dark:bg-emerald-400"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
              </button>
            )
          })}
        </div>

        <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1.5 whitespace-nowrap shrink-0 py-2">
          <Activity className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span>Production Blueprint</span>
        </span>
      </div>

      {/* Tab Body */}
      <div className="p-5 sm:p-6">
        {/* TAB 1: AWS EC2 + CADDY + OPENBAO + CI/CD */}
        {activeTab === "infra" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  AWS EC2 t3.micro Docker Stack (.deploy/docker-compose.prod.yml)
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Hardened single-host deployment where only Caddy exposes ports 80/443; Postgres, Redis, and OpenBao remain isolated on the internal bridge network.
                </p>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-500/30 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 font-mono text-[10px] w-fit whitespace-nowrap shrink-0"
              >
                5 Services • Grafana Loki Logs
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {CONTAINERS.map((svc) => {
                const Icon = svc.icon
                return (
                  <div
                    key={svc.name}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-4 flex flex-col justify-between space-y-2.5"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">
                          <Icon className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>{svc.name}</span>
                        </div>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border whitespace-nowrap ${
                            svc.publicFacing
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                              : "border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400"
                          }`}
                        >
                          {svc.exposure}
                        </span>
                      </div>

                      <div className="text-[11px] font-mono text-zinc-500 truncate">
                        {svc.image}
                      </div>

                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {svc.role}
                      </p>
                    </div>
                  </div>
                )
              })}

              {/* AWS S3 External Storage Card */}
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-500/10 p-4 flex flex-col justify-between space-y-2.5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      <HardDrive className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>aws-s3</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-500/30 bg-white/80 dark:bg-zinc-950 text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
                      Managed Storage
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-zinc-500">
                    @aws-sdk/client-s3 + s3-request-presigner
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Zero local disk file bloat on the EC2 instance—direct presigned client uploads, Drive import staging, and generated document storage.
                  </p>
                </div>
              </div>
            </div>

            {/* CI/CD & Rollout Pipeline */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
                <span className="flex items-center gap-2 text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100">
                  <GitBranch className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>GitHub Actions CI/CD &amp; EC2 Rollout (deploy.sh)</span>
                </span>
                <span className="text-[10px] font-mono text-zinc-500">Zero manual build on EC2</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-1">
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">1. CI QUALITY GATES</div>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-sans">
                    Biome lint, <code className="font-mono">tsc --noEmit</code>, <code className="font-mono">esbuild</code> bundle, and Vitest tests against ephemeral Postgres 17 &amp; Redis 7 CI containers.
                  </p>
                </div>
                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-1">
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">2. GHCR MULTI-STAGE IMAGE</div>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-sans">
                    Builds lean <code className="font-mono">node:24-slim</code> production image and pushes <code className="font-mono">:latest</code> + commit SHA to GitHub Container Registry.
                  </p>
                </div>
                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-1">
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">3. EC2 ATOMIC DEPLOY</div>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-sans">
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
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Vercel AI SDK Multi-Model Tool Calling (Gemini + Groq + Tavily)
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Auto-routes queries between fast and reasoning models, streaming tool calls over NDJSON directly to React 19 UI components.
                </p>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-500/30 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 font-mono text-[10px] w-fit whitespace-nowrap shrink-0"
              >
                Native S3 File Synthesis
              </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Left: Interactive Tool Selector */}
              <div className="lg:col-span-5 space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-semibold px-1">
                  Select Agent Tool
                </div>
                {AGENT_TOOLS.map((t, idx) => {
                  const selected = selectedToolIdx === idx
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setSelectedToolIdx(idx)}
                      className={`w-full text-left rounded-xl border p-3 transition-all cursor-pointer ${
                        selected
                          ? "border-emerald-600 dark:border-emerald-400 bg-emerald-500/5 dark:bg-emerald-500/10"
                          : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 hover:border-zinc-300 dark:hover:border-zinc-700"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">
                          {t.name}()
                        </span>
                        {selected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        )}
                      </div>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                        {t.desc}
                      </p>
                    </button>
                  )
                })}
              </div>

              {/* Right: Live Simulated Tool Payload Trace */}
              <div className="lg:col-span-7 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 font-mono text-xs flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2 text-[11px] text-zinc-500">
                    <span className="flex items-center gap-1.5 font-semibold text-zinc-800 dark:text-zinc-200">
                      <FileText className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>NDJSON Stream Event Inspector</span>
                    </span>
                    <span>Zod Validated</span>
                  </div>

                  <div className="space-y-2.5 text-[11px]">
                    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 space-y-1">
                      <div className="text-zinc-400 text-[10px]">STEP 1 • TOOL_CALL DISPATCH</div>
                      <div className="text-zinc-900 dark:text-zinc-100 font-bold">
                        {`{ type: "tool-call", toolName: "${AGENT_TOOLS[selectedToolIdx].name}", args: ${AGENT_TOOLS[selectedToolIdx].sampleArg} }`}
                      </div>
                    </div>

                    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 space-y-1">
                      <div className="text-zinc-400 text-[10px]">STEP 2 • SERVER EXECUTION &amp; QUOTA LOGGING</div>
                      <div className="text-zinc-700 dark:text-zinc-300">
                        Verified against <code className="text-emerald-600 dark:text-emerald-400">aiUsage.service</code> &amp; user scope (<code className="text-zinc-500">userId</code>) before execution.
                      </div>
                    </div>

                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-500/10 p-3 space-y-1">
                      <div className="text-emerald-700 dark:text-emerald-400 text-[10px] font-bold">
                        STEP 3 • TOOL_RESULT STREAMED TO FRONTEND
                      </div>
                      <div className="text-zinc-900 dark:text-zinc-100">
                        {AGENT_TOOLS[selectedToolIdx].sampleResult}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[10px] text-zinc-500">
                  <span>In-browser previews: docx-preview, pptx-preview, xlsx</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Heartbeat Keepalive</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: API SURFACE & LIVE HEALTH CHECK */}
        {activeTab === "api" && (
          <div className="space-y-5">
            {/* Live Health Ping Bar */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                    Live Edge-to-EC2 Health Probe
                  </span>
                </div>
                <p className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 break-all">
                  {healthState.message}
                </p>
              </div>

              <Button
                size="sm"
                variant="outline"
                onClick={checkLiveHealth}
                disabled={healthState.status === "checking"}
                className="border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 font-mono text-xs h-8 px-3.5 gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {healthState.status === "checking" ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 fill-current" />
                )}
                <span>Ping /health</span>
              </Button>
            </div>

            {/* Express 5 Route Surface Grid */}
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-semibold mb-2.5 px-1">
                Production Express 5 Route Modules (src/app.ts)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {API_MODULES.map((mod) => (
                  <div
                    key={mod.path}
                    className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3 space-y-1"
                  >
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{mod.path}</span>
                    </div>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-snug">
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
