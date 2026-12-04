# ML modules
Each module exposes a documented interface; the backend depends only on these interfaces.
- classification: provide `model_definition.build_model(num_classes)` + `model_config.json` (labels/input/mean/std from training).
- xai: Grad-CAM target layer is architecture-specific; select it in backend xai service once architecture is final.
- evaluation: use **patient-level** splits only; never split slices of one patient across train/test.
