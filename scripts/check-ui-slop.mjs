import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const SRC_DIR = path.resolve(process.cwd(), "src")
const EXTENSIONS = new Set([".ts", ".tsx", ".css"])

/**
 * Rules guarding against AI UI slop regressions.
 * Add `slop-ignore` on the same line or preceding line only for verified intentional exceptions.
 */
const RULES = [
  {
    id: "no-glow-blobs",
    pattern: /blur-\[\d+(?:px|rem|em)?\]/,
    message: "Remove floating decorative background blur blobs.",
  },
  {
    id: "no-ping-beacons",
    pattern: /\banimate-ping\b/,
    message: "Remove pulsing animate-ping decorative status dots.",
  },
  {
    id: "no-extrabold",
    pattern: /\bfont-extrabold\b/,
    message: "Use font-semibold instead of shouty font-extrabold.",
  },
  {
    id: "no-fake-chip-hover",
    pattern: /hover:bg-black\b/,
    message: "Remove fake interactive hover fills from non-clickable tags/chips.",
  },
  {
    id: "no-invalid-xs-breakpoint",
    pattern: /\bxs:/,
    message: "xs: is not a Tailwind v4 breakpoint (use sm: or responsive wrapping).",
    skipFile: (rel) => rel.startsWith("src/components/ui/"),
  },
  {
    id: "no-heavy-shadow",
    pattern: /\bshadow-2xl\b/,
    message: "Use crisp 1px borders instead of heavy shadow-2xl.",
    skipFile: (rel) => rel.startsWith("src/components/ui/"),
  },
  {
    id: "no-confetti-sparkles",
    pattern: /<Sparkles\b/,
    message: "Avoid decorative Sparkles icons; use clean typography or domain icons.",
  },
  {
    id: "no-wide-uppercase-slop",
    pattern:
      /(?:\buppercase\b[^\n"']*\btracking-wider\b|\btracking-wider\b[^\n"']*\buppercase\b)/,
    message: "Avoid wide-tracked uppercase micro-labels; use plain font-mono text.",
    skipLine: (line) => line.includes("<th"),
  },
  {
    id: "no-off-palette-color",
    pattern:
      /\b(?:text|bg|border|ring)-(?:amber|cyan|purple|violet|sky|pink|indigo|blue|fuchsia|rose)-[1-9]00\b/,
    message:
      "Stick to monochrome (black/white/zinc) + emerald green outside data visualizations.",
    skipFile: (rel) =>
      rel.startsWith("src/components/ui/") ||
      rel === "src/components/case-studies/flow-node.tsx",
    skipLine: (line) =>
      line.includes("avatarColor:") || line.includes("CHART_") || line.includes("QUARTER_COLORS"),
  },
]

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trimEnd()
}

function isTargetFile(relPath) {
  return relPath.startsWith("src/") && EXTENSIONS.has(path.extname(relPath))
}

function walkFiles(dir) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath))
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      results.push(fullPath)
    }
  }
  return results
}

function readPrevLineMap(relPath) {
  try {
    const abs = path.resolve(process.cwd(), relPath)
    return fs.readFileSync(abs, "utf8").split(/\r?\n/)
  } catch {
    return null
  }
}

function parseUnifiedDiff(diffOutput) {
  const entries = []
  let currentFile = null
  let currentLine = 0
  let fileLinesCache = null

  for (const rawLine of diffOutput.split(/\r?\n/)) {
    if (rawLine.startsWith("+++ b/")) {
      currentFile = rawLine.slice(6)
      fileLinesCache = isTargetFile(currentFile) ? readPrevLineMap(currentFile) : null
      continue
    }
    if (rawLine.startsWith("+++ ")) {
      currentFile = null
      fileLinesCache = null
      continue
    }
    if (rawLine.startsWith("@@ ")) {
      const match = /\+(\d+)/.exec(rawLine)
      currentLine = match ? Number.parseInt(match[1], 10) : 1
      continue
    }
    if (!currentFile || !isTargetFile(currentFile)) continue

    if (rawLine.startsWith("+") && !rawLine.startsWith("+++")) {
      const lineText = rawLine.slice(1)
      const prevLine =
        fileLinesCache && currentLine >= 2 ? (fileLinesCache[currentLine - 2] ?? "") : ""
      entries.push({
        file: currentFile,
        line: currentLine,
        text: lineText,
        prevLine,
      })
      currentLine++
    }
  }

  return entries
}

