---
title: CazzKB
tagline: 私有知识库 — 混合检索 + 多模型路由 + 完整 Web UI
category: Platform
domain: platform
status: available
github: https://github.com/YangCazz/CazzKB
order: 3
techStack: ["FastAPI", "React", "TypeScript", "ChromaDB", "Ollama"]
---

CazzKB 是一个私有知识库系统,提供文档摄取、混合检索和多模型路由的完整解决方案。

## 核心能力

- **多格式摄取**: PDF / Markdown / HTML / DOCX / 网页爬取
- **混合检索**: 向量相似度 + BM25 + 重排 (Cross-Encoder)
- **多模型路由**: 本地 Ollama + DeepSeek / OpenAI 云端,按任务智能选择
- **Web UI**: React + TypeScript 完整界面,支持会话/对比/导出
- **可观测**: 每次调用记录 token 用量、延迟、模型路由决策
