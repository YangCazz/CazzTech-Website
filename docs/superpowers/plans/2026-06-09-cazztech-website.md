# CazzTech Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the CazzTech company website — a modern, dark-themed brand site with 8 pages (home, products index, 6 product details, about, contact) using Astro 5 + Tailwind CSS 4.

**Architecture:** Astro SSG with file-based routing. 6 product detail pages use Astro dynamic routes (`[slug].astro`) driven by Markdown content files. Components are shared across pages via `BaseLayout.astro`. All content is real text (not Lorem Ipsum), sourced from project READMEs.

**Tech Stack:** Astro 5.x, Tailwind CSS 4, Inter + JetBrains Mono fonts, Lucide Icons. Deploy to Vercel.

---

### Task 1: Project Scaffold

**Files:** Create all config and layout foundations.

- [ ] **Step 1: Initialize Astro project**

```bash
cd d:/CazzTech/brand
npm create astro@latest cazztech-website -- --template minimal --skip-houston --no-install
```

If prompted to overwrite, say no — we'll create a fresh directory beside the existing one. Actually, since the directory already exists with design/ and README.md, we'll scaffold into it:

```bash
cd d:/CazzTech/brand/cazztech-website
npm create astro@latest . -- --template minimal --skip-houston --no-install --force
```

- [ ] **Step 2: Install dependencies**

```bash
cd d:/CazzTech/brand/cazztech-website
npm install
npm install @astrojs/tailwindcss tailwindcss @tailwindcss/vite
```

- [ ] **Step 3: Create astro.config.mjs with Tailwind integration**

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  site: 'https://cazztech.vercel.app',
});
```

- [ ] **Step 4: Create src/styles/global.css**

```css
/* src/styles/global.css */
@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

