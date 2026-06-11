---
title: CazzAgent
tagline: 可复用的多 Agent 编排框架 — Pipeline 与 Graph 双引擎、工具注册表、自我进化记忆
category: Platform
domain: platform
status: available
github: https://github.com/YangCazz/CazzAgent
order: 5
techStack: ["Python", "OpenAI SDK", "Pydantic", "pytest"]
---

## 为什么重要

每个 CazzTech 产品——CazzAi、CazzPatent、CazzTrading——都独立重新实现了 agent 编排：工具调用循环、流水线执行、记忆管理、状态机。这种碎片化使每个产品更难构建和维护。CazzAgent 将这些通用模式提取为一个轻量级库，任何 Python 项目都可以直接使用。

## 它是什么

CazzAgent 是一个可复用的多 Agent 编排框架。它提供两种执行引擎（顺序 Pipeline 和条件 DAG Graph）、可插拔工具注册表、文件持久化会话记忆，以及自我进化的反思账本。运行时零重型依赖——仅 pydantic 和 openai。

## 技术架构

```
┌──────────────────────────────────────────────────┐
│                  CazzAgent Core                    │
│                                                    │
│  types.py        Agent、Tool、Stage、AgentState、   │
│                  LLMConfig                         │
│                                                    │
│  registry.py     ToolRegistry：注册（名称、函数、描述）、│
│                  发现、执行                          │
│                                                    │
│  llm.py          LLMProvider（抽象）、                │
│                  OpenAIProvider、MockProvider        │
│                                                    │
│  runner.py       AgentRunner：工具调用循环，           │
│                  可配置最大迭代次数                   │
│                                                    │
│  memory.py       SessionMemory（内存 + 文件持久化）、   │
│                  ReflectionLedger                   │
│                                                    │
│  orchestrator.py ┌─────────────────────────────┐   │
│                  │ Pipeline：顺序阶段             │   │
│                  │ Graph：DAG + 条件路由（按状态）  │   │
│                  └─────────────────────────────┘   │
└──────────────────────────────────────────────────┘
```

## 核心特性

- **双编排引擎** — Pipeline 用于线性工作流（A → B → C），Graph 用于带条件路由的复杂 DAG。两者共享相同的 AgentRunner 和 ToolRegistry。
- **可插拔工具注册表** — 将任意 Python 函数注册为工具（附名称和描述）。LLM 通过标准 tool-calling 协议自动发现和调用工具。
- **带持久化的会话记忆** — SessionMemory 在内存中保存对话上下文，并同步到磁盘。进程重启后仍可恢复。
- **反思账本** — 自我进化记忆模式：每次任务完成后，Agent 写一条反思（什么有效、什么无效、下次尝试什么）。未来运行会将相关反思注入系统提示。
- **MockProvider 测试支持** — 内置 mock LLM 提供者返回确定性响应。无需 API 调用即可编写 agent 测试。
- **零重型依赖** — 运行时依赖：pydantic（验证）和 openai（LLM 客户端）。无 LangChain，无 LangGraph。

## 关键模式（提取自 CazzTech 产品）

| 模式 | 来源产品 | CazzAgent 模块 |
|------|---------|---------------|
| 工具注册表 | CazzAi 语音管线 | `registry.py` |
| 顺序 Pipeline | CazzPatent 7 阶段工作流 | `Pipeline`（orchestrator.py） |
| 图状态机 | CazzTrading 多 Agent 投研 | `Graph`（orchestrator.py） |
| 自我进化记忆 | CazzPatentSkills 跨提案账本 | `ReflectionLedger`（memory.py） |

## 关键指标

| 指标 | 数值 |
|------|------|
| 测试覆盖 | 52 个测试用例 |
| 运行时依赖 | 2（pydantic, openai） |
| 执行引擎 | 2（Pipeline, Graph） |
| 记忆后端 | 2（内存, 文件持久化） |
| LLM 提供者 | 2（OpenAI, Mock） |

## 适用场景

- **构建自定义 AI Agent** — 导入 CazzAgent，注册工具，配置 LLM，用不到 30 行 Python 代码运行 agent 循环。
- **编排多步骤工作流** — 定义一个 Pipeline，每个阶段有独立的 agent 和工具。阶段间自动传递状态。
- **复杂决策图** — 用 Graph 建模多分支工作流（如带条件审阅循环的专利撰写），支持条件路由。
- **测试 Agent 行为** — 使用 MockProvider 为 agent 逻辑编写确定性单元测试，无需缓慢或昂贵的 LLM API 调用。

## 相关解决方案

- [AI 专利与文档自动化 →](/cn/solutions/patent-automation)
