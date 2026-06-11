---
title: CazzAgent
tagline: Reusable multi-agent orchestration framework — Pipeline and Graph engines, tool registry, and self-improving memory
category: Platform
domain: platform
status: available
github: https://github.com/YangCazz/CazzAgent
order: 5
techStack: ["Python", "OpenAI SDK", "Pydantic", "pytest"]
---

CazzAgent is a lightweight, reusable multi-agent orchestration library that abstracts patterns from existing CazzTech projects into a unified framework.

## Architecture

- **types.py** — Agent, Tool, Stage, AgentState, LLMConfig
- **registry.py** — ToolRegistry: register, discover, execute tools
- **llm.py** — LLMProvider, OpenAIProvider, MockProvider
- **runner.py** — AgentRunner with tool-calling loop
- **memory.py** — SessionMemory + ReflectionLedger (file-backed)
- **orchestrator.py** — Pipeline (sequential) + Graph (DAG with conditional routing)

## Key Patterns

| Pattern | Source | Implementation |
|---------|--------|---------------|
| Tool Registry | CazzAi | ToolRegistry |
| Sequential Pipeline | CodePatentSkill | Pipeline |
| Graph State Machine | CazzTrading | Graph |
| Self-Improving Memory | CazzPatentSkills | ReflectionLedger |

Zero heavy dependencies. Only pydantic and openai at runtime.
