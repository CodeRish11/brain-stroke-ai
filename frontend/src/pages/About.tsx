export default function About() { return (<div className="space-y-4"><h1 className="text-2xl font-bold text-navy">About Project</h1>
<div className="space-y-3 rounded-xl bg-white p-5 text-slate-700 shadow-sm">
<p><strong>AI-Based Brain Stroke Detection and Lesion Localization Using CT Images</strong> — a final-year engineering research prototype integrating image upload, validation, config-driven preprocessing, modular stroke classification, and Grad-CAM explainability / segmentation through a FastAPI backend.</p>
<p>Workflow: CT Upload → Validation → Preprocessing → Classification → Localization/XAI → Result → Visualization.</p>
<p>Evaluation principles: patient-level train/validation/test separation, no patient-level leakage, class-wise and failure-case analysis, unseen-patient testing.</p>
<p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">This system is a research and clinical decision-support prototype. It does not replace radiologists and does not provide definitive medical diagnoses.</p>
</div></div>); }
