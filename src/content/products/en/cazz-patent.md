---
title: CazzPatent
tagline: AI-powered patent disclosure agent — 7-stage workflow with self-improving memory and automated diagram generation
category: Tools
domain: tools
status: available
github: https://github.com/YangCazz/CazzPatentSkills
order: 6
techStack: ["Python", "Claude Code Skill", "Playwright", "python-docx", "LaTeX"]
---

## Why It Matters

A single patent disclosure typically takes 1–2 weeks of back-and-forth between inventor and patent agent: translating technical concepts into legal language, searching prior art, designing claim scope, drafting figures. For hospital departments and research labs producing innovations at scale, this is a major bottleneck. CazzPatent compresses the cycle to under 30 minutes for a complete first draft.

## What It Does

CazzPatent is an AI-driven patent disclosure drafting system built as a Claude Code Skill. Given a technical idea, it runs a 7-stage workflow — from requirement clarification through prior art search to formatted document export — producing a submission-ready patent disclosure with automated diagrams, structured claims, and a self-improving quality ledger.

## Architecture (7-Stage Workflow)

```
Stage 1: Requirement Clarification
  Dialogue with inventor to define the inventive concept, technical field, and key differentiators

Stage 2: Material Mining
  Extract technical details from provided docs, code repos, and research notes

Stage 3: Patent Point Extraction
  Three-dimensional analysis: Problem → Solution → Technical Effect

Stage 4: Prior Art Search
  Keyword retrieval + comparative analysis against existing patents and papers

Stage 5: Drafting + Diagram Generation
  Four-chapter disclosure structure:
    Chapter 1: Technical Field & Background
    Chapter 2: Invention Content (detailed description)
    Chapter 3: Claims (independent + dependent)
    Chapter 4: Figures & Brief Description
  Diagrams: Mermaid → HTML+SVG → Playwright screenshot → PNG at 3× DPI

Stage 6: Review & Iteration
  AI self-review against patent quality checklist, inventor feedback loop

Stage 7: Document Export
  Markdown → Word (.docx) with CJK typesetting → PDF with 170+ LaTeX → OMML symbols
```

## Key Features

- **Patent point mining** — Three-dimensional analysis extracts the inventive concept across problem, solution, and technical effect axes. Produces structured claim trees.
- **Automated diagram generation** — Phase A-B-C-D pipeline: describe in text → generate Mermaid diagram → render to HTML+SVG → capture at 3× DPI via Playwright. No manual diagramming required.
- **Prior art comparative analysis** — Searches patent databases and academic literature, produces a structured comparison table showing how the invention differs from each reference.
- **Self-improving agent** — Cross-proposal Reflection Ledger records what worked and what didn't across all patent drafts. Four-layer injection governance controls which reflections enter future system prompts.
- **Dual format export** — Markdown for version control and collaboration, Word (.docx) for patent agent submission, PDF with full CJK typesetting for Chinese patent offices.

## Key Metrics

| Metric | Value |
|--------|-------|
| Workflow stages | 7 |
| First draft generation | < 30 minutes |
| Diagram DPI | 3× (crisp at print) |
| Supported symbol set | 170+ LaTeX → OMML (CJK math) |
| Export formats | MD, DOCX, PDF |
| Governance layers | 4 (reflection injection control) |

## Use Cases

- **Hospital tech transfer offices** — Convert clinical innovations into patent disclosures in hours instead of weeks. Local-first architecture keeps sensitive medical IP on-premise.
- **Medical device startups** — File provisional patents rapidly during product development. Protect IP before publishing or fundraising.
- **Academic research groups** — Transform papers and thesis chapters into patent disclosures. Bridge the gap between publication and IP protection.
- **Independent inventors** — Draft professional-quality disclosures without hiring a patent agent for the initial draft. Review-ready output for agent validation.

## Related Solutions

- [AI Patent & Document Automation →](/en/solutions/patent-automation)
