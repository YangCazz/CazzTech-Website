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

## 为什么重要

大多数组织坐拥海量非结构化知识——研究论文、技术文档、会议记录、临床指南——但这些知识实际上无法被检索利用。对于敏感数据，云端 AI 方案往往不被允许。CazzKB 将 GPT 级别的检索和对话能力带给你的文档，且不向外发送任何数据。

## 它是什么

CazzKB 是一个可自行部署的私有知识库系统。上传任意格式的文档，几秒内即可用自然语言与你的知识进行对话。所有数据——文档、嵌入向量、聊天记录——都留在本地。可以理解为"运行在你自己硬件上的、面向内部文档的 ChatGPT"。

## 技术架构

```
文档摄入（PDF / Markdown / HTML / DOCX / 网页爬取）
    ↓
语义分块（YAML 元数据提取、代码/公式保护、中日韩 token 感知）
    ↓
嵌入向量化（Ollama + bge-m3，1024 维，本地 GPU）
    ↓
ChromaDB 向量库（持久化，磁盘存储）
    ↓
                         ┌─────────────────────────┐
用户查询（自然语言） ────→ │       混合检索管线        │
                         │  稠密向量（余弦相似度）    │
                         │  + BM25 稀疏（关键词）     │
                         │  → RRF 融合               │
                         │  → Cross-Encoder 重排序   │
                         └─────────────────────────┘
    ↓
LLM 回复生成（本地 Ollama / 云端 DeepSeek / Anthropic，SSE 流式）
    ↓
React + TypeScript Web UI（对话历史、代码高亮、文档管理）
```

## 核心特性

- **中日韩感知的语义分块** — 自动提取 YAML 元数据，保护代码块和公式，针对中日韩文本校准 token 估算。
- **三阶段混合检索** — 稠密向量相似度 + BM25 关键词匹配 → RRF 融合 → Cross-Encoder 重排序。在技术文档集合上实现 95%+ 召回率。
- **多模型路由** — 本地 Ollama（Qwen、Llama）+ 云端 DeepSeek / OpenAI 统一接口。按任务复杂度或数据敏感性智能选择模型。
- **零成本本地嵌入** — Ollama + bge-m3 完全在你的 GPU 上生成 1024 维嵌入向量，无嵌入 API 费用。
- **完整 Web UI** — React + TypeScript 构建的专业界面：对话历史、Markdown 渲染+语法高亮、文档管理面板、会话对比、Markdown/PDF 导出。
- **可观测性** — 每次调用记录 token 用量、延迟、模型路由决策，方便成本和性能追踪。

## 关键指标

| 指标 | 数值 |
|------|------|
| 检索 recall@5 | 95%+ |
| 嵌入维度 | 1024（bge-m3） |
| 分块 token 精度（CJK） | ±15%（相对 tiktoken） |
| 响应延迟（本地 LLM） | < 2 秒 |
| 支持文档格式 | PDF、MD、HTML、DOCX、纯文本 |

## 适用场景

- **医院信息科** — 部署私有 AI 知识库，服务于临床指南和内部文档。所有数据不出院内网络。
- **研究实验室** — 与论文集合对话。提问"论文 X 对方法 Y 说了什么？"并获取带引用的答案。
- **工程团队** — 通过团队知识库加速新人上手。提出架构问题，获得带源引用的回复。
- **个人知识管理** — 你的第二大脑。上传笔记、书签和阅读清单。用对话方式检索。

## 相关解决方案

- [医院私域 AI 助手 →](/cn/solutions/hospital-ai-assistant)
