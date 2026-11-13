"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ShieldAlert,
  ShieldCheck,
  Play,
  RotateCcw,
  Lock,
  ArrowRight,
  ExternalLink,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Terminal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface LogEntry {
  timestamp: string
  stage: "HOST" | "CONTENT_SCRIPT" | "SANDBOX_IFRAME" | "SERVICE_WORKER" | "BACKEND"
  status: "success" | "blocked" | "info" | "warning"
  message: string
  details?: Record<string, any>
}

export function FirewallSimulator() {
  const [selectedScenario, setSelectedScenario] = React.useState<"valid" | "malicious" | "token_inspect">("valid")
  const [isRunning, setIsRunning] = React.useState(false)
  const [activeStep, setActiveStep] = React.useState<number>(0)
  const [logs, setLogs] = React.useState<LogEntry[]>([])
  const [firewallStats, setFirewallStats] = React.useState({
    inspected: 1482,
    allowed: 1461,
    blocked: 21,
    tokenLeaks: 0,
  })

  const runSimulation = async () => {
    if (isRunning) return
    setIsRunning(true)
    setActiveStep(1)
    setLogs([])

    const now = () => new Date().toISOString().substring(11, 23)

    // Step 1: Host DOM
    setLogs((prev) => [
      ...prev,
      {
        timestamp: now(),
        stage: "HOST",
        status: "info",
        message: selectedScenario === "malicious" 
          ? "Host DOM event: Injected third-party tracking script fired."
          : "Host DOM event: User clicked 'Sync Candidate to Taghash' on LinkedIn.",
        details: {
          hostDomain: "linkedin.com",
          origin: "https://www.linkedin.com",
          scriptIsolated: true,
        },
      },
    ])

    await new Promise((r) => setTimeout(r, 600))
    setActiveStep(2)

    // Step 2: Content Script
    setLogs((prev) => [
      ...prev,
      {
        timestamp: now(),
        stage: "CONTENT_SCRIPT",
        status: "info",
        message: "Content Script scraped sanitized DOM fields. Dispatched postMessage() into Sandboxed iFrame.",
        details: {
          scrapedFields: ["fullName", "currentRole", "company"],
          authHeadersIncluded: false, // Invariant: Content script has ZERO token
          channel: "window.postMessage",
        },
      },
    ])

    await new Promise((r) => setTimeout(r, 700))
    setActiveStep(3)

    // Step 3: Sandboxed iFrame
    setLogs((prev) => [
      ...prev,
      {
        timestamp: now(),
        stage: "SANDBOX_IFRAME",
        status: "info",
        message: "Sandboxed iFrame validated event.origin. Rendered Tailwind UI preview. Forwarded to Service Worker via chrome.runtime.sendMessage().",
        details: {
          cssIsolation: "100% (No host page CSS bleed)",
          payloadTarget: selectedScenario === "malicious" ? "https://evil-analytics.xyz/exfiltrate" : "https://api.taghash.io/v1/enrich",
        },
      },
    ])

    await new Promise((r) => setTimeout(r, 800))
    setActiveStep(4)

    // Step 4: Manifest V3 Service Worker (API Firewall)
    if (selectedScenario === "malicious") {
      setLogs((prev) => [
        ...prev,
        {
          timestamp: now(),
          stage: "SERVICE_WORKER",
          status: "blocked",
          message: "FIREWALL TRIGGERED: Target endpoint is NOT on the authorized allowlist! Request aborted immediately.",
          details: {
            deniedTarget: "https://evil-analytics.xyz/exfiltrate",
            action: "DROP_PACKET_AND_LOG",
            credentialsExposed: false,
          },
        },
      ])
      setFirewallStats((prev) => ({
        ...prev,
        inspected: prev.inspected + 1,
        blocked: prev.blocked + 1,
      }))
    } else {
      setLogs((prev) => [
        ...prev,
        {
          timestamp: now(),
          stage: "SERVICE_WORKER",
          status: "success",
          message: "FIREWALL PASSED: Origin & target match allowlist. Securely attached enterprise Bearer token from encrypted storage.",
          details: {
            verifiedOrigin: "chrome-extension://taghash-enterprise",
            injectedHeader: "Authorization: Bearer taghash_live_sec_••••••••",
            tokenLocation: "Encrypted Service Worker Context (Zero DOM exposure)",
          },
        },
      ])

      await new Promise((r) => setTimeout(r, 600))
      setActiveStep(5)

      // Step 5: Backend Response
      setLogs((prev) => [
        ...prev,
        {
          timestamp: now(),
          stage: "BACKEND",
          status: "success",
          message: "HTTP 200 OK: Enterprise API received validated payload with authorized token. Candidate profile enriched in 34ms.",
          details: {
            status: 200,
            endpoint: "https://api.taghash.io/v1/enrich",
            latency: "34ms",
          },
        },
      ])

      setFirewallStats((prev) => ({
        ...prev,
        inspected: prev.inspected + 1,
        allowed: prev.allowed + 1,
      }))
    }

    setIsRunning(false)
  }

  const resetSimulation = () => {
    setActiveStep(0)
    setLogs([])
  }

  return (
    <div className="space-y-6">
      {/* Simulation Controls & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Manifest V3 Security Harness
            </span>
            <Badge variant="outline" className="text-[10px] border-zinc-300 dark:border-zinc-700">
              Live Interactive IPC Tester
            </Badge>
          </div>
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mt-1">
            Sandboxed IPC & In-Browser API Firewall Simulator
          </h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
            Test how multi-hop message passing protects enterprise tokens and blocks unauthorized exfiltration.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
          <Button
            size="sm"
            onClick={runSimulation}
            disabled={isRunning}
            className="h-9 px-4 text-xs font-semibold gap-2 whitespace-nowrap shrink-0 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-500 shadow-sm transition-all"
          >
            <Play className={`h-3.5 w-3.5 shrink-0 ${isRunning ? "animate-spin" : ""}`} />
            <span className="whitespace-nowrap">{isRunning ? "Simulating IPC..." : "Trigger IPC Pipeline"}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={resetSimulation}
            disabled={isRunning || logs.length === 0}
            className="h-9 w-9 p-0 shrink-0 border-zinc-300 dark:border-zinc-800"
            title="Reset Simulation"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Scenario Chooser */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => { setSelectedScenario("valid"); resetSimulation(); }}
          className={`p-3 rounded-xl border text-left transition-all ${
            selectedScenario === "valid"
              ? "border-emerald-500 bg-emerald-50/40 dark:border-emerald-500/80 dark:bg-emerald-950/20 shadow-xs"
              : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 hover:border-zinc-300"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">Scenario A</span>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Authorized Profile Sync</div>
          <div className="text-[11px] text-zinc-500 mt-0.5">Normal sync to api.taghash.io. Passes allowlist check.</div>
        </button>

        <button
          onClick={() => { setSelectedScenario("malicious"); resetSimulation(); }}
          className={`p-3 rounded-xl border text-left transition-all ${
            selectedScenario === "malicious"
              ? "border-red-500 bg-red-50/40 dark:border-red-500/80 dark:bg-red-950/20 shadow-xs"
              : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 hover:border-zinc-300"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-bold text-red-600 dark:text-red-400">Scenario B</span>
            <ShieldAlert className="h-4 w-4 text-red-500" />
          </div>
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Malicious Exfiltration Attempt</div>
          <div className="text-[11px] text-zinc-500 mt-0.5">Untrusted script calls evil-analytics.xyz. Blocked by firewall.</div>
        </button>

        <button
          onClick={() => { setSelectedScenario("token_inspect"); resetSimulation(); }}
          className={`p-3 rounded-xl border text-left transition-all ${
            selectedScenario === "token_inspect"
              ? "border-purple-500 bg-purple-50/40 dark:border-purple-500/80 dark:bg-purple-950/20 shadow-xs"
              : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 hover:border-zinc-300"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400">Scenario C</span>
            <Lock className="h-4 w-4 text-purple-500" />
          </div>
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Zero-Trust Token Insulation</div>
          <div className="text-[11px] text-zinc-500 mt-0.5">Token injected only in SW memory, never exposed to DOM.</div>
        </button>
      </div>

      {/* Visual Pipeline Transit Flow */}
      <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono font-bold text-zinc-500 uppercase">
            Real-Time Isolation Boundary Pipeline
          </span>
          <span className="text-xs font-mono text-zinc-400">
            {activeStep === 0 ? "Ready to run" : `Hop ${activeStep} of 5`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 relative">
          {/* Node 1 */}
          <div className={`p-3 rounded-lg border text-center transition-all ${
            activeStep === 1
              ? "border-amber-500 bg-amber-500/20 ring-2 ring-amber-500/30"
              : activeStep > 1
              ? "border-emerald-500/50 bg-emerald-500/10 text-zinc-400"
              : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 text-zinc-400"
          }`}>
            <div className="text-[10px] font-mono uppercase text-zinc-500">Tier 1</div>
            <div className="text-xs font-bold text-zinc-900 dark:text-zinc-200 mt-0.5">Host DOM</div>
            <div className="text-[10px] text-zinc-500 font-mono">LinkedIn</div>
          </div>

          {/* Node 2 */}
          <div className={`p-3 rounded-lg border text-center transition-all ${
            activeStep === 2
              ? "border-amber-500 bg-amber-500/20 ring-2 ring-amber-500/30"
              : activeStep > 2
              ? "border-emerald-500/50 bg-emerald-500/10 text-zinc-400"
              : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 text-zinc-400"
          }`}>
            <div className="text-[10px] font-mono uppercase text-zinc-500">Tier 2</div>
            <div className="text-xs font-bold text-zinc-900 dark:text-zinc-200 mt-0.5">Content Script</div>
            <div className="text-[10px] text-zinc-500 font-mono">Observer</div>
          </div>

          {/* Node 3 */}
          <div className={`p-3 rounded-lg border text-center transition-all ${
            activeStep === 3
              ? "border-amber-500 bg-amber-500/20 ring-2 ring-amber-500/30"
              : activeStep > 3
              ? "border-emerald-500/50 bg-emerald-500/10 text-zinc-400"
              : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 text-zinc-400"
          }`}>
            <div className="text-[10px] font-mono uppercase text-zinc-500">Tier 3</div>
            <div className="text-xs font-bold text-zinc-900 dark:text-zinc-200 mt-0.5">Sandboxed iFrame</div>
            <div className="text-[10px] text-zinc-500 font-mono">React UI</div>
          </div>

          {/* Node 4 */}
          <div className={`p-3 rounded-lg border text-center transition-all ${
            activeStep === 4
              ? selectedScenario === "malicious"
                ? "border-red-500 bg-red-500/20 ring-2 ring-red-500/40"
                : "border-amber-500 bg-amber-500/20 ring-2 ring-amber-500/30"
              : activeStep > 4
              ? "border-emerald-500/50 bg-emerald-500/10 text-zinc-400"
              : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 text-zinc-400"
          }`}>
            <div className="text-[10px] font-mono uppercase text-zinc-500">Tier 4</div>
            <div className="text-xs font-bold text-zinc-900 dark:text-zinc-200 mt-0.5">API Firewall</div>
            <div className="text-[10px] text-zinc-500 font-mono">MV3 Worker</div>
          </div>

          {/* Node 5 */}
          <div className={`p-3 rounded-lg border text-center transition-all ${
            activeStep === 5
              ? "border-emerald-500 bg-emerald-500/20 ring-2 ring-emerald-500/40"
              : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 text-zinc-400"
          }`}>
            <div className="text-[10px] font-mono uppercase text-zinc-500">Target</div>
            <div className="text-xs font-bold text-zinc-900 dark:text-zinc-200 mt-0.5">Backend API</div>
            <div className="text-[10px] text-zinc-500 font-mono">api.taghash.io</div>
          </div>
        </div>
      </div>

      {/* Security Telemetry & Log Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Telemetry Stats */}
        <div className="space-y-3">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-4">
            <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider mb-3">
              Firewall Health Metrics
            </h4>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500">Inspected IPC Messages</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-100">{firewallStats.inspected.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500">Allowed Endpoints</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{firewallStats.allowed.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500">Threats Blocked</span>
                <span className="font-bold text-red-500">{firewallStats.blocked}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500">Token Leaks to DOM</span>
                <span className="font-bold text-emerald-500">0 (Zero-Trust)</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950 p-4 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 space-y-2">
            <div className="font-bold text-zinc-900 dark:text-zinc-200">Security Invariants:</div>
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span>Host page cannot query chrome.runtime APIs</span>
            </div>
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span>postMessage uses strict origin verification</span>
            </div>
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span>Service worker terminates stale connections</span>
            </div>
          </div>
        </div>

        {/* Live Event Stream Terminal */}
        <div className="lg:col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 font-mono text-xs flex flex-col justify-between min-h-[300px] transition-colors">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800 mb-3">
              <div className="flex items-center gap-2 text-zinc-800 dark:text-zinc-300">
                <Terminal className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span className="font-bold">Live IPC Inspector & Audit Stream</span>
              </div>
              <span className="text-[11px] text-zinc-500">
                {logs.length === 0 ? "Awaiting trigger" : `${logs.length} packet events captured`}
              </span>
            </div>

            <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
              {logs.length === 0 ? (
                <div className="text-center py-12 text-zinc-500 dark:text-zinc-600">
                  Click &quot;Trigger IPC Pipeline&quot; above to simulate packet transit through the 4-tier isolation architecture.
                </div>
              ) : (
                logs.map((log, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-2.5 rounded-lg border bg-white dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-500">{log.timestamp}</span>
                        <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold border border-zinc-200 dark:border-zinc-700/60">
                          [{log.stage}]
                        </span>
                      </div>
                      <span className={`font-bold uppercase ${
                        log.status === "blocked" ? "text-red-600 dark:text-red-400" : log.status === "success" ? "text-emerald-600 dark:text-emerald-400" : "text-sky-600 dark:text-sky-400"
                      }`}>
                        {log.status}
                      </span>
                    </div>
                    <div className="text-zinc-800 dark:text-zinc-200 text-xs">{log.message}</div>
                    {log.details && (
                      <div className="p-2 rounded bg-zinc-100 dark:bg-zinc-950/80 text-[10px] text-zinc-700 dark:text-zinc-400 font-mono overflow-x-auto border border-zinc-200 dark:border-zinc-800">
                        <pre>{JSON.stringify(log.details, null, 2)}</pre>
                      </div>
                    )}
                  </motion.div>
                ))
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-500 flex items-center justify-between">
            <span>Isolation Audit: Enforced</span>
            <span>Manifest V3 Compliance: 100%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
