"""Grad-CAM interface + framework-free overlay utilities.
Grad-CAM highlights regions influencing a prediction; it is NOT a lesion mask."""
import numpy as np
from PIL import Image
import io

class LocalizationService:
    def __init__(self, classifier):
        self.classifier = classifier
    @property
    def available(self): return bool(self.classifier.available)  # Grad-CAM needs a real classifier
    @property
    def localization_type(self): return "gradcam" if self.available else None
    def generate(self, image_bytes: bytes, tensor):
        if not self.available: return None
        raise NotImplementedError("Select the target layer for the final architecture in this method (ML team, Member 2).")

def overlay_heatmap(original: Image.Image, heatmap: np.ndarray, alpha: float = 0.45) -> Image.Image:
    """Blend a [0,1] heatmap (jet-like red channel emphasis) onto the original. Testable without a model."""
    base = original.convert("RGB").resize((heatmap.shape[1], heatmap.shape[0]))
    h = np.clip(heatmap, 0, 1)
    colour = np.zeros((*h.shape, 3), dtype=np.float32)
    colour[..., 0] = h; colour[..., 1] = h * (1 - h) * 2; colour[..., 2] = 1 - h
    blended = (np.asarray(base, dtype=np.float32) / 255 * (1 - alpha) + colour * alpha)
    return Image.fromarray((np.clip(blended, 0, 1) * 255).astype("uint8"))
