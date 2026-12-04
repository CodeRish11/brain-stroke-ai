import io
from dataclasses import dataclass
from PIL import Image, UnidentifiedImageError
from ..core.config import settings
from ..core.exceptions import ValidationError

ALLOWED_FORMATS = {"PNG": {".png"}, "JPEG": {".jpg", ".jpeg"}}

@dataclass
class ImageInfo:
    filename: str; format: str; width: int; height: int; size_bytes: int; mode: str

def validate_image(data: bytes, filename: str) -> ImageInfo:
    """Validate by content (Pillow decode), never by extension alone."""
    if not data:
        raise ValidationError("empty_file", "Uploaded file is empty.", 400)
    if len(data) > settings.max_upload_bytes:
        raise ValidationError("file_too_large", f"File exceeds the {settings.max_upload_bytes//(1024*1024)} MB limit.", 413)
    try:
        with Image.open(io.BytesIO(data)) as img:
            img.verify()
        with Image.open(io.BytesIO(data)) as img:
            fmt, w_, h_, mode = img.format, img.width, img.height, img.mode
    except (UnidentifiedImageError, Exception) as e:
        if isinstance(e, ValidationError): raise
        raise ValidationError("corrupted_or_unsupported", "File is corrupted or is not a readable PNG/JPEG image.", 415)
    if fmt not in ALLOWED_FORMATS:
        raise ValidationError("unsupported_format", f"Unsupported image format '{fmt}'. Supported: PNG, JPG, JPEG.", 415)
    if w_ <= 0 or h_ <= 0:
        raise ValidationError("invalid_dimensions", "Image has invalid dimensions.", 400)
    return ImageInfo(filename or "upload", fmt, w_, h_, len(data), mode)
