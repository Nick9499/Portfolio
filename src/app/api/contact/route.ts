import { PROFILE_DATA } from "@/data/portfolio-data"
import { buildContactEmailHtml } from "@/lib/sanitize-email-html"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const RATE_WINDOW_MS = 15 * 60 * 1000
const RATE_MAX_REQUESTS = 5

const ipSubmissions = new Map<string, number[]>()

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }
  return request.headers.get("x-real-ip") || "unknown"
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (ipSubmissions.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS)
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipSubmissions.set(ip, recent)
    return true
  }
  recent.push(now)
  ipSubmissions.set(ip, recent)
  return false
}

/** Sends portfolio contact messages to the owner's email address via Resend HTTP API. */
export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 })
  }

  if (!payload || typeof payload !== "object") {
    return Response.json({ error: "Malformed request body." }, { status: 400 })
  }

  const {
    fromEmail = "",
    fromName = "",
    subject = "",
    html = "",
    text = "",
    website = "",
  } = payload as Record<string, unknown>

  // Silent honeypot success for automated bots
  if (typeof website === "string" && website.trim().length > 0) {
    return Response.json({ ok: true })
  }

  const clientIp = getClientIp(request)
  if (isRateLimited(clientIp)) {
    return Response.json(
      { error: "Too many messages sent recently. Please wait a few minutes and try again." },
      { status: 429 }
    )
  }

  const cleanEmail = typeof fromEmail === "string" ? fromEmail.trim() : ""
  const cleanName = typeof fromName === "string" ? fromName.trim().slice(0, 100) : ""
  const cleanSubject = typeof subject === "string" ? subject.trim() : ""
  const cleanHtml = typeof html === "string" ? html.slice(0, 20000) : ""
  const cleanText = typeof text === "string" ? text.trim() : ""

  if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 120) {
    return Response.json({ error: "Please provide a valid email address." }, { status: 400 })
  }

  if (cleanSubject.length === 0 || cleanSubject.length > 160) {
    return Response.json(
      { error: "Subject is required and must be 160 characters or fewer." },
      { status: 400 }
    )
  }

  if (cleanText.length === 0 || cleanText.length > 10000) {
    return Response.json(
      { error: "Message body is required and must be 10,000 characters or fewer." },
      { status: 400 }
    )
  }

  const resendApiKey = process.env.RESEND_API_KEY
  if (!resendApiKey) {
    return Response.json(
      {
        error:
          "Email delivery is not configured yet on this deployment (missing RESEND_API_KEY).",
      },
      { status: 503 }
    )
  }

  const fromAddress = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>"
  const toAddress = process.env.CONTACT_TO_EMAIL || PROFILE_DATA.email
  const renderedHtml = buildContactEmailHtml({
    fromEmail: cleanEmail,
    fromName: cleanName || undefined,
    subject: cleanSubject,
    bodyHtml: cleanHtml,
    fallbackText: cleanText,
  })
  const plainBody = `${cleanName ? `From: ${cleanName} <${cleanEmail}>` : `From: ${cleanEmail}`}\nSubject: ${cleanSubject}\n\n${cleanText}`

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [toAddress],
        reply_to: cleanEmail,
        subject: `[Portfolio] ${cleanSubject}`,
        html: renderedHtml,
        text: plainBody,
      }),
    })

    if (!resendRes.ok) {
      const errBody = await resendRes.json().catch(() => null)
      const message =
        (errBody && typeof errBody.message === "string" && errBody.message) ||
        "Upstream mail service rejected the request."
      return Response.json({ error: message }, { status: 502 })
    }

    const result = (await resendRes.json().catch(() => ({}))) as { id?: string }
    return Response.json({ ok: true, id: result.id ?? null })
  } catch {
    return Response.json(
      { error: "Failed to reach the email service. Please try again shortly." },
      { status: 502 }
    )
  }
}
