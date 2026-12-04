from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from .core.config import settings
from .core.exceptions import AppError
from .services.classification import ClassificationService
from .services.xai import LocalizationService
from .services.result_service import ResultService
from .api.routes import health, predict, results, evaluation

app = FastAPI(title=settings.app_name, version=settings.app_version, description="Research prototype. Not a clinical diagnostic tool.")
app.add_middleware(CORSMiddleware, allow_origins=settings.cors_origins, allow_methods=["*"], allow_headers=["*"])
app.state.classifier = ClassificationService()
app.state.localization = LocalizationService(app.state.classifier)
app.state.results = ResultService()

@app.exception_handler(AppError)
async def app_error_handler(request: Request, exc: AppError):
    return JSONResponse(status_code=exc.status_code, content={"detail": {"code": exc.code, "message": exc.message}})

for r in (health, predict, results, evaluation):
    app.include_router(r.router, prefix="/api/v1")
