---
title: WiseSurgery
tagline: Real-time endoscopic surgical intelligence — bleeding, instruments, foreign objects, and smoke detection
category: Medical AI
domain: medical
status: development
github: https://github.com/YangCazz/WiseSurgery
order: 2
techStack: ["PyTorch", "YOLO", "MobileNet", "PyQt6", "OpenCV", "Python"]
---

WiseSurgery is a Windows desktop application for real-time intelligent recognition during endoscopic surgery. It provides simultaneous detection across four critical categories.

## Architecture

- **GUI Layer**: PyQt6-based professional medical UI
- **Detection Engine**: Multi-model parallel inference with configurable thresholds
- **Models**: YOLO detectors and MobileNet classifier

## Detection Categories

| Category | Model | Description |
|----------|-------|-------------|
| Bleeding | YOLO | Real-time hemorrhage detection |
| Instruments | YOLO | Surgical tool detection and classification |
| Foreign Objects | YOLO | Unexpected object detection |
| Smoke | MobileNet | Electrocautery smoke visibility warning |

Core detection pipeline and PyQt6 interface are implemented. Clinical validation pending.
