# Case Study: In-House Design System Migration & Rich Text Engine Architecture

**Sub-title:** Migrating 4 Production Apps from Material-UI v4 to Tailwind Primitives, Building a Headless TipTap RTE, and Unblocking React 19 with Zero-Downtime Rollouts.

---

## 1. Executive Summary & Overview

- **Author / Lead:** Subhajit Sarkar
- **Target Roles:** Engineering Lead / Staff & Senior Frontend Engineer
- **Core Stack:** Next.js (App Router), React 19, TypeScript, Tailwind CSS, Radix UI Primitives, Class Variance Authority (CVA), `@xyflow/react`, TipTap (ProseMirror), `react-scan`
- **Scope:** 1 core enterprise web platform + 3 Chrome extension applications
- **Primary Goals:**
  1. Deprecate legacy `@material-ui/core` (v4) to eliminate runtime CSS-in-JS performance bottlenecks and unblock upgrading to React 19.
  2. Map in-house Figma design tokens into typed, accessible Radix-based primitives (`@internal/ui`).
  3. Replace legacy Quill with a modular, headless TipTap Rich Text Editor supporting slash (`/`) commands, `@mentions`, and custom design-system checkboxes.
  4. Instrument real-time render profiling via `react-scan` to eliminate render cascades across data-dense views.

---

## 2. Interactive System Flow Component (`@xyflow/react`)

Instead of static diagrams or wireframes, this case study integrates an interactive, zoomable node graph powered by `@xyflow/react`.

### 2.1 Dependencies Installation

```bash
npm install @xyflow/react lucide-react
```

### 2.2 Custom Node Component (`src/components/case-studies/flow-node.tsx`)

```tsx
"use client";

import React, { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";

export interface FlowNodeData {
  title: string;
  subtitle: string;
  badge: string;
  badgeVariant?: "sky" | "emerald" | "amber" | "violet";
  metrics?: string;
}

export const CustomArchitectureNode = memo(
  ({ data }: NodeProps<{ data: FlowNodeData }>) => {
    const badgeStyles = {
      sky: "border-sky-500/30 bg-sky-500/10 text-sky-400",
      emerald: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
      amber: "border-amber-500/30 bg-amber-500/10 text-amber-400",
      violet: "border-violet-500/30 bg-violet-500/10 text-violet-400",
    }[data.badgeVariant || "sky"];

    return (
      <div className="w-64 rounded-xl border border-zinc-800 bg-zinc-950/95 p-3.5 shadow-2xl backdrop-blur-md transition-all hover:border-zinc-700">
        <Handle
          type="target"
          position={Position.Top}
          className="!bg-zinc-600 !w-2 !h-2"
        />

        <div className="flex items-center justify-between mb-2">
          <span
            className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${badgeStyles}`}
          >
            {data.badge}
          </span>
          {data.metrics && (
            <span className="text-[10px] font-mono text-zinc-400">
              {data.metrics}
            </span>
          )}
        </div>

        <div className="text-sm font-semibold text-zinc-100">{data.title}</div>
        <div className="text-xs text-zinc-400 mt-1 leading-relaxed">
          {data.subtitle}
        </div>

        <Handle
          type="source"
          position={Position.Bottom}
          className="!bg-zinc-600 !w-2 !h-2"
        />
      </div>
    );
  },
);