@theme {
  --color-ct-bg: #0a0e17;
  --color-ct-card: #111827;
  --color-ct-border: #1e293b;
  --color-ct-primary: #3b82f6;
  --color-ct-secondary: #8b5cf6;
  --color-ct-text: #e2e8f0;
  --color-ct-muted: #94a3b8;
  --color-ct-success: #22c55e;
  --color-ct-warning: #f59e0b;
  --font-sans: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

body {
  background-color: var(--color-ct-bg);
  color: var(--color-ct-text);
  font-family: var(--font-sans);
}
```

- [ ] **Step 5: Verify `npm run dev` starts**

```bash
cd d:/CazzTech/brand/cazztech-website
npm run dev
```

Open http://localhost:4321 — should show Astro default page with Tailwind loaded.

- [ ] **Step 6: Init git and commit**

```bash
cd d:/CazzTech/brand/cazztech-website
git init
git add -A
git commit -m "feat: scaffold Astro project with Tailwind CSS 4"
```

---

### Task 2: BaseLayout and Navigation

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/Nav.astro`
- Create: `src/components/Footer.astro`

- [ ] **Step 1: Create BaseLayout.astro**

```astro
---
// src/layouts/BaseLayout.astro
import Nav from '../components/Nav.astro';
import Footer from '../components/Footer.astro';
import '../styles/global.css';

interface Props {
  title: string;
  description?: string;
}

const { title, description = 'CazzTech — AI for Surgical Robotics' } = Astro.props;
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content={description} />
    <title>{title} | CazzTech</title>
    <link rel="icon" type="image/svg+xml" href="/logo.svg" />
  </head>
  <body class="min-h-screen bg-ct-bg text-ct-text font-sans">
    <Nav />
    <main>
      <slot />
    </main>
    <Footer />
  </body>
</html>
```

- [ ] **Step 2: Create Nav.astro**

```astro
---
// src/components/Nav.astro
const links = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];
---

<nav class="fixed top-0 w-full z-50 backdrop-blur-md bg-ct-bg/80 border-b border-ct-border">
  <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
    <a href="/" class="text-xl font-bold tracking-tight">
      <span class="text-ct-primary">Cazz</span><span class="text-ct-text">Tech</span>
    </a>
    <div class="hidden md:flex gap-8">
      {links.map(link => (
        <a href={link.href} class="text-ct-muted hover:text-ct-text transition-colors text-sm font-medium">
          {link.label}
        </a>
      ))}
      <a href="https://yangcazz.github.io" target="_blank" rel="noopener"
         class="text-ct-muted hover:text-ct-secondary transition-colors text-sm font-medium">
        Blog ↗
      </a>
    </div>
    <!-- Mobile hamburger (simplified) -->
    <button class="md:hidden text-ct-muted" aria-label="Menu">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </button>
  </div>
</nav>
```

- [ ] **Step 3: Create Footer.astro**

```astro
---
// src/components/Footer.astro
---

<footer class="border-t border-ct-border py-8 mt-16">
  <div class="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
    <div class="text-ct-muted text-sm">
      &copy; {new Date().getFullYear()} CazzTech. All rights reserved.
    </div>
    <div class="flex gap-6 text-sm">
      <a href="https://github.com/YangCazz" target="_blank" rel="noopener" class="text-ct-muted hover:text-ct-text transition-colors">GitHub</a>
      <a href="https://yangcazz.github.io" target="_blank" rel="noopener" class="text-ct-muted hover:text-ct-text transition-colors">Blog</a>
      <a href="mailto:yangcazz@qq.com" class="text-ct-muted hover:text-ct-text transition-colors">Email</a>
    </div>
  </div>
</footer>
```

- [ ] **Step 4: Update src/pages/index.astro to use BaseLayout**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="Home">
  <div class="pt-16">
    <h1 class="text-4xl font-bold">CazzTech</h1>
    <p class="text-ct-muted mt-4">Building the Future of Surgical Intelligence</p>
  </div>
</BaseLayout>
```

- [ ] **Step 5: Verify build**

```bash
npm run build
```

Expected: builds without errors. Check `dist/` output exists.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add BaseLayout, Nav, and Footer with Tailwind theme"
```

---

### Task 3: Hero and ProductCard Components

**Files:**
- Create: `src/components/Hero.astro`
- Create: `src/components/ProductCard.astro`
- Create: `src/components/TechBadge.astro`

- [ ] **Step 1: Create Hero.astro**

```astro
---
// src/components/Hero.astro
---

<section class="relative pt-32 pb-20 px-6 overflow-hidden">
  <!-- Grid background -->
  <div class="absolute inset-0 opacity-[0.03]" style="background-image: linear-gradient(var(--color-ct-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-ct-border) 1px, transparent 1px); background-size: 60px 60px;"></div>
  <!-- Gradient overlay -->
  <div class="absolute inset-0 bg-gradient-to-b from-ct-primary/5 via-transparent to-transparent"></div>

  <div class="relative max-w-4xl mx-auto text-center">
    <h1 class="text-5xl md:text-6xl font-extrabold leading-tight">
      Building the Future of<br/>
      <span class="text-transparent bg-clip-text bg-gradient-to-r from-ct-primary to-ct-secondary">Surgical Intelligence</span>
    </h1>
    <p class="mt-6 text-lg text-ct-muted max-w-2xl mx-auto leading-relaxed">
      From medical image segmentation to real-time surgical recognition — full-stack AI capabilities for the next generation of surgical robots.
    </p>
    <div class="mt-10 flex gap-4 justify-center">
      <a href="/products" class="px-6 py-3 bg-ct-primary text-white rounded-lg font-semibold hover:bg-ct-primary/90 transition-colors shadow-lg shadow-ct-primary/20">
        View Products
      </a>
      <a href="https://github.com/YangCazz" target="_blank" rel="noopener"
         class="px-6 py-3 border border-ct-border rounded-lg font-semibold text-ct-text hover:border-ct-primary/50 transition-colors">
        GitHub →
      </a>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Create ProductCard.astro**

```astro
---
// src/components/ProductCard.astro
interface Props {
  title: string;
  description: string;
  category: string;
  status: 'available' | 'development' | 'planned';
  href: string;
  github: string;
}

const { title, description, category, status, href, github } = Astro.props;

const statusColors = {
  available: 'bg-ct-success/10 text-ct-success border-ct-success/20',
  development: 'bg-ct-warning/10 text-ct-warning border-ct-warning/20',
  planned: 'bg-ct-muted/10 text-ct-muted border-ct-muted/20',
};

const statusLabels = {
  available: 'Available',
  development: 'In Development',
  planned: 'Planned',
};
---

<a href={href} class="block group">
  <div class="p-6 rounded-xl bg-ct-card border border-ct-border hover:border-ct-primary/40 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-ct-primary/5 h-full">
    <div class="flex items-center justify-between mb-3">
      <span class="text-xs font-mono text-ct-muted uppercase tracking-wider">{category}</span>
      <span class={`text-xs px-2 py-0.5 rounded-full border ${statusColors[status]}`}>
        {statusLabels[status]}
      </span>
    </div>
    <h3 class="text-lg font-semibold mb-2 group-hover:text-ct-primary transition-colors">{title}</h3>
    <p class="text-sm text-ct-muted leading-relaxed">{description}</p>
    <div class="mt-4 flex items-center gap-2 text-xs text-ct-muted">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
      {github.replace('https://github.com/', '')}
    </div>
  </div>
</a>
```

- [ ] **Step 3: Create TechBadge.astro**

```astro
---
// src/components/TechBadge.astro
const { name } = Astro.props;
---

<span class="px-3 py-1.5 text-xs font-mono rounded-full bg-ct-card border border-ct-border text-ct-muted hover:border-ct-primary/40 hover:text-ct-text transition-colors cursor-default">
  {name}
</span>
```

- [ ] **Step 4: Verify components render**

Temporarily add to `index.astro`:

```astro
<Hero />
<div class="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
  <ProductCard title="CazzKB" description="Private AI knowledge base with hybrid retrieval" category="Platform" status="available" href="/products/cazz-kb" github="https://github.com/YangCazz/CazzKB" />
</div>
<div class="flex gap-2 px-6 py-4 flex-wrap">
  <TechBadge name="PyTorch" />
  <TechBadge name="MONAI" />
</div>
```

Run `npm run dev` and verify visually. Then remove the temporary test code from index.astro.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add Hero, ProductCard, and TechBadge components"
```

---

### Task 4: Product Content (6 Markdown Files)

**Files:**
- Create: `src/content/products/cazz-segmentator.md`
- Create: `src/content/products/cazz-surgery.md`
- Create: `src/content/products/cazz-kb.md`
- Create: `src/content/products/cazz-ai.md`
- Create: `src/content/products/cazz-agent.md`
- Create: `src/content/products/cazz-patent.md`
- Create: `src/content/config.ts`

- [ ] **Step 1: Create src/content/config.ts**

```typescript
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const products = defineCollection({
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    category: z.enum(['Medical AI', 'Platform', 'Tools']),
    status: z.enum(['available', 'development', 'planned']),
    github: z.string().url(),
    order: z.number().default(10),
    techStack: z.array(z.string()).default([]),
  }),
});

export const collections = { products };
```

- [ ] **Step 2: Create product Markdown files (6 total)**

**src/content/products/cazz-segmentator.md:**
```markdown
---
title: CazzSegmentator
tagline: Multi-organ CT segmentation framework unifying CADS, TotalSegmentator, and nnUNet
category: Medical AI
status: available
github: https://github.com/YangCazz/CazzSegmentator
order: 1
techStack: ["PyTorch", "nnUNetv2", "MONAI", "NIfTI", "DICOM", "Python"]
---

## Overview

CazzSegmentator is a multi-model orchestration framework for abdominal/thoracic CT organ segmentation. It unifies three leading segmentation backends — CADS, TotalSegmentator, and custom-trained nnUNet models — into a single CLI and Python API.

## Key Features

- **Unified multi-model scheduling**: One command runs all required models with automatic deduplication and dependency resolution
- **Smart ROI cropping**: Reduces inference volume by 5–30× for secondary targets like lung vessels and kidney tumors
- **Fingerprint caching**: Skip completed models on re-runs; only re-extract structures
- **VRAM management**: Predictor lifecycle with immediate GPU memory release — runs on 12 GB cards
- **Structure-specific post-processing**: Organ (largest connected component), vessel (proximity filtering), tumor (containment constraint)

## Supported Targets

| Organ | Structures |
|-------|-----------|
| Lung | Left/right lung, 5 lobes, pulmonary artery/vein, nodules |
| Kidney | Left/right kidney, renal artery/vein, tumor/cyst |
| Liver | Parenchyma, Couinaud 8 segments, vessels, tumor |
| Gallbladder | Gallbladder (tumor reserved) |

## Output

All outputs are spatially aligned NIfTI files, directly overlayable on original CT scans.
```

**src/content/products/cazz-surgery.md:**
```markdown
---
title: WiseSurgery
tagline: Real-time endoscopic surgical intelligence — bleeding, instruments, foreign objects, and smoke detection
category: Medical AI
status: development
github: https://github.com/YangCazz/WiseSurgery
order: 2
techStack: ["PyTorch", "YOLO", "MobileNet", "PyQt6", "OpenCV", "Python"]
---

## Overview

WiseSurgery is a Windows desktop application for real-time intelligent recognition during endoscopic surgery. It provides simultaneous detection across four critical categories: bleeding points, surgical instruments, foreign objects, and surgical smoke.

## Architecture

- **GUI Layer**: PyQt6-based professional medical UI with video display, control panel, and result visualization
- **Detection Engine**: Multi-model parallel inference with configurable thresholds
- **Models**: YOLO-based detectors for bleeding, instruments, and foreign objects; MobileNet for smoke classification

## Detection Categories

| Category | Model | Description |
|----------|-------|-------------|
| Bleeding | YOLO | Real-time hemorrhage detection and localization |
| Instruments | YOLO | Surgical tool detection and classification |
| Foreign Objects | YOLO | Unexpected object detection in surgical field |
| Smoke | MobileNet | Electrocautery smoke detection for visibility warning |

## Status

Core detection pipeline and PyQt6 interface are implemented. Clinical validation and regulatory clearance are pending.
```

**src/content/products/cazz-kb.md:**
```markdown
---
title: CazzKB
tagline: Private AI knowledge base with semantic search, hybrid retrieval, and multi-model chat
category: Platform
status: available
github: https://github.com/YangCazz/CazzKB
order: 3
techStack: ["Python", "FastAPI", "React", "TypeScript", "ChromaDB", "Ollama", "DeepSeek"]
---

## Overview

CazzKB is a lightweight, self-deployable personal knowledge base system. Upload Markdown documents and converse with your knowledge using natural language. All data stays on your machine — zero cloud dependencies.

## Highlights

- **Semantic chunking**: YAML metadata extraction, code block / table / formula protection, CJK token estimation
- **Hybrid retrieval**: Dense vector + BM25 sparse → RRF fusion → Cross-Encoder reranking
- **Multi-provider LLM**: Registry factory pattern supporting DeepSeek and Anthropic backends with SSE streaming
- **Local embeddings**: Ollama + bge-m3, 1024-dim, zero API cost
- **Professional UI**: DeepSeek-GUI design system, conversation history management, Markdown code highlighting

## Architecture

FastAPI backend with ChromaDB vector store, React + TypeScript + Vite frontend, optional Ollama for local embeddings.
```

**src/content/products/cazz-ai.md:**
```markdown
---
title: CazzAi
tagline: Local-first AI voice assistant with streaming pipeline, barge-in detection, and hybrid knowledge retrieval
category: Platform
status: available
github: https://github.com/YangCazz/CazzAi
order: 4
techStack: ["Python", "faster-whisper", "Silero VAD", "ChromaDB", "FastAPI", "WebSocket", "ESP32"]
---

## Overview

CazzAi is a local-first AI voice assistant featuring a real-time streaming pipeline, barge-in detection, three-tier memory, and hybrid knowledge retrieval. Designed for ESP32 hardware integration as a standalone voice terminal.

## Streaming Pipeline

```
Microphone → VAD (Silero) → ASR (faster-whisper, ~200ms partial)
  → LLM (token streaming) → Sentence Splitter → TTS (edge-tts/ChatTTS) → Speaker
```

All stages run concurrently via `asyncio.Queue`. Barge-in detection continuously monitors for user speech during playback and interrupts the current turn.

## Key Features

- **Turn state machine**: IDLE → WAKING → LISTENING → UNDERSTANDING → THINKING → SPEAKING (with INTERRUPTED transition)
- **Three-tier memory**: L1 (session) → L2 (persistent) → L3 (knowledge base)
- **Hybrid knowledge retrieval**: Vector (ChromaDB) + BM25 (jieba) + Cross-Encoder reranking
- **Multi-LLM support**: DeepSeek, OpenAI, Qwen, Claude via unified OpenAI-compatible client
- **Hardware roadmap**: ESP32-S3 adaptation + 3D enclosure design (Phase 2)

## Interaction Modes

| Mode | Description |
|------|-------------|
| Push-to-Talk | Press Enter to speak, press again to process |
| Continuous | Wake word triggered, silence timeout auto-completes |
| Web UI | Gradio chat interface with TTS playback |
| Server | WebSocket endpoint for hardware clients |
```

**src/content/products/cazz-agent.md:**
```markdown
---
title: CazzAgent
tagline: Reusable multi-agent orchestration framework — Pipeline and Graph engines, tool registry, and self-improving memory
category: Platform
status: available
github: https://github.com/YangCazz/CazzAgent
order: 5
techStack: ["Python", "OpenAI SDK", "Pydantic", "pytest"]
---

## Overview

CazzAgent is a lightweight, reusable multi-agent orchestration library that abstracts patterns from four existing CazzTech projects into a unified framework. It supports both sequential pipelines and graph-based conditional routing, with a built-in self-improving memory system.

## Architecture

```
cazz_agent/
├── types.py        # Agent, Tool, Stage, AgentState, LLMConfig
├── registry.py     # ToolRegistry: register, discover, execute tools
├── llm.py          # LLMProvider, OpenAIProvider, MockProvider
├── runner.py       # AgentRunner: single agent with tool-calling loop
├── memory.py       # SessionMemory + ReflectionLedger
└── orchestrator.py # Pipeline (sequential) + Graph (DAG with routing)
```

## Key Patterns Abstracted

| Pattern | Source | Implementation |
|---------|--------|---------------|
| Tool Registry | CazzAi | `ToolRegistry` |
| Sequential Pipeline | CodePatentSkill | `Pipeline` |
| Graph State Machine | CazzTrading | `Graph` |
| Self-Improving Memory | CazzPatentSkills | `ReflectionLedger` |

## Usage

- **Pipeline**: Define stages with prompt templates; each stage's output feeds the next via `{state_key}` interpolation
- **Graph**: Register nodes with `@graph.node()` decorator; add edges with optional `condition` lambdas for conditional routing
- **Memory**: `ReflectionLedger` persists cross-session learning with severity/effectiveness scoring and domain filtering

## Zero Heavy Dependencies

Only `pydantic` and `openai` at runtime. No LangGraph, no database, no external services required.
```

**src/content/products/cazz-patent.md:**
```markdown
---
title: CazzPatent
tagline: AI-powered patent disclosure agent — 7-stage workflow with self-improving memory and automated diagram generation
category: Tools
status: available
github: https://github.com/YangCazz/CazzPatentSkills
order: 6
techStack: ["Python", "Claude Code Skill", "Playwright", "python-docx", "LaTeX → OMML"]
---

## Overview

CazzPatent is an AI-driven patent disclosure drafting assistant built as a Claude Code Skill. It transforms technical solutions into enterprise-standard patent disclosures with automated technical flowcharts and schematic diagrams, powered by a self-improving agent system.

## 7-Stage Workflow

```
Technical Input → [Material Mining] → [Patent Point Extraction] → [Prior Art Search]
                                                                        ↓
      Final Delivery ← [Document Export] ← [Reflection] ← [Review Iteration] ← [Drafting + Diagrams]
                            ↑                                    ↑
                     Collective Learning Injection            Collective Learning Injection
```

## Key Capabilities

- **Patent point mining**: Three-dimensional analysis (problem / solution / effect) + novelty assessment
- **Prior art search**: Keyword-based retrieval with comparative analysis and risk warnings
- **Disclosure drafting**: Four-chapter structure with content preservation rules and mathematical formula support (170+ LaTeX → OMML symbols)
- **Diagram generation**: Phase A→B→C→D strict process: Mermaid validation → HTML+SVG rendering → PNG export at 3× DPI
- **Self-Improving Agent v1.1**: Cross-proposal rule ledger with dual scoring (confirm_count + effectiveness), four-layer injection governance, three-tier autonomy

## Output

Markdown + Word (.docx) + PDF. DOCX engine supports LaTeX → OMML native equations, CJK typesetting, and relative-path image embedding.
```

- [ ] **Step 3: Install astro content integration (if needed)**

Astro content collections may need `@astrojs/mdx` if we use `.mdx` files. Since we're using plain `.md`, it works out of the box with Astro's built-in content handling.

- [ ] **Step 4: Verify content loads**

Create a test page temporarily:

```astro
---
// src/pages/test-content.astro
import { getCollection } from 'astro:content';
const products = await getCollection('products');
---

<ul>
{products.map(p => <li>{p.data.title}: {p.data.tagline}</li>)}
</ul>
```

Visit `http://localhost:4321/test-content` — should show all 6 products. Delete test page after verification.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add 6 product content files with real descriptions from READMEs"
```

---

### Task 5: Home Page Assembly

**Files:**
- Modify: `src/pages/index.astro`

- [ ] **Step 1: Build the complete home page**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import Hero from '../components/Hero.astro';
import ProductCard from '../components/ProductCard.astro';
import TechBadge from '../components/TechBadge.astro';
import { getCollection } from 'astro:content';

const products = (await getCollection('products'))
  .sort((a, b) => a.data.order - b.data.order);

const technologies = [
  'PyTorch', 'MONAI', 'nnUNet', 'YOLO', 'OpenCV',
  'FastAPI', 'React', 'TypeScript', 'ChromaDB', 'Ollama',
  'LangGraph', 'Pydantic', 'Docker', 'GitHub Actions',
  'ESP32', 'WebSocket', 'NIfTI', 'DICOM',
];
---

<BaseLayout title="Home" description="CazzTech — AI for Surgical Robotics. Full-stack AI capabilities from medical imaging to surgical intelligence.">
  <Hero />

  <!-- Product Section -->
  <section class="max-w-6xl mx-auto px-6 py-16">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold mb-3">Product Matrix</h2>
      <p class="text-ct-muted max-w-xl mx-auto">
        From medical imaging to multi-agent orchestration — six products spanning the full AI stack.
      </p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(product => (
        <ProductCard
          title={product.data.title}
          description={product.data.tagline}
          category={product.data.category}
          status={product.data.status}
          href={`/products/${product.id}`}
          github={product.data.github}
        />
      ))}
    </div>
  </section>

  <!-- Tech Stack Section -->
  <section class="max-w-6xl mx-auto px-6 py-16 border-t border-ct-border">
    <div class="text-center mb-10">
      <h2 class="text-2xl font-bold mb-3">Technology Stack</h2>
      <p class="text-ct-muted">The core technologies powering CazzTech products.</p>
    </div>
    <div class="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
      {technologies.map(tech => <TechBadge name={tech} />)}
    </div>
  </section>

  <!-- CTA Section -->
  <section class="max-w-4xl mx-auto px-6 py-16 text-center border-t border-ct-border">
    <h2 class="text-2xl font-bold mb-4">Interested in Collaboration?</h2>
    <p class="text-ct-muted mb-8 max-w-lg mx-auto">
      Whether you're a hospital, research institution, or technology partner — we'd love to discuss how CazzTech can help.
    </p>
    <div class="flex gap-4 justify-center">
      <a href="/contact" class="px-6 py-3 bg-ct-secondary text-white rounded-lg font-semibold hover:bg-ct-secondary/90 transition-colors">
        Get in Touch
      </a>
      <a href="https://github.com/YangCazz" target="_blank" rel="noopener"
         class="px-6 py-3 border border-ct-border rounded-lg font-semibold text-ct-text hover:border-ct-secondary/50 transition-colors">
        Explore GitHub →
      </a>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 2: Verify build**

```bash
npm run build
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: assemble home page with Hero, product grid, tech stack, and CTA"
```

---

### Task 6: Products Pages (Index + Detail)

**Files:**
- Create: `src/pages/products/index.astro`
- Create: `src/pages/products/[slug].astro`

- [ ] **Step 1: Create products index page**

```astro
---
// src/pages/products/index.astro
import BaseLayout from '../../layouts/BaseLayout.astro';
import ProductCard from '../../components/ProductCard.astro';
import { getCollection } from 'astro:content';

const products = (await getCollection('products'))
  .sort((a, b) => a.data.order - b.data.order);
---

<BaseLayout title="Products" description="CazzTech product suite — AI for surgical robotics and beyond.">
  <section class="pt-24 pb-16 px-6 max-w-6xl mx-auto">
    <div class="text-center mb-12">
      <h1 class="text-4xl font-bold mb-3">Products</h1>
      <p class="text-ct-muted max-w-xl mx-auto">
        Six products spanning medical AI, platform infrastructure, and developer tools.
      </p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(product => (
        <ProductCard
          title={product.data.title}
          description={product.data.tagline}
          category={product.data.category}
          status={product.data.status}
          href={`/products/${product.id}`}
          github={product.data.github}
        />
      ))}
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 2: Create product detail page (dynamic route)**