function collectAddedEntries() {
  const args = process.argv.slice(2)
  const scanAll = args.includes("--all")
  const baseIdx = args.indexOf("--base")
  const baseRef = baseIdx !== -1 ? args[baseIdx + 1] : null

  if (scanAll) {
    const entries = []
    const files = walkFiles(SRC_DIR)
    for (const file of files) {
      const rel = path.relative(process.cwd(), file).replace(/\\/g, "/")
      const lines = fs.readFileSync(file, "utf8").split(/\r?\n/)
      for (let i = 0; i < lines.length; i++) {
        entries.push({
          file: rel,
          line: i + 1,
          text: lines[i],
          prevLine: i > 0 ? lines[i - 1] : "",
        })
      }
    }
    return { scope: `full scan (${files.length} files)`, entries }
  }

  if (baseRef) {
    const diff = git(["diff", "--unified=0", "--no-color", `${baseRef}...HEAD`, "--", "src"])
    const entries = parseUnifiedDiff(diff)
    return { scope: `diff ${baseRef}...HEAD (${entries.length} added line(s))`, entries }
  }

  // Default local mode: staged + unstaged working tree diff vs HEAD + untracked files under src/
  const entries = []
  const workingDiff = git(["diff", "--unified=0", "--no-color", "HEAD", "--", "src"])
  entries.push(...parseUnifiedDiff(workingDiff))

  const untrackedOut = git(["ls-files", "--others", "--exclude-standard", "--", "src"])
  if (untrackedOut) {
    for (const rel of untrackedOut.split(/\r?\n/).filter(Boolean)) {
      if (!isTargetFile(rel)) continue
      const lines = readPrevLineMap(rel) ?? []
      for (let i = 0; i < lines.length; i++) {
        entries.push({
          file: rel,
          line: i + 1,
          text: lines[i],
          prevLine: i > 0 ? lines[i - 1] : "",
        })
      }
    }
  }

  if (entries.length === 0) {
    try {
      const lastCommitDiff = git(["diff", "--unified=0", "--no-color", "HEAD~1..HEAD", "--", "src"])
      const commitEntries = parseUnifiedDiff(lastCommitDiff)
      return {
        scope: `last commit diff HEAD~1..HEAD (${commitEntries.length} added line(s))`,
        entries: commitEntries,
      }
    } catch {
      return { scope: "working tree (no changes under src/)", entries: [] }
    }
  }

  return { scope: `working tree diff vs HEAD (${entries.length} added line(s))`, entries }
}

const { scope, entries } = collectAddedEntries()
const violations = []

for (const entry of entries) {
  if (entry.text.includes("slop-ignore") || entry.prevLine.includes("slop-ignore")) {
    continue
  }

  for (const rule of RULES) {
    if (rule.skipFile && rule.skipFile(entry.file)) continue
    if (rule.skipLine && rule.skipLine(entry.text)) continue
    if (rule.pattern.test(entry.text)) {
      violations.push({
        file: entry.file,
        line: entry.line,
        rule: rule.id,
        message: rule.message,
        snippet: entry.text.trim(),
      })
    }
  }
}

if (violations.length > 0) {
  console.error(`\n✖ UI Anti-Slop check failed [${scope}] with ${violations.length} violation(s):\n`)
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line} [${v.rule}]`)
    console.error(`    Fix: ${v.message}`)
    console.error(`    Line: ${v.snippet}\n`)
  }
  process.exit(1)
}

console.log(`✔ UI Anti-Slop check passed [${scope}].`)
