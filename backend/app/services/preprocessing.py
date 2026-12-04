"""Config-driven preprocessing. Dimensions/mean/std come ONLY from the ML team's
model_config.json (matching training). Nothing is assumed here."""
import io, json
from pathlib import Path
import numpy as np
from PIL import Image

class PreprocessingService:
    def __init__(self, config: dict | None):
        self.config = config
    @property
    def is_configured(self): return bool(self.config and self.config.get("mean") and self.config.get("input_size"))
    def preprocess(self, data: bytes):
        if not self.is_configured:
            return None  # caller must treat model as not configured
        cfg = self.config
        img = Image.open(io.BytesIO(data))
        if cfg.get("grayscale"): img = img.convert("L")
        else: img = img.convert("RGB")
        img = img.resize(tuple(cfg["input_size"]))
        arr = np.asarray(img, dtype=np.float32) / 255.0
        mean, std = np.array(cfg["mean"], dtype=np.float32), np.array(cfg["std"], dtype=np.float32)
        arr = (arr - mean) / std
        if arr.ndim == 2: arr = arr[None, :, :]
        else: arr = arr.transpose(2, 0, 1)
        return arr[None, :, :, :]  # NCHW float32 numpy; classifier converts to its framework tensor

def load_model_config(path: str) -> dict | None:
    if not path or not Path(path).exists(): return None
    try:
        cfg = json.loads(Path(path).read_text())
        return cfg if cfg.get("labels") else None
    except Exception: return None
