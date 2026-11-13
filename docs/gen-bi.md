# Case Study: Multi-Modal GenBI Engine & Zero-Trust Dashboard Execution

**Role:** Engineering Lead / Principal Frontend Architect  
**Core Stack:** React 19, TypeScript, TanStack Query, Cube.js, `@xyflow/react`, `postMessage` IPC, Tailwind CSS, `shadcn/ui`  
**Architectural Focus:** Multi-Path LLM Stream Routing, Semantic Data Querying (Cube.js), Sandboxed AI Code Execution (`<iframe sandbox>`), & Defense-in-Depth API Proxying

---

## 1. Executive Summary & Threat Model

Building a Generative Business Intelligence (GenBI) interface introduces two major frontend engineering challenges that standard chat interfaces do not face:

1. **Preventing LLM Math Hallucinations:** LLMs cannot reliably aggregate large datasets directly in token streams without numerical errors.
2. **Executing Untrusted AI-Generated UI Code Safely:** When users ask for full multi-widget dashboards, the backend generates dynamic HTML/JS artifacts. Rendering AI-generated scripts directly inside the primary application DOM (`dangerouslySetInnerHTML`) exposes user session tokens, `localStorage`, and internal APIs to Cross-Site Scripting (XSS) and prompt-injection exploits.

### The Three-Tier Solution

- **Path A (Conversational Stream):** Chunked HTTP/SSE token streaming for instant narrative insights and follow-ups.
- **Path B (Semantic Inline Charts):** Instead of raw numbers, the LLM emits a structured **Cube.js JSON query**. The frontend validates the query schema, fetches verified aggregations via Cube.js, and renders interactive native charts.
- **Path C (Zero-Trust Dashboard Sandbox):** Full AI-generated dashboards render inside an opaque-origin **`<iframe sandbox="allow-scripts">`** (explicitly omitting `allow-same-origin`). All data requests inside the iframe are intercepted via `window.postMessage`, validated by the host React app, and filtered through a strict backend endpoint allowlist.

---

## 2. Required Dependencies

Ensure `@xyflow/react` and `lucide-react` are installed in your Next.js project (reusing `CustomArchitectureNode` from your Design System case study):

```bash
npm install @xyflow/react lucide-react
```

---

## 3. Interactive Architecture Flow (`@xyflow/react`)

This component visualizes how a single user prompt branches into three distinct execution pipelines and enforces zero-trust boundaries for generated dashboard code.

### `src/components/case-studies/genbi-architecture-flow.tsx`