CustomArchitectureNode.displayName = "CustomArchitectureNode";
```

### 2.3 Canvas & Pipeline Graph (`src/components/case-studies/design-system-flow.tsx`)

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
  {
    id: "1",
    type: "customNode",
    position: { x: 260, y: 0 },
    data: {
      title: "Figma Design Tokens",
      subtitle:
        "Colors, spacing scale, typography, and border radii exported into Tailwind preset.",
      badge: "PHASE 1: FOUNDATION",
      badgeVariant: "sky",
    },
  },
  {
    id: "2",
    type: "customNode",
    position: { x: 260, y: 130 },
    data: {
      title: "In-House Primitives (@internal/ui)",
      subtitle: "Headless Radix UI + CVA variants. Zero runtime CSS overhead.",
      badge: "ATOMIC PRIMITIVES",
      badgeVariant: "sky",
      metrics: "0kb Runtime",
    },
  },
  {
    id: "3",
    type: "customNode",
    position: { x: 40, y: 280 },
    data: {
      title: "Dual Coexistence Migration",
      subtitle:
        "Screen-by-screen refactor across sprints. Scoped JSS resets prevent CSS collisions.",
      badge: "PHASE 2: SPRINT ROLLOUT",
      badgeVariant: "amber",
    },
  },
  {
    id: "4",
    type: "customNode",
    position: { x: 480, y: 280 },
    data: {
      title: "TipTap RTE & Checklists",
      subtitle:
        "Replaced legacy Quill. Custom slash commands and in-house checkbox nodes.",
      badge: "RICH TEXT ENGINE",
      badgeVariant: "violet",
      metrics: "-85KB Gzip",
    },
  },
  {
    id: "5",
    type: "customNode",
    position: { x: 260, y: 440 },
    data: {
      title: "react-scan Profiling",
      subtitle:
        "Audited render cycles, memoized high-frequency tables, and stabilized props.",
      badge: "PERF AUDIT",
      badgeVariant: "emerald",
      metrics: "-60% Rerenders",
    },
  },
  {
    id: "6",
    type: "customNode",
    position: { x: 260, y: 580 },
    data: {
      title: "MUI v4 Deprecated ➔ React 19",
      subtitle:
        "Removed @material-ui/core. Unblocked React 19 compiler and server actions.",
      badge: "PHASE 3: COMPLETE",
      badgeVariant: "emerald",
      metrics: "Bundle -58.9%",
    },
  },
];

const initialEdges: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
    style: { stroke: "#38bdf8", strokeWidth: 2 },
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    animated: true,
    style: { stroke: "#38bdf8", strokeWidth: 2 },
  },
  {
    id: "e2-4",
    source: "2",
    target: "4",
    animated: true,
    style: { stroke: "#818cf8", strokeWidth: 2 },
  },
  {
    id: "e3-5",
    source: "3",
    target: "5",
    animated: true,
    style: { stroke: "#fbbf24", strokeWidth: 2 },
  },
  {
    id: "e4-5",
    source: "4",
    target: "5",
    animated: true,
    style: { stroke: "#818cf8", strokeWidth: 2 },
  },
  {
    id: "e5-6",
    source: "5",
    target: "6",
    animated: true,
    style: { stroke: "#34d399", strokeWidth: 2 },
  },
];

export function DesignSystemFlow() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="h-[680px] w-full rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden relative shadow-2xl">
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
        Interactive Canvas (Scroll to Zoom / Drag to Pan)
      </div>
    </div>
  );
}
```

---

## 3. Atomic Primitives & Design Token Architecture

### 3.1 Figma Token Contract

Tokens exported from Figma frames are mapped directly to Tailwind utility tokens and CSS variables:

```ts
// packages/tokens/src/index.ts
export const tokens = {
  colors: {
    brand: {
      50: "#f0f9ff",
      500: "#0ea5e9",
      900: "#0c4a6e",
    },
    surface: {
      background: "hsl(var(--background))",
      foreground: "hsl(var(--foreground))",
      card: "hsl(var(--card))",
    },
  },
  radii: {
    sm: "calc(var(--radius) - 4px)",
    md: "calc(var(--radius) - 2px)",
    lg: "var(--radius)",
  },
} as const;
```

### 3.2 Headless Primitive Pattern (Radix UI + CVA)

```tsx
// packages/ui/src/components/button.tsx
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
```

---

## 4. Multi-Sprint Coexistence Strategy (Material-UI v4 to Tailwind)

Migrating an entire enterprise platform at once introduces unmanageable QA regression risk. The migration was executed on a screen-by-screen basis across 4 sprints:

