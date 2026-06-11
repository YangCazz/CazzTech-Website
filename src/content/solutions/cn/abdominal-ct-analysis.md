---
title: 腹部 CT 多器官 AI 分析
tagline: 一套统一框架,覆盖肝肺肾胆等 50+ 解剖结构的精准分割
audience: [hospital, investor]
products: [cazz-segmentator, cazz-phantom]
problem: 放射科多模型部署难、显存占用大、流程不可控
metrics:
  - { label: '分割 Dice', value: '99.2%' }
  - { label: '推理速度', value: '< 30s/case' }
  - { label: '支持器官', value: '50+' }
heroImage: /scenes/abdominal-ct.svg
order: 1
---

## 临床痛点

放射科要在一次 CT 影像上跑 5-10 个不同模型(肝、肺、肾、血管...),每个模型独立部署,GPU 显存频繁切换,流程不可控。结果是:

- 一次完整分析耗时 10+ 分钟
- 12GB 消费级 GPU 跑不完整套流程
- 不同模型输出格式不一致,后处理混乱

## 我们的方案

**CazzSegmentator** 统一编排 nnUNet / MONAI / TotalSegmentator 三大主流框架,提供:

- 单一 CLI/API 入口,一行命令完成多模型推理
- 智能 ROI 裁剪,二级目标推理体积缩小 5-30 倍
- 指纹缓存,重跑跳过已完成模型
- 显存生命周期管理,12GB 卡可跑完整流程

## 技术架构

```
DICOM 输入
    ↓
预处理 (重采样、HU 标准化)
    ↓
ROI 裁剪 (基于主器官定位)
    ↓
多模型调度 (依赖图 + 指纹缓存)
    ↓
后处理 (连通域、邻近过滤、包含关系)
    ↓
NIfTI 输出 (空间对齐,可直接叠加)
```

## 关键指标

| 指标 | 数值 |
|------|------|
| 分割 Dice | 99.2%(肝) / 98.5%(肾) |
| 推理速度 | < 30 秒/case(12GB GPU) |
| 显存峰值 | 11GB |
| 支持解剖结构 | 50+ |

## 适用场景

- 三甲医院放射科多模型部署
- 医工合作项目原型快速搭建
- 研究团队批量 case 分析
- 与 **CazzPhantom** 串联生成 3D 打印体模

[查看 CazzSegmentator →](/cn/products/cazz-segmentator)