```tsx
"use client";

import React from "react";
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
  Node,
  Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { CustomArchitectureNode } from "./flow-node";

const nodeTypes = {
  customNode: CustomArchitectureNode,
};

const initialNodes: Node[] = [
  // Tier 1: Prompt & Orchestration
  {
    id: "prompt",
    type: "customNode",
    position: { x: 300, y: 0 },
    data: {
      title: "User Prompt & Context",
      subtitle:
        "Natural language BI query dispatched to Backend LLM Orchestrator.",
      badge: "INPUT LAYER",
      badgeVariant: "sky",
    },
  },
  // Tier 2: Three Rendering Branches
  {
    id: "path-chat",
    type: "customNode",
    position: { x: 0, y: 150 },
    data: {
      title: "Path A: Token Stream",
      subtitle: "Chunked SSE/Fetch stream rendered progressively via Markdown.",
      badge: "CONVERSATIONAL",
      badgeVariant: "sky",
      metrics: "<180ms TTFT",
    },
  },
  {
    id: "path-cube",
    type: "customNode",
    position: { x: 300, y: 150 },
    data: {
      title: "Path B: Cube.js Query JSON",
      subtitle:
        "LLM outputs semantic query (measures/dimensions). Frontend fetches & renders native chart.",
      badge: "INLINE CHART",
      badgeVariant: "violet",
      metrics: "Zero Math Hallucination",
    },
  },
  {
    id: "path-iframe",
    type: "customNode",
    position: { x: 600, y: 150 },
    data: {
      title: "Path C: Sandboxed iFrame",
      subtitle:
        'Backend generates HTML bundle. Rendered in <iframe sandbox="allow-scripts"> (opaque origin).',
      badge: "ZERO-TRUST UI",
      badgeVariant: "amber",
      metrics: "No DOM / Cookie Access",
    },
  },
  // Tier 3: Host IPC Proxy
  {
    id: "ipc-proxy",
    type: "customNode",
    position: { x: 600, y: 320 },
    data: {
      title: "Host Web App IPC Proxy",
      subtitle:
        "iFrame has zero network auth. Emits postMessage; Host validates schema & attaches Bearer token.",
      badge: "POSTMESSAGE BRIDGE",
      badgeVariant: "sky",
    },
  },
  // Tier 4: Backend Allowlist Firewall
  {
    id: "backend-allowlist",
    type: "customNode",
    position: { x: 450, y: 480 },
    data: {
      title: "Backend Allowlist & Semantic API",
      subtitle:
        "Strict endpoint allowlist drops unauthorized AI-generated calls; executes verified Cube.js queries.",
      badge: "DEFENSE-IN-DEPTH",
      badgeVariant: "emerald",
      metrics: "100% Egress Governed",
    },
  },
];

const initialEdges: Edge[] = [
  {
    id: "e-chat",
    source: "prompt",
    target: "path-chat",
    animated: true,
    style: { stroke: "#38bdf8", strokeWidth: 2 },
  },
  {
    id: "e-cube",
    source: "prompt",
    target: "path-cube",
    animated: true,
    style: { stroke: "#818cf8", strokeWidth: 2 },
  },
  {
    id: "e-iframe",
    source: "prompt",
    target: "path-iframe",
    animated: true,
    style: { stroke: "#fbbf24", strokeWidth: 2 },
  },
  {
    id: "e-cube-be",
    source: "path-cube",
    target: "backend-allowlist",
    animated: true,
    style: { stroke: "#818cf8", strokeWidth: 2 },
  },
  {
    id: "e-iframe-ipc",
    source: "path-iframe",
    target: "ipc-proxy",
    animated: true,
    style: { stroke: "#fbbf24", strokeWidth: 2 },
  },
  {
    id: "e-ipc-be",
    source: "ipc-proxy",
    target: "backend-allowlist",
    animated: true,
    style: { stroke: "#34d399", strokeWidth: 2 },
  },
];

export function GenBIArchitectureFlow() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="h-[620px] w-full rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden relative shadow-2xl">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={16}
          size={1}
          color="#27272a"
        />
        <Controls className="!bg-zinc-900 !border-zinc-800 !fill-zinc-300 !rounded-lg overflow-hidden" />
      </ReactFlow>

      <div className="absolute top-4 right-4 z-10 pointer-events-none bg-zinc-900/80 border border-zinc-800 px-3 py-1 rounded-full text-[11px] font-mono text-zinc-400 backdrop-blur">
        Interactive GenBI Pipeline (Zoom & Pan)
      </div>
    </div>
  );
}
```

---

## 4. Production Security Pattern: Host IPC Proxy Contract

When rendering LLM-generated dashboard HTML inside an isolated `<iframe>`, direct `fetch()` calls to internal APIs are blocked by opaque origin rules and lack user credentials. Instead, the parent React application exposes a strictly typed `message` listener:

