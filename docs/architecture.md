# Architecture
```mermaid
flowchart LR
  UI[React + Vite + TS] -->|REST multipart| API[FastAPI routes]
  API --> V[ImageValidation - content sniffing via Pillow]
  V --> P[Preprocessing - config-driven]
  P --> C[Classification service - replaceable]
  C --> X[Localization / Grad-CAM service - replaceable]
  X --> R[ResultService - anonymised JSON store]
  API --> E[Evaluation - reads ml/evaluation/metrics.json only if present]
```
Layers: `api/routes` (HTTP only) → `services` (business logic) → `ml/` (team-owned model code). No route contains ML logic; no service invents predictions. Patient-level split guidance: evaluation code must group by patient ID — see `ml/README.md`.
