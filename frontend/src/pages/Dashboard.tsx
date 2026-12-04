import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, ModelStatus } from "../lib/api";
export default function Dashboard() {
  const [results, setResults] = useState<any[]>([]); const [model, setModel] = useState<ModelStatus | null>(null); const [err, setErr] = useState("");
  useEffect(() => { api.results().then(setResults).catch(() => setErr("Backend unavailable — showing empty state.")); api.modelStatus().then(setModel).catch(() => {}); }, []);
  const Card = ({ label, value }: { label: string; value: number | string }) => <div className="rounded-xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">{label}</p><p className="mt-1 text-3xl font-semibold text-navy">{value}</p></div>;
  return (<div className="space-y-6">
    <section className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-2xl font-bold text-navy">Welcome</h1><p className="text-slate-600">Upload a brain CT image for AI-assisted research analysis.</p></div>
    <Link to="/analyze" className="rounded-lg bg-medblue px-5 py-2.5 font-medium text-white hover:bg-blue-700">+ New Analysis</Link></section>
    {err && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{err}</p>}
    <section className="grid gap-4 sm:grid-cols-3"><Card label="Total analyses performed" value={results.length} /><Card label="Successful analyses" value={results.filter(r => r.status === "success").length} /><Card label="Classification model" value={model ? (model.classification_available ? "Available" : "Not configured") : "—"} /></section>
    <section className="rounded-xl bg-white p-5 shadow-sm"><h2 className="mb-3 font-semibold text-navy">Model availability</h2>
      {model ? <p className="text-sm text-slate-600">{model.classification_available ? `Version ${model.model_version}` : `Classification model is not configured yet.${model.reason ? " " + model.reason : ""}`} · Localization/XAI: {model.localization_available ? "Available (Grad-CAM)" : "Unavailable"}</p> : <p className="text-sm text-slate-500">Status unavailable.</p>}</section>
    <section className="rounded-xl bg-white p-5 shadow-sm"><h2 className="mb-3 font-semibold text-navy">Recent analyses</h2>
      {results.length === 0 ? <p className="text-sm text-slate-500">No analyses yet. Run your first analysis to see it here.</p> :
      <table className="w-full text-left text-sm"><thead><tr className="text-slate-500"><th className="py-2">Time</th><th>Prediction</th><th>Confidence</th><th>Status</th></tr></thead>
      <tbody>{results.slice(0, 10).map(r => <tr key={r.result_id} className="border-t"><td className="py-2">{new Date(r.created_at).toLocaleString()}</td><td>{r.prediction}</td><td>{(r.confidence * 100).toFixed(1)}%</td><td>{r.status}</td></tr>)}</tbody></table>}</section>
  </div>);
}