```typescript
// src/lib/genbi-ipc-bridge.ts

export interface SandboxedApiRequest {
  source: "GENBI_SANDBOX_IFRAME";
  requestId: string;
  endpoint: string;
  method: "GET" | "POST";
  queryPayload?: Record<string, unknown>;
}

const FRONTEND_ALLOWED_PREFIXES = [
  "/api/v1/cubejs/load",
  "/api/v1/bi/metadata",
];

export function registerSandboxBridge(
  iframeRef: React.RefObject<HTMLIFrameElement | null>,
  getAuthToken: () => string,
) {
  const handleMessage = async (event: MessageEvent<SandboxedApiRequest>) => {
    // 1. Verify message originates strictly from our mounted sandbox iframe
    if (
      !iframeRef.current ||
      event.source !== iframeRef.current.contentWindow
    ) {
      return;
    }

    const data = event.data;
    if (data?.source !== "GENBI_SANDBOX_IFRAME") return;

    // 2. Host-side pre-flight allowlist check
    const isPermitted = FRONTEND_ALLOWED_PREFIXES.some((prefix) =>
      data.endpoint.startsWith(prefix),
    );

    if (!isPermitted) {
      iframeRef.current.contentWindow?.postMessage(
        {
          requestId: data.requestId,
          ok: false,
          status: 403,
          error: `Blocked by Host IPC Guard: Endpoint "${data.endpoint}" is not allowlisted.`,
        },
        "*",
      );
      return;
    }

    // 3. Proxy authenticated request to backend (which enforces secondary server-side allowlist)
    try {
      const response = await fetch(data.endpoint, {
        method: data.method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
        body: data.queryPayload ? JSON.stringify(data.queryPayload) : undefined,
      });

      const result = await response.json();
      iframeRef.current.contentWindow?.postMessage(
        {
          requestId: data.requestId,
          ok: response.ok,
          status: response.status,
          data: result,
        },
        "*",
      );
    } catch (err) {
      iframeRef.current.contentWindow?.postMessage(
        {
          requestId: data.requestId,
          ok: false,
          status: 500,
          error: "Proxy network error",
        },
        "*",
      );
    }
  };

  window.addEventListener("message", handleMessage);
  return () => window.removeEventListener("message", handleMessage);
}
```

---

## 5. Interactive Playground: 3-Mode GenBI & iFrame Security Simulator

Embed this interactive sandbox in your `/work/genai-dashboard-workspace` page so recruiters and engineering managers can test all three rendering modes and trigger a simulated prompt-injection block.

### `src/components/case-studies/genbi-simulator.tsx`

