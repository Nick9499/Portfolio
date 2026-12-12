"use client"

import * as React from "react"
import { Badge } from "@astryxdesign/core/Badge"
import { Banner } from "@astryxdesign/core/Banner"
import { Button } from "@astryxdesign/core/Button"
import { Card } from "@astryxdesign/core/Card"
import { ClickableCard } from "@astryxdesign/core/ClickableCard"
import { CodeBlock } from "@astryxdesign/core/CodeBlock"
import { Collapsible } from "@astryxdesign/core/Collapsible"
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog"
import { Divider } from "@astryxdesign/core/Divider"
import { Kbd } from "@astryxdesign/core/Kbd"
import { Layout, LayoutContent, LayoutFooter } from "@astryxdesign/core/Layout"
import { MetadataList, MetadataListItem } from "@astryxdesign/core/MetadataList"
import { ProgressBar } from "@astryxdesign/core/ProgressBar"
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl"
import { Slider } from "@astryxdesign/core/Slider"
import { StatusDot } from "@astryxdesign/core/StatusDot"
import { Switch } from "@astryxdesign/core/Switch"
import { Tab, TabList } from "@astryxdesign/core/TabList"
import { TextInput } from "@astryxdesign/core/TextInput"
import { useToast } from "@astryxdesign/core/Toast"
import { CASE_STUDIES_PLACEHOLDER, PERSONAL_PROJECTS_DATA } from "@/data/portfolio-data"
import { useTheme } from "@/components/theme/ThemeProvider"
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  Moon,
  Play,
  Server,
  ShieldCheck,
  Sun,
} from "lucide-react"

const ASTRYX_WIRING_SNIPPET = `import Link from "next/link"
import { Theme } from "@astryxdesign/core/theme"
import { LinkProvider } from "@astryxdesign/core/Link"
import { neutralTheme } from "@astryxdesign/theme-neutral/built"

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={neutralTheme} mode="system">
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  )
}`

