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

CazzAgent 是轻量级、可复用的多 Agent 编排库,把现有 CazzTech 项目中的模式抽象为统一框架。

## 架构

- **types.py** — Agent、Tool、Stage、AgentState、LLMConfig
- **registry.py** — ToolRegistry: 工具注册、发现、执行
- **llm.py** — LLMProvider、OpenAIProvider、MockProvider
- **runner.py** — 带 tool-calling 循环的 AgentRunner
- **memory.py** — SessionMemory + ReflectionLedger(文件持久化)
- **orchestrator.py** — Pipeline(顺序)+ Graph(DAG + 条件路由)

## 关键模式

| 模式 | 来源 | 实现 |
|------|------|------|
| 工具注册表 | CazzAi | ToolRegistry |
| 顺序 Pipeline | CodePatentSkill | Pipeline |
| 图状态机 | CazzTrading | Graph |
| 自我进化记忆 | CazzPatentSkills | ReflectionLedger |

零重型依赖。运行时仅依赖 pydantic 和 openai。
