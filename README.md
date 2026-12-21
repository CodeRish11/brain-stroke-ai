# AI-Based Brain Stroke Detection and Lesion Localization Using CT Images

Research prototype — **not a clinical diagnostic tool**. Outputs require professional clinical interpretation and do not replace a radiologist.

## Status (honest reporting)
| Feature | State |
|---|---|
| Dashboard, upload, validation, preview | Implemented |
| FastAPI backend + health / model-status APIs | Implemented |
| Image preprocessing | Implemented, **config-driven** — no dimensions/normalisation are assumed until `ml/config/model_config.json` is supplied by the ML team |
| Classification inference | ResNet18 classifier trained and evaluated on the guide-confirmed Kaggle Brain Stroke CT Dataset; backend integration in progress |
| Grad-CAM / segmentation | Interface + overlay utilities implemented; Grad-CAM testing with the trained model in progress. Grad-CAM is explainability, **not** a verified lesion boundary |
| Evaluation dashboard | Implemented; held-out test evaluation completed, dashboard metrics integration in progress |
| Result history | Implemented (filesystem JSON store, anonymised UUIDs, no patient identifiers) |
| Docker, tests, Swagger | Implemented |

## Repository inspection note
This project was built in an empty workspace — there was no pre-existing repository, backend code, dataset, labels, or model weights to preserve. Nothing about the dataset classes, architecture, or metrics has been assumed.

## Quick start

### Backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
# Swagger: http://localhost:8000/docs   Health: http://localhost:8000/api/v1/health
```

### Frontend
```bash
cd frontend
npm install
npm run dev   # http://localhost:5173
```

### Tests
```bash
cd backend && pytest -q
```

### Docker
```bash
cp .env.example .env
docker compose up --build
```

## Configuring a real model (ML team)
1. Copy `ml/config/model_config.example.json` to `ml/config/model_config.json` and fill in the **verified** labels, input size, mean/std from your training pipeline.
2. Implement `ml/classification/model_definition.py::build_model(num_classes)` for your architecture.
3. Place weights at the path in the config (do **not** commit them) and set `MODEL_CONFIG_PATH` in `.env`.
4. Optionally implement Grad-CAM target-layer selection in `backend/app/services/xai.py`.
5. Drop real evaluation results into `ml/evaluation/metrics.json` (schema in `docs/api.md`).

## Architecture
See `docs/architecture.md`. API contract: `docs/api.md`.

## Team workflow
Feature branches + pull requests. Never commit datasets, patient data, secrets, virtualenvs, or large weights (see `.gitignore`).
- Member 1: Classification (`ml/classification/`) · Member 2: Localization/XAI (`ml/localization/`, `ml/xai/`) · Member 3: Data & evaluation (`ml/`, `data/`) · Member 4: Backend & integration (`backend/`, `frontend/`)
