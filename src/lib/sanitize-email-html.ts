const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "s",
  "del",
  "u",
  "code",
  "pre",
  "ul",
  "ol",
  "li",
  "blockquote",
  "h1",
  "h2",
  "h3",
  "div",
  "span",
])

/** Escapes HTML special characters for safe interpolation inside email metadata templates. */
export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

/** Strips unsafe tags, event handlers, and scriptable attributes from user-authored RTE HTML. */
export function sanitizeEmailHtml(rawHtml: string): string {
  if (!rawHtml) return ""

  // Drop active or dangerous elements along with their inner content
  const withoutUnsafeBlocks = rawHtml
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|iframe|object|embed|svg|form|link|meta)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|iframe|object|embed|svg|form|link|meta)[^>]*\/?>/gi, "")

  // Keep only safe formatting tags, stripping arbitrary attributes (allowing benign inline style without url/expression)
  return withoutUnsafeBlocks.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (match, rawTag, attrs) => {
    const tag = rawTag.toLowerCase()
    if (!ALLOWED_TAGS.has(tag)) return ""
    if (match.startsWith("</")) return `</${tag}>`
    if (tag === "br") return "<br />"

    const styleMatch = /\bstyle\s*=\s*"([^"]*)"/i.exec(attrs) || /\bstyle\s*=\s*'([^']*)'/i.exec(attrs)
    if (styleMatch && !/url\s*\(|expression\s*\(|javascript:/i.test(styleMatch[1])) {
      return `<${tag} style="${escapeHtml(styleMatch[1])}">`
    }

    return `<${tag}>`
  })
}

/** Wraps sanitized RTE message HTML into a clean, readable portfolio notification email. */
export function buildContactEmailHtml({
  fromEmail,
  fromName,
  subject,
  bodyHtml,
  fallbackText,
}: {
  fromEmail: string
  fromName?: string
  subject: string
  bodyHtml: string
  fallbackText: string
}): string {
  const safeSender = fromName ? `${escapeHtml(fromName)} &lt;${escapeHtml(fromEmail)}&gt;` : escapeHtml(fromEmail)
  const safeSubject = escapeHtml(subject)
  const cleanBody = sanitizeEmailHtml(bodyHtml).trim() || `<p>${escapeHtml(fallbackText).replace(/\n/g, "<br />")}</p>`

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 640px; margin: 0 auto; padding: 24px; color: #18181b; background: #ffffff; border: 1px solid #e4e4e7; border-radius: 10px;">
      <div style="border-bottom: 1px solid #e4e4e7; padding-bottom: 12px; margin-bottom: 18px;">
        <div style="font-size: 12px; color: #71717a; margin-bottom: 4px;">Portfolio Contact Mailer</div>
        <h2 style="margin: 0; font-size: 16px; font-weight: 600; color: #18181b;">${safeSubject}</h2>
        <div style="margin-top: 8px; font-size: 13px; color: #3f3f46;">
          <strong>From:</strong> ${safeSender}
        </div>
      </div>
      <div style="font-size: 14px; line-height: 1.6; color: #18181b;">
        ${cleanBody}
      </div>
      <div style="margin-top: 24px; padding-top: 12px; border-top: 1px solid #e4e4e7; font-size: 12px; color: #71717a;">
        Hit Reply to respond directly to ${escapeHtml(fromEmail)}.
      </div>
    </div>
  `.trim()
}
