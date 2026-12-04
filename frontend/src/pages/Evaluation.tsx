import { useEffect, useState } from "react";
import { api } from "../lib/api";
export default function Evaluation() {
  const [data, setData] = useState<any>(null);
  useEffect(() => { api.evaluation().then(setData).catch(() => setData({ available: false })); }, []);
  return (<div className="space-y-4"><h1 className="text-2xl font-bold text-navy">Model Evaluation</h1>
    {!data?.available ? <div className="rounded-xl bg-white p-5 shadow-sm"><p className="text-slate-600">No evaluation results available yet.</p>
      <p className="mt-2 text-sm text-slate-500">Accuracy, precision, recall/sensitivity, specificity, F1, ROC-AUC, confusion matrix, Dice, IoU and latency will appear here only after a real patient-level evaluation is run and saved by the research team. No example metrics are shown as results.</p>
      <ul className="mt-3 list-disc pl-5 text-sm text-slate-500"><li>False-positive / false-negative analysis: pending real results</li><li>Class-wise performance: pending</li><li>Unseen-patient &amp; external dataset evaluation: pending</li></ul></div>
    : <pre className="overflow-auto rounded-xl bg-white p-5 text-sm shadow-sm">{JSON.stringify(data.metrics, null, 2)}</pre>}
  </div>);
}
