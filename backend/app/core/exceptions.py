class AppError(Exception):
    def __init__(self, code: str, message: str, status_code: int = 400):
        super().__init__(message); self.code, self.message, self.status_code = code, message, status_code
class ValidationError(AppError):
    def __init__(self, code, message, status_code=400): super().__init__(code, message, status_code)
class ModelNotConfiguredError(AppError):
    def __init__(self, message="Classification model is not configured yet."):
        super().__init__("model_not_configured", message, 503)
