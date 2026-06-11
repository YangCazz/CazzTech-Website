---
title: CazzSegmentator
tagline: 统一 CADS、TotalSegmentator 与 nnUNet 的多器官 CT 分割框架
category: Medical AI
domain: medical
status: available
github: https://github.com/YangCazz/CazzSegmentator
order: 1
techStack: ["PyTorch", "nnUNetv2", "MONAI", "NIfTI", "DICOM", "Python"]
---

## 为什么重要

放射科面临"模型碎片化"困境：一次 CT 扫描需要跑 5-10 个独立 AI 模型（肝、肺、肾、血管……），每个模型单独部署，显存频繁切换，输出格式不一致。结果是 10 分钟以上的分析流程、GPU 显存抖动、后处理混乱。CazzSegmentator 就是为统一这种混乱而构建的。

## 它是什么

CazzSegmentator 是一个多模型编排框架，将 nnUNet、MONAI 和 TotalSegmentator 三大主流分割后端统一到一个 CLI 和 Python API 下。一行命令即可运行所有模型，自动解析依赖关系，输出空间对齐的 NIfTI 文件，可直接用于临床审阅或下游处理。

## 技术架构

```mermaid
flowchart TD
    A["📂 DICOM / NIfTI 输入"] --> B["🔧 预处理<br/>重采样 · HU 窗宽窗位 · 方向标准化"]
    B --> C["🎯 主器官定位<br/>粗模型 → 包围盒"]
    C --> D["✂️ 智能 ROI 裁剪<br/>推理体积缩小 5-30 倍"]
    D --> E["📋 依赖图调度器<br/>指纹缓存跳过已完成模型"]
    E --> F["🔄 Predictor 生命周期<br/>加载 → 推理 → 立即释放显存"]
    F --> G["🏷️ 结构特化后处理"]
    G --> H1["🫁 实质器官<br/>最大连通域"]
    G --> H2["🩸 血管<br/>邻近过滤"]
    G --> H3["🫘 肿瘤<br/>包含关系检查"]
    H1 --> I["📁 NIfTI 输出<br/>空间对齐"]
    H2 --> I
    H3 --> I
```

## 核心特性

- **统一多模型调度** — 一条 CLI 命令编排 CADS、TotalSegmentator 和 nnUNet 三大后端。自动去重和依赖解析，防止重复推理。
- **智能 ROI 裁剪** — 主器官定位后，二级目标（血管、肿瘤、亚结构）被裁剪到紧凑包围盒，推理体积缩小 5-30 倍。
- **指纹缓存** — 每次模型运行按输入+参数生成哈希。重新运行时跳过已完成模型，批量处理时间最多可缩短 60%。
- **显存生命周期管理** — Predictor 按需加载，推理完成后立即释放显存。完整管线在 12GB 消费级 GPU 上可运行。
- **结构特化后处理** — 每种解剖类别使用专属后处理逻辑：实质器官用最大连通域，血管用邻近过滤，肿瘤用包含关系检查。

## 关键指标

| 指标 | 数值 |
|------|------|
| 肝脏 Dice | 99.2% |
| 肾脏 Dice | 98.5% |
| 肺叶 Dice | 97.8% |
| 推理速度 | < 30 秒/case（RTX 4070，12GB） |
| 显存峰值 | 11.2 GB |
| 支持解剖结构 | 50+（覆盖 4 个器官） |

## 适用场景

- **医院放射科** — 用一个统一部署替代 5-10 个独立 AI 模型。标准化所有体区的输出格式。
- **临床研究团队** — 利用指纹缓存批量处理数百例 CT 扫描。为队列研究提供一致、可复现的分割结果。
- **医工合作项目** — 将 CazzSegmentator 输出与 CazzPhantom 串联，快速原型化手术规划管线，生成 3D 打印解剖模型。
- **AI 训练数据生成** — 为自定义分割模型训练生成高质量伪标签。

## 相关解决方案

- [腹部 CT 多器官 AI 分析 →](/cn/solutions/abdominal-ct-analysis)
