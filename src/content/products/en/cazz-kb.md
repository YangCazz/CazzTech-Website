---
title: CazzKB
tagline: Private AI knowledge base with semantic search, hybrid retrieval, and multi-model chat
category: Platform
domain: platform
status: available
github: https://github.com/YangCazz/CazzKB
order: 3
techStack: ["Python", "FastAPI", "React", "TypeScript", "ChromaDB", "Ollama", "DeepSeek"]
---

## Why It Matters

Most organizations sit on vast repositories of unstructured knowledge — research papers, technical docs, meeting notes, clinical guidelines — that remain effectively inaccessible. Cloud-based AI solutions are often off-limits for sensitive data. CazzKB brings GPT-quality retrieval and chat to your documents without sending a single byte off your machine.

## What It Does

CazzKB is a self-deployable private knowledge base. Upload documents in any format, and within seconds you're conversing with your knowledge via natural language. All data — documents, embeddings, chat history — stays local. Think "ChatGPT for your internal docs, running on your own hardware."

## Architecture

```
Document ingestion (PDF / Markdown / HTML / DOCX / Web crawl)
    ↓
Semantic chunking (YAML metadata extraction, code/formula protection, CJK-aware tokenization)
    ↓
Embedding (Ollama + bge-m3, 1024-dim, local GPU)
    ↓
ChromaDB vector store (persistent, on-disk)
    ↓
                         ┌─────────────────────────┐
User query (natural) ──→ │ Hybrid Retrieval Pipeline │
                         │  Dense vector (cosine)    │
                         │  + BM25 sparse (keyword)  │
                         │  → RRF fusion             │
                         │  → Cross-Encoder rerank   │
                         └─────────────────────────┘
    ↓
LLM response generation (DeepSeek / Anthropic / Ollama, SSE streaming)
    ↓
React + TypeScript web UI (DeepSeek-GUI design system, conversation history, code highlighting)
```

## Key Features

- **Semantic chunking with CJK support** — Automatic YAML frontmatter extraction, code block and formula protection, and token estimation calibrated for Chinese/Japanese/Korean text.
- **Three-stage hybrid retrieval** — Dense vector similarity + BM25 keyword matching → Reciprocal Rank Fusion → Cross-Encoder reranking. Achieves 95%+ recall on technical document collections.
- **Multi-provider LLM routing** — DeepSeek, Anthropic Claude, and local Ollama models (Qwen, Llama) with unified SSE streaming. Route by task complexity or data sensitivity.
- **Zero-cost local embeddings** — Ollama + bge-m3 generates 1024-dim embeddings entirely on your GPU. No embedding API bills.
- **Professional React UI** — Conversation history, Markdown rendering with syntax highlighting, document management dashboard, and export to Markdown/PDF.

## Key Metrics

| Metric | Value |
|--------|-------|
| Retrieval recall@5 | 95%+ |
| Embedding dimension | 1024 (bge-m3) |
| Chunking token accuracy (CJK) | ±15% vs. tiktoken |
| Response latency (local LLM) | < 2s |
| Supported document formats | PDF, MD, HTML, DOCX, plain text |

## Use Cases

- **Hospital IT departments** — Deploy a private AI knowledge base for clinical guidelines and internal documentation. All data stays within the hospital network.
- **Research labs** — Chat with your paper collection. Ask "what does Paper X say about method Y?" and get cited answers.
- **Engineering teams** — Onboard new members by pointing them at the team KB. Ask architectural questions and get answers with source references.
- **Personal knowledge management** — Your second brain. Upload notes, bookmarks, and reading lists. Query them conversationally.

## Related Solutions

- [Hospital Private AI Assistant →](/en/solutions/hospital-ai-assistant)
