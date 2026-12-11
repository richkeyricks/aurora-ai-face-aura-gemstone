# AURORA AI Architecture

AURORA AI is built as five cooperating layers. Each layer has one job, so the experience stays fast on a phone while the reasoning behind it stays deep.

## Layers

1. Client layer. Installable PWA, dual mode interface, camera capture, voice input and output, offline cache.
2. Perception layer. Face landmark geometry, facial proportion ratios, symmetry scoring, aura color field mapping.
3. Knowledge layer. Mian xiang tradition, Wu Xing five elements graph, feng shui guidance, gemstone catalog.
4. Intelligence layer. Oracle reasoning, conversational follow-up, lucky stone of the day, share card generation.
5. Platform layer. Accounts, history, payment gateway, database, analytics loop.

```mermaid
flowchart TB
    Client --> Perception --> Intelligence
    Knowledge --> Intelligence
    Intelligence --> Platform
    Platform --> Intelligence
```

The production implementation is closed. This document describes the public architecture pattern so other builders can learn the shape of the system.
