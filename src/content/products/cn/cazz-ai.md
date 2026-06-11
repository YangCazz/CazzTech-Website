---
title: CazzAi
tagline: 本地优先的 AI 语音助手 — 流式管道、中断检测、混合知识检索
category: Platform
domain: platform
status: available
github: https://github.com/YangCazz/CazzAi
order: 4
techStack: ["Python", "faster-whisper", "Silero VAD", "ChromaDB", "FastAPI", "WebSocket", "ESP32"]
---

CazzAi 是本地优先的 AI 语音助手,具备实时流式管道、中断检测、三层记忆和混合知识检索。设计上支持 ESP32 硬件集成,可作为独立语音终端。

## 流式管道

麦克风 → VAD (Silero) → ASR (faster-whisper) → LLM (token 流式) → TTS (edge-tts/ChatTTS) → 扬声器

所有阶段通过 asyncio.Queue 并发执行。中断检测在用户说话时打断当前播放。

## 主要特性

- **轮次状态机**: IDLE → WAKING → LISTENING → UNDERSTANDING → THINKING → SPEAKING
- **三层记忆**: L1(会话)→ L2(持久)→ L3(知识库)
- **混合知识检索**: 向量 + BM25 + Cross-Encoder 重排
- **多 LLM 支持**: DeepSeek / OpenAI / Qwen / Claude 统一客户端
- **硬件路线图**: ESP32-S3 适配 + 3D 外壳(Phase 2)
