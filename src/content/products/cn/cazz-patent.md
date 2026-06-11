---
title: CazzPatent
tagline: AI 专利交底书 Agent — 7 阶段工作流,从想法到可提交文档
category: Tools
domain: tools
status: available
github: https://github.com/YangCazz/CazzPatent
order: 6
techStack: ["Python", "OpenAI SDK", "Pydantic", "Jinja2"]
---

CazzPatent 是 AI 专利交底书生成 Agent,通过 7 阶段工作流把一个粗略的技术想法转化为完整可提交的专利交底书。

## 7 阶段工作流

1. **需求澄清** — 与发明人对话,明确发明点
2. **现有技术调研** — 自动检索相关专利和论文
3. **技术方案梳理** — 提取核心创新点
4. **保护范围设计** — 起草独立权利要求和从属权利要求
5. **说明书生成** — 详细方案、附图说明、实施例
6. **审查应对** — 预判潜在驳回理由
7. **格式化输出** — Word / PDF / 提交模板

## 设计哲学

- **本地优先**: 敏感技术内容不上传第三方云
- **专利律师协作**: 不取代律师,提升律师 10x 效率
- **可审计**: 每个权利要求可追溯到对话或参考文献
