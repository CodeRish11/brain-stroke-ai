"""Replaceable classifier interface. Returns None/unavailable — never a fabricated
prediction — until a real config + weights + model_definition are supplied."""
import importlib.util, sys
from pathlib import Path
import numpy as np
from .preprocessing import load_model_config
from ..core.config import settings

class ClassificationService:
    def __init__(self):
        self.config = load_model_config(settings.model_config_path)
        self._model = None; self.reason = None
        if not self.config: self.reason = "No verified model_config.json configured (labels/weights unknown)."
        elif not Path(self.config.get("weights_path","")).exists(): self.reason = "Trained model weights not found."
    @property
    def available(self): return bool(self.config) and Path(self.config.get("weights_path","")).exists()
    @property
    def model_version(self): return (self.config or {}).get("model_version")
    @property
    def labels(self): return (self.config or {}).get("labels", [])
    def _load(self):
        # Lazy torch import; architecture comes from the ML team module.
        import torch
        spec = importlib.util.find_spec("ml.classification.model_definition")
        if spec is None: raise RuntimeError("ml.classification.model_definition.build_model is not implemented yet.")
        mod = importlib.import_module("ml.classification.model_definition")
        model = mod.build_model(num_classes=len(self.labels))
        model.load_state_dict(torch.load(self.config["weights_path"], map_location="cpu")); model.eval()
        self._model = (model, torch); return self._model
    def predict(self, tensor: np.ndarray) -> dict:
        model, torch = self._load() if self._model is None else self._model
        with torch.no_grad():
            logits = model(torch.from_numpy(tensor))
            probs = torch.softmax(logits, dim=1)[0].tolist()
        idx = int(np.argmax(probs))
        return {"prediction": self.labels[idx], "confidence": float(probs[idx]),
                "probabilities": {l: float(p) for l, p in zip(self.labels, probs)}, "model_version": self.model_version}
