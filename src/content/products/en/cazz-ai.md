---
title: CazzAi
tagline: Local-first AI voice assistant with streaming pipeline, barge-in detection, and hybrid knowledge retrieval
category: Platform
domain: platform
status: available
github: https://github.com/YangCazz/CazzAi
order: 4
techStack: ["Python", "faster-whisper", "Silero VAD", "ChromaDB", "FastAPI", "WebSocket", "ESP32"]
---

## Why It Matters

Voice is the most natural human interface — but today's voice assistants (Siri, Alexa, Google Assistant) are cloud-dependent, privacy-invasive, and impossible to customize for domain-specific workflows. In clinical settings, the need for hands-free, private, and customizable voice interaction is acute.

## What It Does

CazzAi is a local-first AI voice assistant featuring a real-time streaming pipeline with barge-in detection, three-tier memory, and hybrid knowledge retrieval. It runs entirely on local hardware — from a developer laptop to an ESP32-based standalone voice terminal. No cloud required.

## Architecture

```mermaid
flowchart LR
    A["Microphone<br/>Local Device or ESP32 I2S"] --> B["Voice Activity Detection<br/>Silero · 30ms Frames"]
    B --> C["Speech Recognition<br/>faster-whisper · Local Model"]
    C --> D{"Turn State Machine"}
    D -->|"IDLE → WAKING"| E["LISTENING"]
    E -->|"Speech End"| F["UNDERSTANDING"]
    F --> G["THINKING<br/>LLM Token Streaming"]
    G --> H["SPEAKING<br/>TTS Audio Output"]
    H -->|"User Interrupts"| E
    G --> I["Three-Tier Memory"]
    I --> I1["L1: Session Context"]
    I --> I2["L2: Persistent Memory"]
    I --> I3["L3: Knowledge Base"]
    G --> J["Hybrid Retrieval<br/>Vector + BM25 + Rerank"]
    J --> I3
    H --> K["Speaker Output"]
```

## Key Features

- **Real-time streaming pipeline** — All stages (VAD → ASR → LLM → TTS) run concurrently via asyncio.Queue. Tokens stream to the speaker before the full response is generated.
- **Barge-in detection** — User can interrupt playback at any time by speaking. The state machine immediately transitions back to LISTENING.
- **Three-tier memory architecture** — L1 session context (current conversation), L2 persistent memory (cross-session facts stored on disk), L3 knowledge base (full document retrieval via ChromaDB).
- **Multi-LLM support** — Unified client interface for DeepSeek, OpenAI, Qwen, and Claude. Switch models mid-conversation or route by task type.
- **Hybrid knowledge retrieval** — Same retrieval pipeline as CazzKB: dense vector + BM25 → RRF fusion → Cross-Encoder reranking.
- **ESP32 hardware roadmap** — Phase 2 targets ESP32-S3 adaptation with I2S microphone and speaker, plus a custom 3D-printed enclosure for a standalone always-on voice terminal.

## Key Metrics

| Metric | Value |
|--------|-------|
| ASR latency (faster-whisper) | < 200ms (GPU) |
| VAD frame size | 30ms |
| End-to-end response (local LLM) | < 2s |
| Streaming TTS latency | First audio < 500ms |
| Supported LLM providers | DeepSeek, OpenAI, Qwen, Claude |
| Memory tiers | 3 (session / persistent / KB) |

## Use Cases

- **Clinical hands-free interaction** — Surgeons and nurses query patient data or clinical guidelines without breaking sterility.
- **Private desktop assistant** — Developer or researcher queries their local knowledge base by voice while working.
- **Embedded voice terminal** — ESP32-based standalone device for always-on ambient voice interaction in labs, offices, or clinics.
- **Accessibility** — Voice interface for users who cannot use traditional keyboard/mouse input.

## Related Solutions

- [Hospital Private AI Assistant →](/en/solutions/hospital-ai-assistant)
