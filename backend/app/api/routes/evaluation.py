import json
from pathlib import Path
from fastapi import APIRouter, Request
from ...schemas.result import EvaluationResponse, ModelStatus
from ...core.config import settings
router = APIRouter(tags=["evaluation"])
@router.get("/evaluation/metrics", response_model=EvaluationResponse)
def metrics():
    p = settings.evaluation_metrics_path
    candidates = [p] if p else []
    candidates.append(str(Path(__file__).resolve().parents[4] / "ml" / "evaluation" / "metrics.json"))
    for c in candidates:
        if c and Path(c).exists():
            return EvaluationResponse(available=True, metrics=json.loads(Path(c).read_text()))
    return EvaluationResponse(available=False, metrics=None, message="No evaluation results available yet. Metrics appear here only after a real patient-level evaluation is run.")
@router.get("/models/status", response_model=ModelStatus)
def model_status(request: Request):
    c = request.app.state.classifier; x = request.app.state.localization
    return ModelStatus(classification_available=c.available, localization_available=x.available,
                       model_version=c.model_version, labels=c.labels, reason=None if c.available else c.reason)
