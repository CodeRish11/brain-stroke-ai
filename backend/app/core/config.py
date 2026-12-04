import os
from dataclasses import dataclass, field
from pathlib import Path

@dataclass
class Settings:
    app_name: str = "Brain Stroke CT Analysis API"
    app_version: str = os.getenv("APP_VERSION", "0.1.0")
    max_upload_bytes: int = int(float(os.getenv("MAX_UPLOAD_MB", "10")) * 1024 * 1024)
    model_config_path: str = os.getenv("MODEL_CONFIG_PATH", "")
    results_dir: Path = Path(os.getenv("RESULTS_DIR", Path(__file__).resolve().parents[2] / "data" / "results"))
    evaluation_metrics_path: str = os.getenv("EVALUATION_METRICS_PATH", "")
    cors_origins: list = field(default_factory=lambda: os.getenv("CORS_ORIGINS", "http://localhost:5173").split(","))

settings = Settings()
