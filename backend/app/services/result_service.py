import json, uuid
from datetime import datetime, timezone
from pathlib import Path
from ..core.config import settings

class ResultService:
    def __init__(self): self.dir = Path(settings.results_dir); self.dir.mkdir(parents=True, exist_ok=True)
    def create_id(self): return str(uuid.uuid4())  # anonymised; no patient identifiers stored
    def now(self): return datetime.now(timezone.utc).isoformat()
    def save(self, record: dict):
        (self.dir / f"{record['result_id']}.json").write_text(json.dumps(record, indent=2)); return record
    def get(self, rid: str):
        p = self.dir / f"{rid}.json"
        return json.loads(p.read_text()) if p.exists() else None
    def list(self): return [json.loads(p.read_text()) for p in sorted(self.dir.glob("*.json"), reverse=True)]
    def delete(self, rid: str):
        p = self.dir / f"{rid}.json"
        if p.exists(): p.unlink(); return True
        return False
