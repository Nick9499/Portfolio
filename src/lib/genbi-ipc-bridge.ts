// src/lib/genbi-ipc-bridge.ts

export interface SandboxedApiRequest {
  source: "GENBI_SANDBOX_IFRAME";
  requestId: string;
  endpoint: string;
  method: "GET" | "POST" | "DELETE" | "PUT";
  queryPayload?: Record<string, unknown>;
}

export interface SandboxedApiResponse {
  requestId: string;
  ok: boolean;
  status: number;
  data?: unknown;
  error?: string;
}

const FRONTEND_ALLOWED_PREFIXES = [
  "/api/v1/cubejs/load",
  "/api/v1/bi/metadata",
  "/api/v1/bi/schema",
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
        } as SandboxedApiResponse,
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
        } as SandboxedApiResponse,
        "*",
      );
    } catch (err) {
      iframeRef.current.contentWindow?.postMessage(
        {
          requestId: data.requestId,
          ok: false,
          status: 500,
          error: "Proxy network error",
        } as SandboxedApiResponse,
        "*",
      );
    }
  };

  window.addEventListener("message", handleMessage);
  return () => window.removeEventListener("message", handleMessage);
}
