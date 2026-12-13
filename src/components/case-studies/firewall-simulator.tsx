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
      <div className="console-well flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-medium text-cool">
              Manifest V3 Security Harness
            </span>
            <span className="console-chip">
              IPC Tester
            </span>
          </div>
          <h3 className="font-display text-base font-medium tracking-[-0.015em] text-ink mt-1">
            Sandboxed IPC &amp; In-Browser API Firewall Simulator
          </h3>
          <p className="text-xs text-ink-2 mt-0.5">
            Test how multi-hop message passing protects enterprise tokens and blocks unauthorized exfiltration.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={runSimulation}
            disabled={isRunning}
            className="console-btn-primary h-9 px-4 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Play className={`h-3.5 w-3.5 shrink-0 ${isRunning ? "animate-spin" : ""}`} />
            <span className="whitespace-nowrap">{isRunning ? "Simulating IPC..." : "Trigger IPC Pipeline"}</span>
          </button>

          <button
            type="button"
            onClick={resetSimulation}
            disabled={isRunning || logs.length === 0}
            className="console-btn-secondary h-9 w-9 p-0 shrink-0 cursor-pointer disabled:opacity-40"
            title="Reset Simulation"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Scenario Chooser */}
      <div className="console-panels grid-cols-1 sm:grid-cols-3 rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => { setSelectedScenario("valid"); resetSimulation(); }}
          className={`console-panel-cell p-3.5 text-left transition-colors cursor-pointer ${
            selectedScenario === "valid"
              ? "bg-ok-soft"
              : "bg-paper-2 hover:bg-paper-3"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-medium text-ok">Scenario A</span>
            <ShieldCheck className="h-4 w-4 text-ok" />
          </div>
          <div className="text-sm font-medium text-ink">Authorized Profile Sync</div>
          <div className="text-[11px] text-muted-ink mt-0.5">Normal sync to api.taghash.io. Passes allowlist check.</div>
        </button>

        <button
          type="button"
          onClick={() => { setSelectedScenario("malicious"); resetSimulation(); }}
          className={`console-panel-cell p-3.5 text-left transition-colors cursor-pointer ${
            selectedScenario === "malicious"
              ? "bg-bad-soft"
              : "bg-paper-2 hover:bg-paper-3"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-medium text-bad">Scenario B</span>
            <ShieldAlert className="h-4 w-4 text-bad" />
          </div>
          <div className="text-sm font-medium text-ink">Malicious Exfiltration Attempt</div>
          <div className="text-[11px] text-muted-ink mt-0.5">Untrusted script calls evil-analytics.xyz. Blocked by firewall.</div>
        </button>

        <button
          type="button"
          onClick={() => { setSelectedScenario("token_inspect"); resetSimulation(); }}
          className={`console-panel-cell p-3.5 text-left transition-colors cursor-pointer ${
            selectedScenario === "token_inspect"
              ? "bg-cool-soft"
              : "bg-paper-2 hover:bg-paper-3"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono font-medium text-cool">Scenario C</span>
            <Lock className="h-4 w-4 text-cool" />
          </div>
          <div className="text-sm font-medium text-ink">Zero-Trust Token Insulation</div>
          <div className="text-[11px] text-muted-ink mt-0.5">Token injected only in SW memory, never exposed to DOM.</div>
        </button>
      </div>

      {/* Visual Pipeline Transit Flow */}
      <div className="p-4 rounded-xl border border-rule bg-paper-2">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono font-medium text-muted-ink">
            Real-Time Isolation Boundary Pipeline
          </span>
          <span className="console-measured text-xs text-muted-ink">
            {activeStep === 0 ? "Ready to run" : `Hop ${activeStep} of 5`}
          </span>
        </div>

        <div className="console-panels grid-cols-1 sm:grid-cols-5 rounded-lg overflow-hidden">
          {/* Node 1 */}
          <div className={`console-panel-cell p-3 text-center transition-colors ${
            activeStep === 1
              ? "bg-accent-soft text-ink"
              : activeStep > 1
              ? "bg-ok-soft text-ink-2"
              : "bg-paper-2 text-muted-ink"
          }`}>
            <div className="text-[10px] font-mono text-muted-ink">Tier 1</div>
            <div className="text-xs font-medium text-ink mt-0.5">Host DOM</div>
            <div className="text-[10px] text-muted-ink font-mono">LinkedIn</div>
          </div>

          {/* Node 2 */}
          <div className={`console-panel-cell p-3 text-center transition-colors ${
            activeStep === 2
              ? "bg-accent-soft text-ink"
              : activeStep > 2
              ? "bg-ok-soft text-ink-2"
              : "bg-paper-2 text-muted-ink"
          }`}>
            <div className="text-[10px] font-mono text-muted-ink">Tier 2</div>
            <div className="text-xs font-medium text-ink mt-0.5">Content Script</div>
            <div className="text-[10px] text-muted-ink font-mono">Observer</div>
          </div>

          {/* Node 3 */}
          <div className={`console-panel-cell p-3 text-center transition-colors ${
            activeStep === 3
              ? "bg-accent-soft text-ink"
              : activeStep > 3
              ? "bg-ok-soft text-ink-2"
              : "bg-paper-2 text-muted-ink"
          }`}>
            <div className="text-[10px] font-mono text-muted-ink">Tier 3</div>
            <div className="text-xs font-medium text-ink mt-0.5">Sandboxed iFrame</div>
            <div className="text-[10px] text-muted-ink font-mono">React UI</div>
          </div>

          {/* Node 4 */}
          <div className={`console-panel-cell p-3 text-center transition-colors ${
            activeStep === 4
              ? selectedScenario === "malicious"
                ? "bg-bad-soft text-bad"
                : "bg-accent-soft text-ink"
              : activeStep > 4
              ? "bg-ok-soft text-ink-2"
              : "bg-paper-2 text-muted-ink"
          }`}>
            <div className="text-[10px] font-mono text-muted-ink">Tier 4</div>
            <div className="text-xs font-medium text-ink mt-0.5">API Firewall</div>
            <div className="text-[10px] text-muted-ink font-mono">MV3 Worker</div>
          </div>

          {/* Node 5 */}
          <div className={`console-panel-cell p-3 text-center transition-colors ${
            activeStep === 5
              ? "bg-ok-soft text-ok"
              : "bg-paper-2 text-muted-ink"
          }`}>
            <div className="text-[10px] font-mono text-muted-ink">Target</div>
            <div className="text-xs font-medium text-ink mt-0.5">Backend API</div>
            <div className="text-[10px] text-muted-ink font-mono">api.taghash.io</div>
          </div>
        </div>
      </div>

      {/* Security Telemetry & Log Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Telemetry Stats */}
        <div className="space-y-3">
          <div className="rounded-xl border border-rule bg-paper-2 p-4">
            <h4 className="text-xs font-mono font-medium text-muted-ink mb-3">
              Firewall Health Metrics
            </h4>
            <div className="space-y-3 console-measured text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-rule">
                <span className="text-muted-ink">Inspected IPC Messages</span>
                <span className="font-medium text-ink">{firewallStats.inspected.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-rule">
                <span className="text-muted-ink">Allowed Endpoints</span>
                <span className="font-medium text-ok">{firewallStats.allowed.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-rule">
                <span className="text-muted-ink">Threats Blocked</span>
                <span className="font-medium text-bad">{firewallStats.blocked}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-ink">Token Leaks to DOM</span>
                <span className="font-medium text-ok">0 (Zero-Trust)</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-rule bg-paper-2 p-4 font-mono text-[11px] text-ink-2 space-y-2">
            <div className="font-medium text-ink">Security Invariants:</div>
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-cool shrink-0 mt-0.5" />
              <span>Host page cannot query chrome.runtime APIs</span>
            </div>
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-cool shrink-0 mt-0.5" />
              <span>postMessage uses strict origin verification</span>
            </div>
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-cool shrink-0 mt-0.5" />
              <span>Service worker terminates stale connections</span>
            </div>
          </div>
        </div>

        {/* Live Event Stream Terminal */}
        <div className="lg:col-span-2 console-well rounded-xl p-4 font-mono text-xs flex flex-col justify-between min-h-[300px] transition-colors">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule mb-3">
              <div className="flex items-center gap-2 text-ink">
                <Terminal className="h-4 w-4 text-cool" />
                <span className="font-medium">Live IPC Inspector &amp; Audit Stream</span>
              </div>
              <span className="console-measured text-[11px] text-muted-ink">
                {logs.length === 0 ? "Awaiting trigger" : `${logs.length} packet events captured`}
              </span>
            </div>

            <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
              {logs.length === 0 ? (
                <div className="text-center py-12 text-muted-ink">
                  Click &quot;Trigger IPC Pipeline&quot; above to simulate packet transit through the 4-tier isolation architecture.
                </div>
              ) : (
                logs.map((log, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-2.5 rounded-lg border bg-paper border-rule space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="console-measured text-muted-ink">{log.timestamp}</span>
                        <span className="console-chip">
                          [{log.stage}]
                        </span>
                      </div>
                      <span className={`font-medium ${
                        log.status === "blocked" ? "text-bad" : log.status === "success" ? "text-ok" : "text-muted-ink"
                      }`}>
                        {log.status}
                      </span>
                    </div>
                    <div className="text-ink text-xs">{log.message}</div>
                    {log.details && (
                      <div className="p-2 rounded bg-paper-2 text-[10px] text-ink-2 font-mono overflow-x-auto border border-rule">
                        <pre>{JSON.stringify(log.details, null, 2)}</pre>
                      </div>
                    )}
                  </motion.div>
                ))
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-rule text-[11px] text-muted-ink flex flex-wrap items-center justify-between gap-2">
            <span>Isolation Audit: Enforced</span>
            <span className="console-measured">Manifest V3 Compliance: 100%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
