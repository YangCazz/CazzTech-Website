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

CazzAi is a local-first AI voice assistant featuring a real-time streaming pipeline, barge-in detection, three-tier memory, and hybrid knowledge retrieval. Designed for ESP32 hardware integration as a standalone voice terminal.

## Streaming Pipeline

Microphone -> VAD (Silero) -> ASR (faster-whisper) -> LLM (token streaming) -> TTS (edge-tts/ChatTTS) -> Speaker

All stages run concurrently via asyncio.Queue. Barge-in detection interrupts playback when the user speaks.

## Key Features

- **Turn state machine**: IDLE -> WAKING -> LISTENING -> UNDERSTANDING -> THINKING -> SPEAKING
- **Three-tier memory**: L1 (session) -> L2 (persistent) -> L3 (knowledge base)
- **Hybrid knowledge retrieval**: Vector + BM25 + Cross-Encoder reranking
- **Multi-LLM support**: DeepSeek, OpenAI, Qwen, Claude via unified client
- **Hardware roadmap**: ESP32-S3 adaptation + 3D enclosure (Phase 2)
