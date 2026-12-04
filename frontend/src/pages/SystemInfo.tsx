import { useEffect, useState } from "react";
import { api } from "../lib/api";
export default function SystemInfo() {
  const [h, setH] = useState<any>(null); const [m, setM] = useState<any>(null); const [err, setErr] = useState("");
  useEffect(() => { api.health().then(setH).catch(() => setErr("Backend unavailable.")); api.modelStatus().then(setM).catch(() => {}); }, []);
  const Row = ({ k, v }: { k: string; v: any }) => <div className="flex justify-between border-b py-2 text-sm"><span className="text-slate-500">{k}</span><span className="font-medium">{String(v ?? "—")}</span></div>;
  return (<div className="space-y-4"><h1 className="text-2xl font-bold text-navy">System Information</h1>
    {err && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
    <div className="rounded-xl bg-white p-5 shadow-sm"><Row k="Backend health" v={h?.status} /><Row k="API availability" v={h ? "Available" : "Unavailable"} /><Row k="Application / API version" v={h?.app_version} />
    <Row k="Classification model available" v={m?.classification_available} /><Row k="Localization / XAI available" v={m?.localization_available} /><Row k="Model version" v={m?.model_version} /><Row k="Model labels (from config)" v={m?.labels?.length ? m.labels.join(", ") : "Not configured"} /><Row k="Supported formats" v={h?.supported_formats?.join(", ")} /></div></div>);
}
