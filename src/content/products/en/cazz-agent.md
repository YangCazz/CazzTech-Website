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

## Why It Matters

Every CazzTech product — CazzAi, CazzPatent, CazzTrading — independently re-implemented agent orchestration: tool calling loops, pipeline execution, memory management, state machines. This fragmentation made each product harder to build and maintain. CazzAgent extracts the common patterns into a single, lightweight library that any Python project can use.

## What It Does

CazzAgent is a reusable multi-agent orchestration framework. It provides two execution engines (sequential Pipeline and conditional DAG Graph), a pluggable tool registry, file-backed session memory, and a self-improving reflection ledger. Zero heavy dependencies — only pydantic and openai at runtime.

## Architecture

```mermaid
flowchart TB
    subgraph Core["CazzAgent Core"]
        A["📐 types.py<br/>Agent · Tool · Stage · State"]
        B["🔧 registry.py<br/>ToolRegistry: Register · Discover · Execute"]
        C["🤖 llm.py<br/>OpenAIProvider · MockProvider"]
        D["🏃 runner.py<br/>AgentRunner: Tool-Calling Loop"]
        E["🧠 memory.py<br/>SessionMemory · ReflectionLedger"]
    end
    F["🚀 orchestrator.py"]
    F --> G["⛓️ Pipeline<br/>Sequential Stages<br/>A → B → C"]
    F --> H["🕸️ Graph<br/>DAG + Conditional Routing<br/>State-Based Transitions"]
    Core --> F
    I["👤 User Code"] --> Core
    G --> J["✅ Output"]
    H --> J
```

## Key Features

- **Dual orchestration engines** — Pipeline for linear workflows (A → B → C), Graph for complex DAGs with conditional routing. Both share the same AgentRunner and ToolRegistry.
- **Pluggable tool registry** — Register any Python function as a tool with a name and description. The LLM discovers and calls tools automatically via the standard tool-calling protocol.
- **Session memory with persistence** — SessionMemory holds conversation context in memory and syncs to disk. Survives process restarts.
- **Reflection ledger** — Self-improving memory pattern: after each task, the agent writes a reflection (what worked, what didn't, what to try next). Future runs inject relevant reflections into the system prompt.
- **MockProvider for testing** — Built-in mock LLM provider returns deterministic responses. Write agent tests without API calls.
- **Zero heavy deps** — Runtime dependencies: pydantic (validation) and openai (LLM client). No LangChain, no LangGraph.

## Key Patterns (extracted from CazzTech products)

| Pattern | Source Product | CazzAgent Module |
|---------|---------------|-----------------|
| Tool Registry | CazzAi voice pipeline | `registry.py` |
| Sequential Pipeline | CazzPatent 7-stage workflow | `Pipeline` in `orchestrator.py` |
| Graph State Machine | CazzTrading multi-agent research | `Graph` in `orchestrator.py` |
| Self-Improving Memory | CazzPatentSkills cross-proposal ledger | `ReflectionLedger` in `memory.py` |

## Key Metrics

| Metric | Value |
|--------|-------|
| Test coverage | 52 tests |
| Runtime dependencies | 2 (pydantic, openai) |
| Execution engines | 2 (Pipeline, Graph) |
| Memory backends | 2 (in-memory, file-backed) |
| LLM providers | 2 (OpenAI, Mock) |

## Use Cases

- **Build a custom AI agent** — Import CazzAgent, register your tools, configure an LLM, and run an agent loop in under 30 lines of Python.
- **Orchestrate multi-step workflows** — Define a Pipeline of stages, each with its own agent and tools. Pass state between stages automatically.
- **Complex decision graphs** — Model a multi-branch workflow (e.g., patent drafting with conditional review loops) as a Graph with conditional routing.
- **Test agent behavior** — Use MockProvider to write deterministic unit tests for agent logic without slow or expensive LLM API calls.

## Related Solutions

- [AI Patent & Document Automation →](/en/solutions/patent-automation)
