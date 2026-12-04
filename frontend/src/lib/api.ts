const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/v1";
export interface Health { status: string; app_version: string; classification_model_available: boolean; localization_available: boolean; supported_formats: string[] }
export interface ModelStatus { classification_available: boolean; localization_available: boolean; model_version: string | null; labels: string[]; reason: string | null }
export interface Prediction { result_id: string; prediction: string; confidence: number; probabilities: Record<string, number>; localization_available: boolean; localization_type: string | null; model_version: string; status: string; created_at: string }
async function get<T>(path: string): Promise<T> { const r = await fetch(`${BASE}${path}`); if (!r.ok) throw new Error(`API ${r.status}`); return r.json(); }
export const api = {
  health: () => get<Health>("/health"),
  modelStatus: () => get<ModelStatus>("/models/status"),
  results: () => get<any[]>("/results"),
  evaluation: () => get<{ available: boolean; metrics: any; message?: string }>("/evaluation/metrics"),
  deleteResult: async (id: string) => { await fetch(`${BASE}/results/${id}`, { method: "DELETE" }); },
  predict: async (file: File): Promise<Prediction> => {
    const fd = new FormData(); fd.append("file", file);
    const r = await fetch(`${BASE}/predict`, { method: "POST", body: fd });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(body?.detail?.message ?? body?.detail ?? `Request failed (${r.status})`);
    return body;
  },
};