```astro
---
// src/pages/products/[slug].astro
import BaseLayout from '../../layouts/BaseLayout.astro';
import TechBadge from '../../components/TechBadge.astro';
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const products = await getCollection('products');
  return products.map(p => ({ params: { slug: p.id } }));
}

const { slug } = Astro.params;
const products = await getCollection('products');
const product = products.find(p => p.id === slug);

if (!product) {
  return Astro.redirect('/404');
}

const { Content } = await product.render();

const statusDisplay = {
  available: { label: 'Available', class: 'text-ct-success' },
  development: { label: 'In Development', class: 'text-ct-warning' },
  planned: { label: 'Planned', class: 'text-ct-muted' },
};
---

<BaseLayout title={product.data.title} description={product.data.tagline}>
  <article class="pt-24 pb-16 px-6 max-w-3xl mx-auto">
    <!-- Header -->
    <div class="mb-8">
      <div class="flex items-center gap-3 mb-4">
        <span class="text-xs font-mono text-ct-muted uppercase tracking-wider">{product.data.category}</span>
        <span class={`text-xs font-semibold ${statusDisplay[product.data.status].class}`}>
          {statusDisplay[product.data.status].label}
        </span>
      </div>
      <h1 class="text-4xl font-bold mb-3">{product.data.title}</h1>
      <p class="text-lg text-ct-muted">{product.data.tagline}</p>
    </div>

    <!-- GitHub link -->
    <div class="mb-10">
      <a href={product.data.github} target="_blank" rel="noopener"
         class="inline-flex items-center gap-2 px-4 py-2 bg-ct-card border border-ct-border rounded-lg text-sm hover:border-ct-primary/40 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
        View on GitHub
      </a>
    </div>

    <!-- Tech stack -->
    {product.data.techStack.length > 0 && (
      <div class="flex flex-wrap gap-2 mb-10">
        {product.data.techStack.map(tech => <TechBadge name={tech} />)}
      </div>
    )}

    <!-- Markdown content -->
    <div class="prose prose-invert max-w-none
      prose-headings:text-ct-text prose-headings:font-semibold
      prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
      prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
      prose-p:text-ct-muted prose-p:leading-relaxed
      prose-strong:text-ct-text
      prose-code:font-mono prose-code:text-ct-primary prose-code:bg-ct-card prose-code:px-1 prose-code:py-0.5 prose-code:rounded
      prose-table:border-ct-border prose-th:border-ct-border prose-td:border-ct-border
      prose-th:bg-ct-card prose-th:text-ct-text prose-th:px-3 prose-th:py-2 prose-th:text-sm
      prose-td:px-3 prose-td:py-2 prose-td:text-sm prose-td:text-ct-muted
      prose-li:text-ct-muted">
      <Content />
    </div>

    <!-- Back link -->
    <div class="mt-16 pt-8 border-t border-ct-border">
      <a href="/products" class="text-ct-muted hover:text-ct-text transition-colors text-sm">
        ← Back to all products
      </a>
    </div>
  </article>
</BaseLayout>
```

