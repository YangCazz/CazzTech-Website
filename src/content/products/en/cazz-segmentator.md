---
title: CazzSegmentator
tagline: Multi-organ CT segmentation framework unifying CADS, TotalSegmentator, and nnUNet
category: Medical AI
domain: medical
status: available
github: https://github.com/YangCazz/CazzSegmentator
order: 1
techStack: ["PyTorch", "nnUNetv2", "MONAI", "NIfTI", "DICOM", "Python"]
---

CazzSegmentator is a multi-model orchestration framework for abdominal/thoracic CT organ segmentation. It unifies three leading segmentation backends into a single CLI and Python API.

## Key Features

- **Unified multi-model scheduling**: One command, automatic deduplication and dependency resolution
- **Smart ROI cropping**: Reduces inference volume by 5-30x for secondary targets
- **Fingerprint caching**: Skip completed models on re-runs
- **VRAM management**: Predictor lifecycle with immediate GPU memory release — runs on 12 GB cards
- **Structure-specific post-processing**: Organ (largest connected component), vessel (proximity filtering), tumor (containment)

## Supported Targets

| Organ | Structures |
|-------|-----------|
| Lung | Left/right, 5 lobes, pulmonary artery/vein, nodules |
| Kidney | Left/right, renal artery/vein, tumor, cysts |
| Liver | Parenchyma, Couinaud 8 segments, vessels, tumor |
| Gallbladder | Gallbladder |

All outputs are spatially aligned NIfTI files, directly overlayable on original CT scans.
