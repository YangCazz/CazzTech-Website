---
title: Endoscopic Surgery Real-time Recognition
tagline: Unified framework for instrument, anatomy, and phase recognition
audience: [hospital, partner]
products: [cazz-surgery]
problem: Endoscopic surgical video lacks automated analysis; decisions rely on operator experience
metrics:
  - { label: 'Recognition FPS', value: '30+' }
  - { label: 'Instrument Classes', value: '20+' }
  - { label: 'Phase Accuracy', value: '95%+' }
order: 2
---

## Clinical Pain Points

Laparoscopic and robotic surgery generate enormous video data, yet automated analysis is missing. Intraoperative decisions rely on operator experience; post-op review is slow.

## Our Solution

**CazzSurgery** provides a unified multi-task recognition framework:

- **Instrument detection**: YOLO + custom training set, 20+ surgical instrument classes
- **Anatomical segmentation**: Real-time pixel-level recognition (liver segments, gallbladder, vasculature)
- **Phase recognition**: Time-series-based phase classification
- **Edge deployment**: ONNX + TensorRT, 30+ FPS

## Applicable Scenarios

- Surgical robot vendor integration
- Surgical department teaching playback
- Intraoperative assistance prototypes
- Surgical quality analysis