- [ ] **Step 3: Verify routes**

```bash
npm run build
```

Check that dist/products/ contains all 6 product pages and the index.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add products index and dynamic detail pages with Markdown content"
```

---

### Task 7: About and Contact Pages

**Files:**
- Create: `src/pages/about.astro`
- Create: `src/pages/contact.astro`

- [ ] **Step 1: Create about.astro**

```astro
---
// src/pages/about.astro
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="About" description="About CazzTech — our mission, team, and technology philosophy.">
  <section class="pt-24 pb-16 px-6 max-w-3xl mx-auto">
    <h1 class="text-4xl font-bold mb-8">About CazzTech</h1>

    <div class="space-y-6 text-ct-muted leading-relaxed">
      <p class="text-lg text-ct-text font-medium">
        CazzTech builds intelligent perception systems for the next generation of surgical robots.
      </p>

      <h2 class="text-2xl font-semibold text-ct-text mt-12 mb-4">Our Mission</h2>
      <p>
        We believe the future of surgery lies at the intersection of computer vision, deep learning, and robotics.
        Our mission is to make surgical intelligence accessible — from preoperative planning to intraoperative
        guidance, from medical image segmentation to real-time instrument recognition.
      </p>
      <p>
        Every product we build is open-source at its core. We believe transparency accelerates innovation
        in medical technology, where safety and reliability are paramount.
      </p>

      <h2 class="text-2xl font-semibold text-ct-text mt-12 mb-4">Founder</h2>
      <div class="p-6 rounded-xl bg-ct-card border border-ct-border">
        <h3 class="text-xl font-semibold text-ct-text mb-2">YangCazz (Yang Qianjun)</h3>
        <p class="text-sm text-ct-muted mb-4">Medical Robotics Algorithm Engineer</p>
        <p class="text-sm">
          Research focus: graph neural networks for medical image analysis, surgical scene understanding,
          self-supervised learning on 3D medical data, and vision-language models for surgical workflows.
        </p>
        <div class="flex gap-4 mt-4 text-sm">
          <a href="https://yangcazz.github.io" target="_blank" rel="noopener" class="text-ct-primary hover:underline">Blog</a>
          <a href="https://github.com/YangCazz" target="_blank" rel="noopener" class="text-ct-primary hover:underline">GitHub</a>
          <a href="https://www.linkedin.com/in/YangCazz" target="_blank" rel="noopener" class="text-ct-primary hover:underline">LinkedIn</a>
        </div>
      </div>

      <h2 class="text-2xl font-semibold text-ct-text mt-12 mb-4">Technology Philosophy</h2>
      <ul class="space-y-3 list-disc pl-5">
        <li><strong class="text-ct-text">Local-first, privacy-respecting</strong> — AI that works on your machine, not someone else's cloud.</li>
        <li><strong class="text-ct-text">Modular, composable architecture</strong> — Curate, learn, modularize, evolve. Every capability is a reusable module.</li>
        <li><strong class="text-ct-text">Open-source as a commitment</strong> — Not just publishing code, but building a community around shared infrastructure for surgical AI.</li>
        <li><strong class="text-ct-text">Deep vertical + broad horizontal</strong> — Deep expertise in medical imaging and surgical robotics, powered by a broad platform of reusable AI infrastructure.</li>
      </ul>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 2: Create contact.astro**

