from pydantic import BaseModel
from typing import Optional, Any

class HealthResponse(BaseModel):
    status: str; app_version: str; backend: str = "ok"
    classification_model_available: bool; localization_available: bool
    supported_formats: list[str] = ["PNG", "JPEG"]

class ModelStatus(BaseModel):
    classification_available: bool; localization_available: bool
    model_version: Optional[str] = None; labels: list[str] = []
    reason: Optional[str] = None

class EvaluationResponse(BaseModel):
    available: bool; metrics: Optional[Any] = None; message: Optional[str] = None
