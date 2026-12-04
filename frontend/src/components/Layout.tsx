import { NavLink, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../lib/api";
const links = [["/","Dashboard"],["/analyze","New CT Analysis"],["/history","Analysis History"],["/evaluation","Model Evaluation"],["/system","System Information"],["/about","About Project"]] as const;
export default function Layout() {
  const [up, setUp] = useState<boolean | null>(null);
  useEffect(() => { api.health().then(() => setUp(true)).catch(() => setUp(false)); }, []);
  return (<div className="min-h-screen">
    <header className="bg-navy text-white shadow"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-3">
      <div className="flex items-center gap-3"><div aria-hidden className="flex h-10 w-10 items-center justify-center rounded-lg bg-medblue font-bold">CT</div>
      <div><p className="font-semibold leading-tight">Brain Stroke Detection &amp; Lesion Localization</p><p className="text-xs text-slate-300">AI research prototype — not a clinical diagnostic tool</p></div></div>
      <span className={`ml-auto rounded-full px-3 py-1 text-xs ${up ? "bg-emerald-500/20 text-emerald-200" : up === false ? "bg-red-500/20 text-red-200" : "bg-slate-500/30"}`}>{up ? "Backend online" : up === false ? "Backend offline" : "Checking…"}</span>
    </div><nav className="bg-white shadow-sm"><div className="mx-auto flex max-w-7xl flex-wrap gap-1 px-4">
      {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `px-3 py-2.5 text-sm ${isActive ? "border-b-2 border-medblue font-semibold text-navy" : "text-slate-600 hover:text-navy"}`}>{label}</NavLink>)}
    </div></nav></header>
    <main className="mx-auto max-w-7xl px-4 py-6"><Outlet /></main>
    <footer className="mx-auto max-w-7xl px-4 pb-8 text-xs text-slate-500">For research and educational purposes only. Results require professional clinical interpretation.</footer>
  </div>);
}
