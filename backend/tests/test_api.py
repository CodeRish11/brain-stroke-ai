import io, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from fastapi.testclient import TestClient
from PIL import Image
from app.main import app
client = TestClient(app, raise_server_exceptions=False)

def png_bytes(fmt="PNG", size=(64,64)):
    b = io.BytesIO(); Image.new("RGB", size, (120,120,120)).save(b, format=fmt); return b.getvalue()

def test_health():
    r = client.get("/api/v1/health"); assert r.status_code == 200 and r.json()["status"] == "ok"

def test_model_status_unconfigured():
    r = client.get("/api/v1/models/status"); assert r.status_code == 200 and r.json()["classification_available"] is False

def test_valid_upload_but_model_not_configured():
    r = client.post("/api/v1/predict", files={"file": ("scan.png", png_bytes(), "image/png")})
    assert r.status_code == 503 and "Classification model is not configured yet." in r.text

def test_unsupported_file():
    r = client.post("/api/v1/predict", files={"file": ("notes.txt", b"hello", "text/plain")}); assert r.status_code == 415

def test_corrupted_image_with_png_extension():
    r = client.post("/api/v1/predict", files={"file": ("bad.png", b"not-an-image", "image/png")}); assert r.status_code == 415

def test_empty_upload():
    r = client.post("/api/v1/predict", files={"file": ("e.png", b"", "image/png")}); assert r.status_code == 400

def test_oversized(monkeypatch):
    from app.services import image_validation
    monkeypatch.setattr(image_validation.settings, "max_upload_bytes", 10)
    r = client.post("/api/v1/predict", files={"file": ("big.png", png_bytes(), "image/png")}); assert r.status_code == 413

def test_evaluation_unavailable_is_honest():
    r = client.get("/api/v1/evaluation/metrics"); assert r.status_code == 200 and r.json()["available"] is False

def test_result_not_found():
    assert client.get("/api/v1/results/does-not-exist").status_code == 404

def test_overlay_utility_without_model():
    import numpy as np
    from app.services.xai import overlay_heatmap
    out = overlay_heatmap(Image.new("RGB",(8,8)), np.zeros((8,8), dtype=np.float32)); assert out.size == (8,8)