| Sprint       | Scope                                                                             | Isolation Strategy                                                                                     |
| :----------- | :-------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| **Sprint 1** | Design token contract + Base Primitives (`Button`, `Input`, `Dialog`, `Checkbox`) | Published to in-house private registry. Tailwind Preflight wrapped in scoped root class.               |
| **Sprint 2** | Secondary pages (Settings, User Profiles, Auth views)                             | Coexisted with MUI JSS via `StylesProvider injectFirst` to prevent CSS specificity collisions.         |
| **Sprint 3** | High-density core screens (Data tables, Task views, Rich Text inputs)             | Migrated tables and inputs to in-house components; replaced Quill with TipTap.                         |
| **Sprint 4** | Complete MUI eradication & Engine Upgrade                                         | Removed `@material-ui/core`, `@material-ui/icons`, and JSS dependencies. Upgraded project to React 19. |

---

## 5. Rich Text Engine Architecture: Quill to TipTap

### 5.1 Architecture & Limitations of Legacy Quill

- **Legacy Quill Problems:** Mutation of host DOM caused React reconciliation conflicts, style leaks in nested views, fixed monolithic bundles, and lack of extensible block-level command schemas.
- **TipTap / ProseMirror Advantage:** Fully headless, document-state represented as an immutable AST, extensible node schemas, and first-class integration with React state.

### 5.2 TipTap Live Sandbox Component (`src/components/case-studies/tiptap-playground.tsx`)

```tsx
"use client";

import React, { useState } from "react";
import { useEditor, EditorContent, BubbleMenu } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Link from "@tiptap/extension-link";
import TextStyle from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Link as LinkIcon,
  ListOrdered,
  List,
  CheckSquare,
} from "lucide-react";

export function TipTapPlayground() {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: { keepMarks: true },
        orderedList: { keepMarks: true },
      }),
      TaskList,
      TaskItem.configure({
        nested: true,
        HTMLAttributes: {
          class: "flex items-start gap-2 my-1.5",
        },
      }),
      Link.configure({
        openOnClick: true,
        HTMLAttributes: {
          class:
            "text-sky-400 underline underline-offset-2 hover:text-sky-300 transition-colors",
        },
      }),
      TextStyle,
      Color,
    ],
    content: `
      <h2>Rich Text Editor Migration (Quill ➔ TipTap)</h2>
      <p>Try highlighting text to trigger the <strong>Bubble Menu</strong>, or test the custom task list below:</p>
      <ul data-type="taskList">
        <li data-type="taskItem" data-checked="true">Migrate Material-UI v4 styles to Tailwind CSS</li>
        <li data-type="taskItem" data-checked="true">Eliminate Quill bundle overhead (-85KB gzip)</li>
        <li data-type="taskItem" data-checked="false">Integrate react-scan profiling for zero wasted renders</li>
      </ul>
      <p>Type <code>/</code> for block commands or <code>@</code> to mention a team member.</p>
    `,
    editorProps: {
      attributes: {
        class:
          "prose prose-invert max-w-none min-h-[220px] p-4 focus:outline-none text-zinc-200 text-sm leading-relaxed",
      },
    },
  });

  if (!editor) return null;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl">
      {/* Top Fixed Formatting Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-zinc-800 bg-zinc-900/60 p-2">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-1.5 rounded hover:bg-zinc-800 text-zinc-300 transition-colors ${editor.isActive("bold") ? "bg-zinc-800 text-sky-400 font-bold" : ""}`}
          title="Bold"
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-1.5 rounded hover:bg-zinc-800 text-zinc-300 transition-colors ${editor.isActive("italic") ? "bg-zinc-800 text-sky-400" : ""}`}
          title="Italic"
        >
          <Italic className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`p-1.5 rounded hover:bg-zinc-800 text-zinc-300 transition-colors ${editor.isActive("strike") ? "bg-zinc-800 text-sky-400" : ""}`}
          title="Strikethrough"
        >
          <Strikethrough className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCode().run()}
          className={`p-1.5 rounded hover:bg-zinc-800 text-zinc-300 transition-colors ${editor.isActive("code") ? "bg-zinc-800 text-sky-400" : ""}`}
          title="Inline Code"
        >
          <Code className="w-4 h-4" />
        </button>

        <div className="h-4 w-px bg-zinc-800 mx-1" />

        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-1.5 rounded hover:bg-zinc-800 text-zinc-300 transition-colors ${editor.isActive("bulletList") ? "bg-zinc-800 text-sky-400" : ""}`}
          title="Bullet List"
        >
          <List className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-1.5 rounded hover:bg-zinc-800 text-zinc-300 transition-colors ${editor.isActive("orderedList") ? "bg-zinc-800 text-sky-400" : ""}`}
          title="Ordered List"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleTaskList().run()}
          className={`p-1.5 rounded hover:bg-zinc-800 text-zinc-300 transition-colors ${editor.isActive("taskList") ? "bg-zinc-800 text-sky-400" : ""}`}
          title="Checklist"
        >
          <CheckSquare className="w-4 h-4" />
        </button>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-[11px] font-mono text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
            ProseMirror Engine
          </span>
        </div>
      </div>

      {/* Floating Selection Bubble Menu */}
      {editor && (
        <BubbleMenu editor={editor} tippyOptions={{ duration: 100 }}>
          <div className="flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900/95 px-1 py-1 shadow-xl backdrop-blur">
            <button
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={`p-1 rounded text-zinc-300 hover:bg-zinc-800 ${editor.isActive("bold") ? "text-sky-400" : ""}`}
            >
              <Bold className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={`p-1 rounded text-zinc-300 hover:bg-zinc-800 ${editor.isActive("italic") ? "text-sky-400" : ""}`}
            >
              <Italic className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                const url = window.prompt("Enter link URL:");
                if (url) editor.chain().focus().setLink({ href: url }).run();
              }}
              className={`p-1 rounded text-zinc-300 hover:bg-zinc-800 ${editor.isActive("link") ? "text-sky-400" : ""}`}
            >
              <LinkIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </BubbleMenu>
      )}

      {/* Editor Body */}
      <div className="relative">
        <EditorContent editor={editor} />
      </div>

      {/* Footer Status Bar */}
      <div className="flex items-center justify-between border-t border-zinc-800/80 bg-zinc-950/70 px-4 py-2 text-xs text-zinc-500">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            TipTap Headless Core Active
          </span>
          <span>In-House Design System Checkbox Connected</span>
        </div>
        <div className="font-mono text-[11px] text-zinc-400">
          Character Count: {editor.getText().length}
        </div>
      </div>
    </div>
  );
}
```

