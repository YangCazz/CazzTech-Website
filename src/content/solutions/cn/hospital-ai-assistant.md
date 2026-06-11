---
title: 医院私域 AI 助手
tagline: 本地部署的医疗知识库 + 语音交互,数据不出院内
audience: [hospital, investor]
products: [cazz-kb, cazz-ai]
problem: 医院数据敏感,无法使用公有云 LLM;但又需要 AI 提升效率
metrics:
  - { label: '部署方式', value: '本地 Ollama' }
  - { label: '检索召回', value: '95%+' }
  - { label: '响应延迟', value: '< 2s' }
order: 3
---

## 临床痛点

医院的病历、影像报告、临床指南是高度敏感数据,不能上传公有云。但医生需要 AI 帮助快速检索、总结、回答临床问题。

## 我们的方案

**CazzKB + CazzAi** 组合提供完整的私域 AI 方案:

- **本地 LLM**: Ollama 部署 Qwen / DeepSeek,数据不出院内
- **混合检索**: 向量 + BM25 + 重排,覆盖院内文献和指南
- **语音交互**: Whisper ASR + edge-tts,接近自然对话
- **完整 Web UI**: 医生用户友好,无需技术训练

## 适用场景

- 医院信息科 / 临床 AI 实验室
- 临床指南问答系统
- 病历摘要生成
- 多学科会诊辅助