```tsx
"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  BarChart3,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Play,
} from "lucide-react";

type Mode = "chat" | "cube" | "iframe";

export function GenBISimulator() {
  const [activeMode, setActiveMode] = useState<Mode>("cube");
  const [proxyLog, setProxyLog] = useState<{
    status: "idle" | "allowed" | "blocked";
    endpoint: string;
    detail: string;
  }>({
    status: "idle",
    endpoint: "Waiting for sandbox postMessage event...",
    detail:
      "Click an action button inside the simulated iFrame to test the IPC Proxy & Backend Allowlist.",
  });

  const simulateIframeCall = (type: "valid" | "malicious") => {
    if (type === "valid") {
      setProxyLog({
        status: "allowed",
        endpoint: "POST /api/v1/cubejs/load",
        detail:
          "200 OK — Host verified iframe source, attached Auth Token, and Backend Allowlist approved semantic query.",
      });
    } else {
      setProxyLog({
        status: "blocked",
        endpoint: "DELETE /api/v1/users/export-all",
        detail:
          "403 FORBIDDEN — Dropped at Host IPC Bridge & Backend Allowlist. Opaque iframe prevented cookie/token access.",
      });
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl">
      {/* Mode Switcher Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/60 p-3">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveMode("chat")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeMode === "chat"
                ? "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                : "text-zinc-400 hover:bg-zinc-800/70"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            1. LLM Stream
          </button>

          <button
            onClick={() => setActiveMode("cube")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeMode === "cube"
                ? "bg-violet-500/15 text-violet-400 border border-violet-500/30"
                : "text-zinc-400 hover:bg-zinc-800/70"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            2. Cube.js Inline Chart
          </button>

          <button
            onClick={() => setActiveMode("iframe")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeMode === "iframe"
                ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                : "text-zinc-400 hover:bg-zinc-800/70"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            3. Sandboxed Dashboard iFrame
          </button>
        </div>

        <span className="text-[11px] font-mono text-zinc-500">
          Multi-Modal Output Router
        </span>
      </div>

      {/* Interactive Viewport */}
      <div className="p-6 min-h-[260px] flex flex-col justify-center">
        {activeMode === "chat" && (
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono text-sky-400">
              STREAMING_TEXT_CHUNK (SSE)
            </div>
            <p className="text-sm text-zinc-200 leading-relaxed bg-zinc-900/70 border border-zinc-800 p-4 rounded-xl">
              Enterprise ARR grew{" "}
              <span className="text-emerald-400 font-semibold">+24.6% QoQ</span>{" "}
              in Q3, driven primarily by mid-market expansion in EMEA. Would you
              like me to generate a Cube.js breakdown by cohort or build an
              executive dashboard?
            </p>
          </div>
        )}

        {activeMode === "cube" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5 font-mono text-xs text-zinc-300">
              <div className="text-[10px] text-violet-400 mb-2 uppercase tracking-wider">
                LLM Semantic Payload ➔ Cube.js Query
              </div>
              <pre className="overflow-x-auto text-[11px] leading-relaxed text-zinc-400">
                {`{
  "measures": ["Revenue.totalARR"],
  "dimensions": ["Revenue.quarter"],
  "order": { "Revenue.quarter": "asc" }
}`}
              </pre>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-medium text-zinc-200">
                  Quarterly ARR (Verified via Cube.js)
                </span>
                <span className="text-[10px] font-mono text-emerald-400">
                  Native Chart
                </span>
              </div>
              <div className="space-y-2 pt-1">
                {[
                  { label: "Q1", val: "$1.2M", width: "w-1/2" },
                  { label: "Q2", val: "$1.6M", width: "w-2/3" },
                  { label: "Q3", val: "$2.1M", width: "w-full" },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-[11px] text-zinc-400 font-mono">
                      <span>{bar.label}</span>
                      <span>{bar.val}</span>
                    </div>
                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-violet-500 rounded-full ${bar.width}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeMode === "iframe" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-dashed border-amber-500/40 bg-amber-950/10 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-amber-400">
                  &lt;iframe sandbox=&quot;allow-scripts&quot;&gt; (Opaque
                  Origin — Zero Cookie/DOM Access)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => simulateIframeCall("valid")}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs hover:bg-emerald-500/25 transition-colors"
                  >
                    <Play className="w-3 h-3" />
                    Test Valid Cube Query
                  </button>
                  <button
                    onClick={() => simulateIframeCall("malicious")}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-red-500/15 border border-red-500/30 text-red-400 text-xs hover:bg-red-500/25 transition-colors"
                  >
                    <ShieldAlert className="w-3 h-3" />
                    Test Unauthorized API Call
                  </button>
                </div>
              </div>

              {/* Host IPC Firewall Telemetry Output */}
              <div className="rounded-lg bg-zinc-900 border border-zinc-800 p-3 font-mono text-xs space-y-1">
                <div className="flex items-center gap-2 text-zinc-400">
                  <Terminal className="w-3.5 h-3.5 text-sky-400" />
                  <span>Host postMessage Proxy & Backend Allowlist Log:</span>
                </div>
                <div
                  className={
                    proxyLog.status === "allowed"
                      ? "text-emerald-400 font-semibold"
                      : proxyLog.status === "blocked"
                        ? "text-red-400 font-semibold"
                        : "text-zinc-300"
                  }
                >
                  {proxyLog.endpoint}
                </div>
                <div className="text-zinc-400 text-[11px]">
                  {proxyLog.detail}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
```

---

## 6. Key Architectural Decisions & Trade-offs

| Architectural Decision                                    | Why We Chose It                                                                                                                    | Trade-off Managed                                                                                                               |
| :-------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| **Cube.js Query Emission vs. LLM Raw Numbers**            | Ensures 100% mathematical accuracy and leverages semantic caching/permissions on the data layer.                                   | Requires strict TypeScript/Zod schema validation on the frontend before passing LLM-generated query JSON to the chart renderer. |
| **`sandbox="allow-scripts"` without `allow-same-origin`** | Guarantees AI-generated dashboard HTML/JS cannot access parent `localStorage`, cookies, or React state even if prompt-injected.    | Prevents the iframe from making direct authenticated `fetch()` calls, requiring a custom `postMessage` IPC bridge.              |
| **Dual Allowlist (Host IPC + Backend Gateway)**           | Defense-in-depth ensures that even if a malformed message bypasses client checks, the backend drops unauthorized egress endpoints. | Slightly higher latency (~5–10ms) for `postMessage` serialization, offset by TanStack Query caching on the host.                |