```astro
---
// src/pages/contact.astro
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="Contact" description="Get in touch with CazzTech.">
  <section class="pt-24 pb-16 px-6 max-w-3xl mx-auto text-center">
    <h1 class="text-4xl font-bold mb-4">Get in Touch</h1>
    <p class="text-ct-muted mb-12 max-w-lg mx-auto">
      Interested in our products, collaboration opportunities, or just want to say hello? Reach out through any of these channels.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <a href="mailto:yangcazz@qq.com" class="p-8 rounded-xl bg-ct-card border border-ct-border hover:border-ct-primary/40 transition-all group">
        <div class="text-3xl mb-4">📧</div>
        <h3 class="font-semibold mb-2 group-hover:text-ct-primary transition-colors">Email</h3>
        <p class="text-sm text-ct-muted">yangcazz@qq.com</p>
      </a>

      <a href="https://github.com/YangCazz" target="_blank" rel="noopener" class="p-8 rounded-xl bg-ct-card border border-ct-border hover:border-ct-primary/40 transition-all group">
        <div class="text-3xl mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#e2e8f0" class="mx-auto"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
        </div>
        <h3 class="font-semibold mb-2 group-hover:text-ct-primary transition-colors">GitHub</h3>
        <p class="text-sm text-ct-muted">YangCazz</p>
      </a>

      <a href="https://www.linkedin.com/in/YangCazz" target="_blank" rel="noopener" class="p-8 rounded-xl bg-ct-card border border-ct-border hover:border-ct-primary/40 transition-all group">
        <div class="text-3xl mb-4">🔗</div>
        <h3 class="font-semibold mb-2 group-hover:text-ct-primary transition-colors">LinkedIn</h3>
        <p class="text-sm text-ct-muted">YangCazz</p>
      </a>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 3: Verify build**

```bash
npm run build
```

Expected: about.html and contact.html in dist/. All pages render correctly.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add About and Contact pages"
```