export function AstryxShowcase() {
  const { resolvedTheme, toggleTheme } = useTheme()
  const toast = useToast()

  const [activeTab, setActiveTab] = React.useState("primitives")
  const [density, setDensity] = React.useState("comfortable")
  const [searchQuery, setSearchQuery] = React.useState("Searchy EC2 + OpenBao")
  const [secretsEnabled, setSecretsEnabled] = React.useState(true)
  const [queueWorkers, setQueueWorkers] = React.useState(true)
  const [concurrency, setConcurrency] = React.useState(65)
  const [dialogOpen, setDialogOpen] = React.useState(false)

  const handleSimulatedAsyncAction = async () => {
    await new Promise((resolve) => setTimeout(resolve, 750))
    toast({
      body: "StyleX token check passed — @astryxdesign/theme-neutral synced.",
      type: "info",
    })
  }

  const cardPadding = density === "compact" ? 4 : 6

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Bar & Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              size="sm"
              variant="ghost"
              label="Back to Portfolio"
              href="/"
              icon={<ChevronLeft className="h-3.5 w-3.5" />}
            />

            <div className="flex items-center gap-2">
              <SegmentedControl
                label="Card spacing density"
                size="sm"
                value={density}
                onChange={setDensity}
              >
                <SegmentedControlItem value="comfortable" label="Comfortable" />
                <SegmentedControlItem value="compact" label="Compact" />
              </SegmentedControl>

              <Button
                size="sm"
                variant="secondary"
                label={resolvedTheme === "dark" ? "Light Mode" : "Dark Mode"}
                icon={
                  resolvedTheme === "dark" ? (
                    <Sun className="h-3.5 w-3.5" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" />
                  )
                }
                onClick={toggleTheme}
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusDot variant="success" label="Astryx runtime active" isPulsing />
              <Badge variant="neutral" label="@astryxdesign/core v0.7.23" />
              <Badge variant="neutral" label="@astryxdesign/theme-neutral" />
              <Badge variant="green" label="React 19 + StyleX" />
            </div>

            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Meta Astryx Design System Lab
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
              Interactive side-by-side preview of Meta&apos;s Astryx components wired into this Next.js 16 + Tailwind v4 portfolio on the <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-zinc-200/70 dark:bg-zinc-800">feat/astryx</code> branch.
            </p>
          </div>
        </div>

        {/* Collapsible Banner */}
        <Banner
          status="info"
          container="card"
          collapsible={{ defaultIsOpen: false }}
          icon={<Layers className="h-4 w-4" />}
          title="Layered CSS Coexistence Active"
          description="Astryx pre-compiled StyleX stylesheets (@layer astryx-base, astryx-theme) coexist beneath Tailwind v4 utilities with Figtree typography."
          endContent={
            <Button
              size="sm"
              variant="secondary"
              label="Trigger Toast"
              icon={<Bell className="h-3.5 w-3.5" />}
              onClick={() =>
                toast({
                  body: `Toast rendered in ${resolvedTheme} mode via useToast().`,
                  type: "info",
                })
              }
            />
          }
        >
          <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
            <p>
              • Homepage sections (<code className="font-mono">Hero</code>, <code className="font-mono">CaseStudyGrid</code>, <code className="font-mono">PersonalProjects</code>, <code className="font-mono">ExperienceTimeline</code>, <code className="font-mono">TechArchitecture</code>) now render native Astryx <code className="font-mono">Card</code>, <code className="font-mono">ClickableCard</code>, <code className="font-mono">Button</code>, <code className="font-mono">Badge</code>, and <code className="font-mono">StatusDot</code>.
            </p>
            <p>
              • Your existing Hairline SVG diagrams and Next.js theme persistence remain untouched.
            </p>
          </div>
        </Banner>

        {/* Tabbed Lab */}
        <div className="space-y-6">
          <TabList value={activeTab} onChange={setActiveTab} hasDivider>
            <Tab value="primitives" label="Controls & Feedback" />
            <Tab value="architecture" label="Portfolio Patterns" />
            <Tab value="overlays" label="Dialogs & Overlays" />
          </TabList>

          {activeTab === "primitives" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Buttons, Badges & Shortcuts */}
              <Card variant="default" elevation="low" padding={cardPadding} width="100%">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-semibold">Buttons, Status &amp; Badges</h2>
                    <Kbd keys="mod+k" />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button variant="primary" label="Primary Action" />
                    <Button variant="secondary" label="Secondary" />
                    <Button variant="ghost" label="Ghost" />
                    <Button variant="destructive" label="Destructive" />
                    <Button
                      variant="primary"
                      label="Run Async Check"
                      icon={<Play className="h-3.5 w-3.5" />}
                      clickAction={handleSimulatedAsyncAction}
                    />
                  </div>

                  <Divider variant="subtle" />

                  <div className="space-y-2.5">
                    <div className="text-xs font-mono text-zinc-500">
                      Semantic Badges &amp; StatusDots
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="neutral" label="Neutral" />
                      <Badge variant="info" label="Info" />
                      <Badge variant="success" label="Verified" />
                      <Badge variant="warning" label="Pending" />
                      <Badge variant="error" label="Blocked" />
                      <Badge variant="green" label="AWS S3" />
                      <Badge variant="blue" label="React 19" />
                      <Badge variant="purple" label="StyleX" />
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                      <span className="inline-flex items-center gap-1.5">
                        <StatusDot variant="success" label="Healthy" isPulsing />
                        <span>EC2 Online</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <StatusDot variant="accent" label="Syncing" />
                        <span>SSE Stream</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <StatusDot variant="warning" label="Rate Limit" />
                        <span>Queue Backpressure</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Form Controls & Telemetry */}
              <Card variant="default" elevation="low" padding={cardPadding} width="100%">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-semibold">Inputs, Switches &amp; Telemetry</h2>
                    <Badge
                      variant={searchQuery.trim().length > 2 ? "success" : "error"}
                      label={searchQuery.trim().length > 2 ? "Valid Query" : "Too Short"}
                    />
                  </div>

                  <TextInput
                    label="Filter Infrastructure Spec"
                    placeholder="Search AWS, OpenBao, or Caddy..."
                    value={searchQuery}
                    onChange={(val) => setSearchQuery(val)}
                    status={
                      searchQuery.trim().length > 2
                        ? undefined
                        : { type: "error", message: "Enter at least 3 characters to filter." }
                    }
                    width="100%"
                  />

                  <div className="space-y-3">
                    <Switch
                      label="OpenBao Dynamic Secrets"
                      description="Fetch runtime credentials over internal loopback"
                      value={secretsEnabled}
                      onChange={setSecretsEnabled}
                    />
                    <Switch
                      label="Redis Indexing Workers"
                      description="Async background document chunk ingestion"
                      value={queueWorkers}
                      onChange={setQueueWorkers}
                    />
                  </div>

                  <Divider variant="subtle" />

                  <div className="space-y-3">
                    <Slider
                      label="Worker Batch Concurrency"
                      min={10}
                      max={100}
                      step={5}
                      value={concurrency}
                      onChange={setConcurrency}
                      valueDisplay="text"
                      width="100%"
                    />

                    <ProgressBar
                      label="Pipeline Utilization"
                      value={concurrency}
                      max={100}
                      hasValueLabel
                      variant={concurrency > 85 ? "warning" : "success"}
                    />
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === "architecture" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* MetadataList + CodeBlock */}
              <div className="lg:col-span-7 space-y-6">
                <Card variant="default" elevation="low" padding={cardPadding} width="100%">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-semibold">
                        Searchy Production Topology (MetadataList)
                      </h2>
                      <Badge variant="green" label={PERSONAL_PROJECTS_DATA[0]?.id ?? "PRJ-01"} />
                    </div>

                    <MetadataList columns={2} label={{ position: "top" }}>
                      <MetadataListItem label="Compute" icon={<Server className="h-3.5 w-3.5" />}>
                        AWS EC2 (t3.micro)
                      </MetadataListItem>
                      <MetadataListItem label="Edge & TLS" icon={<ShieldCheck className="h-3.5 w-3.5" />}>
                        Caddy Auto-HTTPS + Vercel
                      </MetadataListItem>
                      <MetadataListItem label="Secrets Store" icon={<Cpu className="h-3.5 w-3.5" />}>
                        OpenBao Vault
                      </MetadataListItem>
                      <MetadataListItem label="File Storage" icon={<Layers className="h-3.5 w-3.5" />}>
                        AWS S3 Presigned Buckets
                      </MetadataListItem>
                    </MetadataList>
                  </div>
                </Card>

                <CodeBlock
                  title="AppShell Astryx Provider Setup"
                  language="typescript"
                  hasLanguageLabel
                  hasLineNumbers
                  hasCopyButton
                  width="100%"
                  code={ASTRYX_WIRING_SNIPPET}
                />
              </div>

              {/* ClickableCard + Collapsible */}
              <div className="lg:col-span-5 space-y-4">
                <Card variant="default" padding={cardPadding} width="100%">
                  <div className="space-y-3">
                    <h2 className="text-base font-semibold">Case Study Quick Jump</h2>
                    <div className="space-y-2.5">
                      {CASE_STUDIES_PLACEHOLDER.slice(0, 3).map((study) => (
                        <ClickableCard
                          key={study.id}
                          href={`/work/${study.slug}`}
                          label={study.title}
                          padding={3}
                          width="100%"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="space-y-0.5 min-w-0">
                              <div className="flex items-center gap-2">
                                <Badge variant="green" label={study.id} />
                                <span className="text-xs font-semibold truncate">
                                  {study.title}
                                </span>
                              </div>
                              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                                {study.timeline}
                              </p>
                            </div>
                            <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400" />
                          </div>
                        </ClickableCard>
                      ))}
                    </div>
                  </div>
                </Card>

                <Card variant="default" padding={cardPadding} width="100%">
                  <Collapsible trigger="How Astryx StyleX integrates with Tailwind v4" defaultIsOpen>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-2">
                      Pre-compiled CSS from <code className="font-mono">@astryxdesign/core/astryx.css</code> lives in <code className="font-mono">@layer astryx-base</code> and <code className="font-mono">@layer astryx-theme</code>, ordered explicitly before Tailwind&apos;s <code className="font-mono">@layer utilities</code> in <code className="font-mono">globals.css</code> so zero Babel or StyleX compiler plugins are required.
                    </p>
                  </Collapsible>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "overlays" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card variant="default" elevation="low" padding={cardPadding} width="100%">
                <div className="space-y-4">
                  <h2 className="text-base font-semibold">Native Top-Layer Dialog</h2>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Astryx&apos;s <code className="font-mono">Dialog</code> uses the native browser <code className="font-mono">&lt;dialog&gt;</code> top layer, managing Escape dismissal, backdrop click, initial heading focus, and safe-area clamping out of the box.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="primary"
                      label="Open Architecture Review Dialog"
                      onClick={() => setDialogOpen(true)}
                    />
                    <Button
                      variant="secondary"
                      label="Raise Error Toast"
                      onClick={() =>
                        toast({
                          body: "Simulated EC2 health check timeout — retry queued.",
                          type: "error",
                        })
                      }
                    />
                  </div>
                </div>
              </Card>

              <Card variant="default" padding={cardPadding} width="100%">
                <div className="space-y-3">
                  <h2 className="text-base font-semibold">Design Evaluation Notes</h2>
                  <MetadataList columns="single">
                    <MetadataListItem label="Typography">
                      Figtree bundled local WOFF2 (@astryxdesign/theme-neutral)
                    </MetadataListItem>
                    <MetadataListItem label="Dark Mode">
                      CSS light-dark() driven by data-theme=&quot;light|dark&quot;
                    </MetadataListItem>
                    <MetadataListItem label="A11y Focus">
                      Distinguishes keyboard focus vs pointer click modality automatically
                    </MetadataListItem>
                    <MetadataListItem label="Trade-off">
                      Opinionated neutral radii/shadows vs bespoke Tailwind monochrome
                    </MetadataListItem>
                  </MetadataList>
                </div>
              </Card>

              <Dialog
                isOpen={dialogOpen}
                onOpenChange={setDialogOpen}
                width={480}
              >
                <Layout
                  header={
                    <DialogHeader
                      title="System Architecture Sign-off"
                      subtitle="Astryx Dialog + LayoutHeader + LayoutFooter"
                      onOpenChange={setDialogOpen}
                      hasDivider
                    />
                  }
                  content={
                    <LayoutContent>
                      <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
                        <p>
                          Verified AST design system isolation, Next.js App Router LinkProvider routing, and synchronized light/dark <code className="font-mono text-xs">data-theme</code> attributes.
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          <Badge variant="success" label="Zero Hydration Mismatch" />
                          <Badge variant="info" label="Pre-compiled StyleX" />
                        </div>
                      </div>
                    </LayoutContent>
                  }
                  footer={
                    <LayoutFooter hasDivider>
                      <div className="flex justify-end gap-2 w-full">
                        <Button
                          variant="ghost"
                          label="Cancel"
                          onClick={() => setDialogOpen(false)}
                        />
                        <Button
                          variant="primary"
                          label="Approve & Close"
                          onClick={() => {
                            setDialogOpen(false)
                            toast({
                              body: "Dialog approved — state updated cleanly.",
                              type: "info",
                            })
                          }}
                        />
                      </div>
                    </LayoutFooter>
                  }
                />
              </Dialog>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
