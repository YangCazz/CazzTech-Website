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

CazzKB is a lightweight, self-deployable personal knowledge base system. Upload Markdown documents and converse with your knowledge using natural language. All data stays on your machine.

## Highlights

- **Semantic chunking**: YAML metadata extraction, code/formula protection, CJK token estimation
- **Hybrid retrieval**: Dense vector + BM25 sparse -> RRF fusion -> Cross-Encoder reranking
- **Multi-provider LLM**: DeepSeek and Anthropic backends with SSE streaming
- **Local embeddings**: Ollama + bge-m3, 1024-dim, zero API cost
- **Professional UI**: DeepSeek-GUI design system, conversation history, Markdown code highlighting

FastAPI backend with ChromaDB, React + TypeScript + Vite frontend, optional Ollama for local embeddings.