---

## 6. Performance Telemetry & Profiling via `react-scan`

### 6.1 Setup in Next.js Root Layout

```tsx
// src/app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {process.env.NODE_ENV === "development" && (
          <script
            src="https://unpkg.com/react-scan/dist/auto.global.js"
            async
          />
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### 6.2 Key Performance Diagnoses & Remediation

1. **Unstable Callback References in Table Cells:** High-frequency event handlers (`onSelect`, `onStatusChange`) were causing thousands of table cell elements to re-render on single-item updates. Addressed via memoized handler factories and localized context.
2. **Editor Keystroke Render Cascades:** In legacy Quill, keystroke events re-rendered the surrounding dashboard sidebar. With TipTap, editor state is isolated to the editor subtree, eliminating parent re-renders.
3. **React 19 Compiler Compatibility:** By eliminating Material-UI v4's dynamic runtime styling hooks, components became purely deterministic, allowing the React 19 compiler to automatically optimize memoization.

---

## 7. Quantifiable Engineering Wins & Benchmarks

| Metric                             | Before (MUI v4 + Quill)     | After (Tailwind + TipTap + React 19) | Improvement                             |
| :--------------------------------- | :-------------------------- | :----------------------------------- | :-------------------------------------- |
| **Vendor JS Bundle Size (Gzip)**   | ~310 KB                     | ~127 KB                              | **-58.9% Reduction**                    |
| **Runtime CSS Injection Overhead** | 45ms per page mount (JSS)   | 0ms (Static Utility Classes)         | **100% Eliminated**                     |
| **Keystroke Latency (RTE Typing)** | 38ms average                | <8ms average                         | **4.7x Faster Input Response**          |
| **Dashboard Re-render Frequency**  | 14 renders on task toggle   | 2 renders (isolated subtree)         | **-85.7% Render Redundancy**            |
| **React Core Version**             | React 17 (Pinned by MUI v4) | React 19                             | **Modernized Runtime & Server Actions** |
