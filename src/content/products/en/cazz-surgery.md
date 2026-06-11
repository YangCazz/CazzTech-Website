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

## Why It Matters

Every year, millions of laparoscopic procedures generate enormous volumes of surgical video — yet nearly all of it goes unanalyzed. Adverse events (bleeding, retained foreign objects, poor visibility from smoke) are detected only when the surgeon notices them. Automated real-time monitoring can reduce complication rates and improve surgical outcomes.

## What It Does

WiseSurgery is a Windows desktop application providing real-time intelligent recognition during endoscopic surgery. It runs four detection pipelines simultaneously — bleeding, surgical instruments, foreign objects, and electrocautery smoke — displaying results in a professional medical-grade UI built with PyQt6.

## Architecture

```mermaid
flowchart LR
    A["Endoscopic Video Stream<br/>RTSP / Capture Card"] --> B["Frame Grabber<br/>Resize · Normalize"]
    B --> C1["YOLO<br/>Bleeding Detection"]
    B --> C2["YOLO<br/>Instrument Detection"]
    B --> C3["YOLO<br/>Foreign Object Detection"]
    B --> C4["MobileNet<br/>Smoke Detection"]
    C1 --> D["Detection Fusion<br/>Temporal Smoothing"]
    C2 --> D
    C3 --> D
    C4 --> D
    D --> E["Threshold Gating<br/>Per-Category Confidence"]
    E --> F["PyQt6 Overlay<br/>Boxes · Labels · Confidence"]
    F --> G["Alert Triggers<br/>Audio · Visual · Log"]
```

## Key Features

- **Four-category simultaneous detection** — Bleeding, instruments, foreign objects, and smoke run as independent models in parallel, each with its own confidence threshold.
- **Medical-grade PyQt6 interface** — Purpose-built for the operating room: high-contrast dark theme, large touch targets, minimal cognitive load.
- **Configurable alert thresholds** — Set per-category confidence gates. Trigger audio alerts, visual flashing, or silent logging based on clinical preference.
- **Temporal smoothing** — N-frame voting reduces false positives from transient artifacts (specular reflections, motion blur).
- **ONNX export path** — Models can be exported to ONNX for TensorRT acceleration on edge hardware (Jetson, industrial PCs).

## Key Metrics

| Metric | Value |
|--------|-------|
| Detection categories | 4 (bleeding, instruments, foreign objects, smoke) |
| Instrument classes | 20+ |
| Inference FPS | 30+ (RTX 3060) |
| Model formats | PyTorch → ONNX → TensorRT |
| Interface | PyQt6, Windows native |

## Use Cases

- **Operating room deployment** — Real-time monitoring on a secondary display. Alerts the surgical team to bleeding events or retained instruments.
- **Surgical training and debriefing** — Post-operative review with automated event tagging. Quantify instrument usage patterns and adverse event frequency.
- **Surgical robot integration** — Embed WiseSurgery's detection pipeline into robotic surgery platforms as a perception module.
- **Clinical research** — Collect annotated surgical video datasets for training next-generation models.

## Related Solutions

- [Endoscopic Surgery Real-time Recognition →](/en/solutions/endoscopic-recognition)
