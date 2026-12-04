import React from "react"; import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css"; import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard"; import Analyze from "./pages/Analyze"; import History from "./pages/History";
import Evaluation from "./pages/Evaluation"; import SystemInfo from "./pages/SystemInfo"; import About from "./pages/About";
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><BrowserRouter><Routes>
<Route element={<Layout />}><Route index element={<Dashboard />} /><Route path="analyze" element={<Analyze />} /><Route path="history" element={<History />} />
<Route path="evaluation" element={<Evaluation />} /><Route path="system" element={<SystemInfo />} /><Route path="about" element={<About />} /></Route>
</Routes></BrowserRouter></React.StrictMode>);
