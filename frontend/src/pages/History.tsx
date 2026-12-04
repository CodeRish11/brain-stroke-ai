import { useEffect, useState } from "react";
import { api } from "../lib/api";
export default function History() {
  const [rows, setRows] = useState<any[]>([]); const [q, setQ] = useState("");
  const load = () => { api.results().then(setRows).catch(() => setRows([])); }; useEffect(() => { load(); }, []);
  const filtered = rows.filter(r => JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));
  return (<div className="space-y-4"><h1 className="text-2xl font-bold text-navy">Analysis History</h1>
    <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search records…" className="w-full max-w-md rounded-lg border px-3 py-2" />
    {filtered.length === 0 ? <p className="text-slate-500">No analysis records found.</p> :
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm"><table className="w-full text-left text-sm"><thead><tr className="text-slate-500"><th className="p-3">Time</th><th>File</th><th>Prediction</th><th>Confidence</th><th>Model</th><th></th></tr></thead>
    <tbody>{filtered.map(r => <tr key={r.result_id} className="border-t"><td className="p-3">{new Date(r.created_at).toLocaleString()}</td><td>{r.filename ?? "—"}</td><td>{r.prediction}</td><td>{(r.confidence * 100).toFixed(1)}%</td><td>{r.model_version}</td>
    <td><button className="text-red-600" onClick={async () => { await api.deleteResult(r.result_id); load(); }}>Delete</button></td></tr>)}</tbody></table></div>}
    <p className="text-xs text-slate-500">Records use anonymised IDs; no patient-identifying information is stored.</p></div>);
}