---

### Task 8: Polish — SEO, favicon, responsive, deploy config

**Files:**
- Create: `public/logo.svg`
- Create: `vercel.json`
- Modify: `src/pages/index.astro` (SEO tags)
- Modify: `src/layouts/BaseLayout.astro` (OG tags)

- [ ] **Step 1: Create logo.svg**

```svg
<!-- public/logo.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 50" width="200" height="50">
  <text x="10" y="35" font-family="Inter, sans-serif" font-size="28" font-weight="800" fill="#3b82f6">Cazz</text>
  <text x="85" y="35" font-family="Inter, sans-serif" font-size="28" font-weight="600" fill="#e2e8f0">Tech</text>
</svg>
```

- [ ] **Step 2: Create vercel.json**

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "astro"
}
```

- [ ] **Step 3: Update BaseLayout with OG tags**

Add these meta tags inside `<head>` of `BaseLayout.astro`:

```astro
<meta property="og:title" content={`${title} | CazzTech`} />
<meta property="og:description" content={description} />
<meta property="og:type" content="website" />
<meta property="og:image" content="/og-image.png" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={`${title} | CazzTech`} />
<meta name="twitter:description" content={description} />
```

- [ ] **Step 4: Verify full build and preview**

```bash
npm run build && npm run preview
```

Open http://localhost:4321 and check all pages render correctly. Verify mobile responsiveness in browser DevTools (768px breakpoint).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add logo, SEO tags, Vercel config, and polish"
```

---

## Verification Checklist

- [ ] `npm run build` succeeds (no errors)
- [ ] `npm run preview` shows all 8 pages
- [ ] Home page: Hero, 6 product cards, tech stack, CTA
- [ ] Products index: 6 cards grid
- [ ] Each product detail: header, tech badges, Markdown content, GitHub link
- [ ] About page: mission, founder, philosophy
- [ ] Contact page: email, GitHub, LinkedIn links
- [ ] Mobile responsive (check DevTools at 375px and 768px)
- [ ] Dark theme consistent across all pages
- [ ] Nav links working (including Blog ↗ external link)
- [ ] Footer links working
