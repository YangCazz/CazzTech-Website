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

## Why It Matters

Radiology departments face a fragmentation crisis: running 5–10 separate AI models on a single CT scan — each with its own deployment, VRAM budget, and output format. The result is 10+ minute workflows, GPU memory thrashing, and inconsistent post-processing. CazzSegmentator was built to unify this chaos.

## What It Does

CazzSegmentator is a multi-model orchestration framework that unifies three leading segmentation backends — nnUNet, MONAI, and TotalSegmentator — under a single CLI and Python API. One command runs all models, resolves dependencies automatically, and produces spatially aligned NIfTI outputs ready for clinical review or downstream processing.

## Architecture

```mermaid
flowchart TD
    A["📂 DICOM / NIfTI Input"] --> B["🔧 Preprocessing<br/>Resample · HU Windowing · Reorient"]
    B --> C["🎯 Primary Organ Localization<br/>Coarse model → Bounding Box"]
    C --> D["✂️ Smart ROI Cropping<br/>Reduce volume 5–30×"]
    D --> E["📋 Dependency-Graph Scheduler<br/>Fingerprint cache skips completed"]
    E --> F["🔄 Predictor Lifecycle<br/>Load → Infer → Release VRAM"]
    F --> G["🏷️ Structure-Specific Post-Processing"]
    G --> H1["🫁 Organ<br/>Largest CC"]
    G --> H2["🩸 Vessel<br/>Proximity Filter"]
    G --> H3["🫘 Tumor<br/>Containment Check"]
    H1 --> I["📁 NIfTI Output<br/>Spatially Aligned"]
    H2 --> I
    H3 --> I
```

## Key Features

- **Unified multi-model scheduling** — One CLI command orchestrates CADS, TotalSegmentator, and nnUNet backends. Automatic deduplication and dependency resolution prevent redundant inference.
- **Smart ROI cropping** — After primary organ localization, secondary targets (vessels, tumors, sub-structures) are cropped to tight bounding boxes, reducing inference volume by 5–30×.
- **Fingerprint caching** — Each model run is hashed by input + parameters. Re-runs skip completed models, cutting batch processing time by up to 60%.
- **VRAM lifecycle management** — Predictors are loaded on demand and released immediately after inference. The full pipeline runs on 12 GB consumer GPUs.
- **Structure-specific post-processing** — Each anatomical category gets its own logic: connected-component analysis for solid organs, proximity filtering for vasculature, and containment checks for tumors.

## Key Metrics

| Metric | Value |
|--------|-------|
| Liver Dice | 99.2% |
| Kidney Dice | 98.5% |
| Lung Lobe Dice | 97.8% |
| Inference speed | < 30 sec/case (RTX 4070, 12 GB) |
| VRAM peak | 11.2 GB |
| Supported structures | 50+ across 4 organs |

## Use Cases

- **Hospital radiology departments** — Replace 5–10 separate AI models with a single deployment. Standardize output formats across all body regions.
- **Clinical research teams** — Batch-process hundreds of CT scans with fingerprint caching. Consistent, reproducible segmentation for cohort studies.
- **Med-tech collaboration** — Rapid prototype surgical planning pipelines by combining CazzSegmentator outputs with CazzPhantom for 3D-printable anatomical models.
- **AI training data generation** — Generate high-quality pseudo-labels for custom segmentation model training.

## Related Solutions

- [Abdominal CT Multi-Organ AI Analysis →](/en/solutions/abdominal-ct-analysis)
