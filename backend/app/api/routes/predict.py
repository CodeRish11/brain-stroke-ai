from fastapi import APIRouter, Request, UploadFile, File
from ...core.exceptions import ModelNotConfiguredError
from ...services.image_validation import validate_image
from ...services.preprocessing import PreprocessingService
from ...schemas.prediction import PredictionResponse
router = APIRouter(tags=["predict"])
@router.post("/predict", response_model=PredictionResponse)
async def predict(request: Request, file: UploadFile = File(...)):
    data = await file.read()
    info = validate_image(data, file.filename or "upload")
    classifier = request.app.state.classifier
    if not classifier.available:
        raise ModelNotConfiguredError()
    pre = PreprocessingService(classifier.config)
    tensor = pre.preprocess(data)
    if tensor is None: raise ModelNotConfiguredError()
    out = classifier.predict(tensor)
    results = request.app.state.results
    record = {**out, "result_id": results.create_id(), "localization_available": request.app.state.localization.available,
              "localization_type": request.app.state.localization.localization_type, "visualization_reference": None,
              "status": "success", "created_at": results.now(), "filename": info.filename,
              "image_info": info.__dict__}
    results.save(record)
    return record
