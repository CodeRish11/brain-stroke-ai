# API (base `/api/v1`, Swagger at `/docs`)
- `GET /health` → `{status, app_version, backend, classification_model_available, localization_available}`
- `GET /models/status` → availability, version, labels (from config only), reason if unavailable
- `POST /predict` (multipart `file`) → PredictionResponse, or `503` with `"Classification model is not configured yet."`, or `400/413/415` validation errors `{detail:{code,message}}`
- `GET /results` · `GET /results/{id}` · `DELETE /results/{id}` · `GET /results/{id}/visualization`
- `GET /evaluation/metrics` → `{available:false, metrics:null}` until `ml/evaluation/metrics.json` exists.
  metrics.json schema: `{"classification":{"accuracy":..., "per_class":{...}, "confusion_matrix":[[...]]}, "localization":{"dice":..., "iou":...}, "system":{...}, "notes":"patient-level test split, n=..."}`
