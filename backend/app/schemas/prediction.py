from pydantic import BaseModel
from typing import Optional

class PredictionResponse(BaseModel):
    result_id: str
    prediction: str
    confidence: float
    probabilities: dict[str, float]
    localization_available: bool = False
    localization_type: Optional[str] = None
    visualization_reference: Optional[str] = None
    model_version: str
    status: str = "success"
    created_at: str

class ResultRecord(PredictionResponse):
    filename: str | None = None
    image_info: dict | None = None
