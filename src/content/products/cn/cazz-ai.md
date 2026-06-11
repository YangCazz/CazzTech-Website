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

## 为什么重要

语音是人类最自然的交互方式——但今天的语音助手（Siri、Alexa、小爱同学）依赖云端，隐私堪忧，且无法针对专业领域进行定制。在临床环境中，对免提、私密、可定制的语音交互需求尤为迫切。

## 它是什么

CazzAi 是一个本地优先的 AI 语音助手，具备实时流式处理管线、中断检测、三层记忆和混合知识检索。它完全运行在本地硬件上——从开发者笔记本到基于 ESP32 的独立语音终端。无需云端。

## 技术架构

```
麦克风（本地音频设备或 ESP32 I2S 麦克风）
    ↓
语音活动检测（Silero VAD，30ms 帧）
    ↓
自动语音识别（faster-whisper，本地模型）
    ↓
┌──────────── 轮次状态机 ────────────┐
│  IDLE → WAKING → LISTENING         │
│  → UNDERSTANDING → THINKING        │
│  → SPEAKING → IDLE                 │
│  中断：用户说话即打断当前播放        │
└────────────────────────────────────┘
    ↓
LLM 推理（DeepSeek / OpenAI / Qwen / Claude，token 流式）
    ↓
三层记忆：
  L1：会话上下文（易失，当前对话）
  L2：持久记忆（文件存储，跨会话事实）
  L3：知识库（ChromaDB，文档检索）
    ↓
混合知识检索（向量 + BM25 + Cross-Encoder 重排）
    ↓
文本转语音（edge-tts / ChatTTS，流式音频）
    ↓
扬声器输出
```

## 核心特性

- **实时流式管线** — 所有阶段（VAD → ASR → LLM → TTS）通过 asyncio.Queue 并发运行。Token 在完整回复生成之前就开始流向扬声器。
- **中断检测** — 用户可随时通过说话打断当前播放。状态机立即转换回 LISTENING 状态。
- **三层记忆架构** — L1 会话上下文（当前对话）、L2 持久记忆（跨会话事实，磁盘存储）、L3 知识库（通过 ChromaDB 实现完整文档检索）。
- **多 LLM 支持** — DeepSeek、OpenAI、Qwen 和 Claude 的统一客户端接口。可在对话中切换模型或按任务类型路由。
- **混合知识检索** — 与 CazzKB 相同的检索管线：稠密向量 + BM25 → RRF 融合 → Cross-Encoder 重排序。
- **ESP32 硬件路线图** — Phase 2 目标：ESP32-S3 适配（I2S 麦克风+扬声器）+ 定制 3D 打印外壳，打造独立常驻语音终端。

## 关键指标

| 指标 | 数值 |
|------|------|
| ASR 延迟（faster-whisper） | < 200ms（GPU） |
| VAD 帧大小 | 30ms |
| 端到端响应（本地 LLM） | < 2s |
| 流式 TTS 首音延迟 | < 500ms |
| 支持 LLM 提供商 | DeepSeek、OpenAI、Qwen、Claude |
| 记忆层级 | 3（会话 / 持久 / 知识库） |

## 适用场景

- **临床免提交互** — 外科医生和护士在不破坏无菌状态的情况下查询患者数据或临床指南。
- **私有桌面助手** — 开发者或研究人员在工作时通过语音查询本地知识库。
- **嵌入式语音终端** — 基于 ESP32 的独立设备，用于实验室、办公室或诊所的常驻环境语音交互。
- **无障碍交互** — 为无法使用传统键鼠输入的用户提供语音界面。

## 相关解决方案

- [医院私域 AI 助手 →](/cn/solutions/hospital-ai-assistant)
