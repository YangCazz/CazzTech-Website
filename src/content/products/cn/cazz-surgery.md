---
title: CazzSurgery
tagline: 内窥镜手术场景实时智能识别 — 器械、解剖结构、手术阶段
category: Medical AI
domain: medical
status: development
github: https://github.com/YangCazz/CazzSurgery
order: 2
techStack: ["PyTorch", "YOLO", "OpenCV", "ONNX", "Python"]
---

CazzSurgery 是面向腹腔镜与机器人手术的实时智能识别平台,识别手术器械、解剖结构和手术阶段。

## 主要能力

- **实时器械检测**: YOLO + 自定义训练集,识别 20+ 类常见手术器械
- **解剖结构分割**: 肝段、胆囊、血管的实时像素级识别
- **手术阶段识别**: 基于时序的阶段分类(切除、止血、缝合等)
- **多任务统一框架**: 单模型多输出,支持端侧部署

## 技术路线

1. **预处理**: 帧抓取 → 去畸变 → 标准化
2. **多任务模型**: 共享 backbone + 三头(detection / segmentation / classification)
3. **后处理**: 时序平滑、置信度门限、目标关联
4. **部署**: ONNX 导出,支持 TensorRT 加速
