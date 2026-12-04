from fastapi import APIRouter, Request
from ...schemas.result import HealthResponse
from ...core.config import settings
router = APIRouter(tags=["health"])
@router.get("/health", response_model=HealthResponse)
def health(request: Request):
    c = request.app.state.classifier; x = request.app.state.localization
    return HealthResponse(status="ok", app_version=settings.app_version, classification_model_available=c.available, localization_available=x.available)
