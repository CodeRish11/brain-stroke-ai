import { useRef, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api, Prediction } from "../lib/api";
const MAX = 10 * 1024 * 1024;
export default function Analyze() {
  const [file, setFile] = useState<File | null>(null); const [preview, setPreview] = useState(""); const [dims, setDims] = useState("");
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false); const [result, setResult] = useState<Prediction | null>(null);
  const input = useRef<HTMLInputElement>(null);
  function pick(f: File | undefined) {
    setError(""); setResult(null); if (!f) return;
    if (!/\.(png|jpe?g)$/i.test(f.name)) return setError("Unsupported file type. Please choose a PNG, JPG or JPEG image.");
    if (f.size > MAX) return setError("This image is larger than 10 MB. Please choose a smaller PNG, JPG or JPEG image.");
    if (f.size === 0) return setError("This file is empty. Please choose a valid CT image.");
    setFile(f); const url = URL.createObjectURL(f); setPreview(url);
    const img = new Image(); img.onload = () => setDims(`${img.naturalWidth} × ${img.naturalHeight}px`); img.src = url;
  }
  async function analyze() { if (!file) return; setBusy(true); setError(""); try { setResult(await api.predict(file)); } catch (e: any) { setError(e.message); } finally { setBusy(false); } }
  const data = result ? Object.entries(result.probabilities).map(([name, v]) => ({ name, probability: +(v * 100).toFixed(2) })) : [];
  return (<div className="space-y-6"><h1 className="text-2xl font-bold text-navy">New CT Analysis</h1>
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-xl bg-white p-5 shadow-sm">
        <div onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); pick(e.dataTransfer.files[0]); }} className="rounded-lg border-2 border-dashed border-slate-300 p-8 text-center">
          <p className="mb-3 text-slate-600">Drag &amp; drop a CT image here, or</p>
          <button onClick={() => input.current?.click()} className="rounded-lg bg-navy px-4 py-2 text-white">Browse files</button>
          <input ref={input} type="file" accept=".png,.jpg,.jpeg" className="hidden" onChange={e => pick(e.target.files?.[0])} />
          <p className="mt-3 text-xs text-slate-500">PNG, JPG, JPEG · max 10 MB · validated again on the server by content, not extension</p></div>
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {busy && <p role="status" className="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">Analyzing CT image… Please wait and do not remove or replace the image.</p>}
        {preview && <div className="mt-4 space-y-2"><img src={preview} alt="CT preview" className="max-h-80 w-full rounded-lg object-contain bg-slate-900" />
          <p className="text-sm text-slate-600">{file?.name} · {file ? (file.size / 1024).toFixed(1) : 0} KB · {dims}</p>
          <div className="flex gap-2"><button onClick={analyze} disabled={busy} className="rounded-lg bg-medblue px-5 py-2 font-medium text-white disabled:opacity-50">{busy ? "Analyzing…" : "Analyze CT Image"}</button>
          <button onClick={() => { setFile(null); setPreview(""); setResult(null); }} disabled={busy} className="rounded-lg border px-4 py-2 disabled:opacity-50">Remove / replace</button></div></div>}
      </section>
      <section className="rounded-xl bg-white p-5 shadow-sm"><h2 className="mb-3 font-semibold text-navy">Classification result</h2>
        {!result ? <p className="text-sm text-slate-500">No result yet. If no trained model is configured, the server will say so — no prediction is ever fabricated.</p> :
        <div className="space-y-3"><p className="text-xl font-semibold">{result.prediction} <span className="text-base font-normal text-slate-500">({(result.confidence * 100).toFixed(1)}% confidence)</span></p>
          <div className="h-56"><ResponsiveContainer><BarChart data={data}><XAxis dataKey="name" /><YAxis unit="%" /><Tooltip /><Bar dataKey="probability" fill="#2563eb" /></BarChart></ResponsiveContainer></div>
          <p className="text-sm text-slate-600">Model version: {result.model_version} · Localization: {result.localization_available ? result.localization_type : "Unavailable"}</p></div>}
      </section></div>
    <section className="rounded-xl bg-white p-5 shadow-sm"><h2 className="mb-2 font-semibold text-navy">Original vs. explainability overlay</h2>
      <p className="text-sm text-slate-600">{result?.localization_available ? "Compare the original CT (left, above) with the Grad-CAM overlay provided by the server. Grad-CAM highlights regions influencing the prediction — it is not an exact lesion segmentation boundary." : "Localization/XAI is not configured, so no heatmap or mask is shown."}</p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Disclaimer: research and educational use only. This output is not a diagnosis and requires professional clinical interpretation.</p></section>
  </div>);
}
