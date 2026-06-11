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

CazzSegmentator 是面向腹部/胸部 CT 多器官分割的多模型编排框架。它将三个主流分割后端统一到一个 CLI 和 Python API。

## 核心特性

- **统一多模型调度**:一行命令,自动去重和依赖解析
- **智能 ROI 裁剪**:二级目标的推理体积缩小 5-30 倍
- **指纹缓存**:重新运行时跳过已完成模型
- **显存管理**:Predictor 生命周期管理,显存立即释放 — 12 GB 显卡可跑
- **结构特化后处理**:器官(最大连通域)、血管(邻近过滤)、肿瘤(包含关系)

## 支持目标

| 器官 | 结构 |
|------|------|
| 肺  | 左右肺、5 个肺叶、肺动静脉、结节 |
| 肾  | 左右肾、肾动静脉、肿瘤、囊肿 |
| 肝  | 肝实质、Couinaud 8 段、血管、肿瘤 |
| 胆囊 | 胆囊 |

所有输出均为空间对齐的 NIfTI 文件,可直接叠加在原始 CT 上。
