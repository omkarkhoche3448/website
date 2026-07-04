import { useState, useEffect, useRef } from "react";
import Head from "next/head";
import { motion } from "framer-motion";
import {
  ArrowRight, Sparkles, Sun, Moon,
  Bot, Activity, DollarSign, Clock, AlertTriangle,
  Eye, Shield, Network,
  Cpu, ShieldCheck, GitBranch, CheckCircle2, X,
  Workflow as WorkflowIcon,
} from "lucide-react";

type Theme = "dark" | "light";

/* ─── CSS ─────────────────────────────────────────────────────────────────── */

const PAGE_CSS = `
/* ── Variables ──────────────────────────────────────────────────────────── */
#lp2[data-theme="light"] {
  --bg:#f7f7f6; --fg:#0a0a0b;
  --surface:#ffffff; --surface-elev:#ffffff;
  --muted:#5a6373;
  --glass-bg:rgba(255,255,255,0.70); --glass-bd:rgba(15,23,42,0.08);
  --blue:#2f6df6; --cyan:#0099cc; --green:#18b87a;
  --purple:#8b5cf6; --orange:#f59e0b; --red:#ff4d4f;
  --grid:rgba(15,23,42,0.06); --glow:rgba(47,109,246,0.18);
  --hero-grad:
    radial-gradient(1200px 600px at 50% -10%,rgba(47,109,246,.16),transparent 60%),
    radial-gradient(900px 500px at 100% 0%,rgba(0,153,204,.10),transparent 60%),
    radial-gradient(800px 500px at 0% 30%,rgba(139,92,246,.06),transparent 60%);
  --text-grad:linear-gradient(135deg,#2563eb 0%,#3b82f6 50%,#60a5fa 100%);
  --nav-bg:rgba(247,247,246,0.88);
  --btn-blue-bg:#2f6df6; --btn-blue-fg:#fff;
  --btn-ghost-bg:rgba(255,255,255,0.6); --btn-ghost-fg:#0a0a0b; --btn-ghost-bd:rgba(15,23,42,0.18);
  --nav-contact-bg:#0a0a0b; --nav-contact-fg:#f7f7f6;
  --divider:rgba(15,23,42,0.08);
}
#lp2[data-theme="dark"] {
  --bg:#050505; --fg:#f5f7fa;
  --surface:#111318; --surface-elev:#161922;
  --muted:#8a93a6;
  --glass-bg:rgba(17,19,24,0.55); --glass-bd:rgba(255,255,255,0.08);
  --blue:#2f6df6; --cyan:#00d1ff; --green:#18b87a;
  --purple:#8b5cf6; --orange:#f59e0b; --red:#ff4d4f;
  --grid:rgba(120,160,220,0.06); --glow:rgba(47,109,246,0.35);
  --hero-grad:
    radial-gradient(1200px 700px at 50% -10%,rgba(47,109,246,.28),transparent 60%),
    radial-gradient(900px 500px at 100% 10%,rgba(0,209,255,.14),transparent 60%),
    radial-gradient(900px 600px at 0% 40%,rgba(139,92,246,.10),transparent 60%);
  --text-grad:linear-gradient(135deg,#60a5fa 0%,#3b82f6 50%,#2563eb 100%);
  --nav-bg:rgba(5,5,5,0.82);
  --btn-blue-bg:#2f6df6; --btn-blue-fg:#fff;
  --btn-ghost-bg:rgba(17,19,24,0.40); --btn-ghost-fg:#f5f7fa; --btn-ghost-bd:rgba(255,255,255,0.18);
  --nav-contact-bg:#f5f7fa; --nav-contact-fg:#050505;
  --divider:rgba(255,255,255,0.06);
}

/* ── Base ─────────────────────────────────────────────────────────────────── */
#lp2 * { box-sizing:border-box; margin:0; padding:0; }
#lp2 {
  font-family:'Inter',system-ui,-apple-system,sans-serif;
  background:var(--bg); color:var(--fg);
  -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
  overflow-x:hidden; min-height:100vh;
}
#lp2 a { color:inherit; text-decoration:none; }

/* ── Utilities ────────────────────────────────────────────────────────────── */
#lp2 .glass {
  background:var(--glass-bg);
  backdrop-filter:blur(18px) saturate(140%);
  -webkit-backdrop-filter:blur(18px) saturate(140%);
  border:1px solid var(--glass-bd);
  border-radius:0.75rem;
}
#lp2 .glass-strong {
  background:var(--surface);
  backdrop-filter:blur(24px) saturate(160%);
  -webkit-backdrop-filter:blur(24px) saturate(160%);
  border:1px solid var(--glass-bd);
  border-radius:0.75rem;
}
#lp2 .grid-mesh {
  background-image:
    linear-gradient(to right, var(--grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid) 1px, transparent 1px);
  background-size:56px 56px;
}
#lp2 .grid-mesh-fine {
  background-image:
    linear-gradient(to right, var(--grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid) 1px, transparent 1px);
  background-size:28px 28px;
}
#lp2 .grad-text {
  background:var(--text-grad);
  -webkit-background-clip:text; background-clip:text; color:transparent;
}
#lp2 .chip {
  display:inline-flex; align-items:center; gap:0.5rem;
  padding:0.4rem 0.8rem; border-radius:999px;
  border:1px solid var(--glass-bd); background:var(--glass-bg);
  font-size:0.72rem; letter-spacing:0.12em; text-transform:uppercase;
  color:var(--muted); backdrop-filter:blur(12px);
}
#lp2 .chip-dot {
  width:6px; height:6px; border-radius:999px;
  background:var(--cyan); box-shadow:0 0 12px var(--cyan);
}
#lp2 .chip-dot.blink { animation:lp2-blink 1.6s ease-in-out infinite; }
#lp2 .mono {
  font-family:'JetBrains Mono','Fira Code',ui-monospace,monospace;
  letter-spacing:0.04em;
}
#lp2 .section-wrap {
  position:relative; isolation:isolate; overflow:hidden;
}
#lp2 .center-stack {
  display:flex; flex-direction:column; align-items:center; text-align:center;
}
#lp2 .divider-fade {
  height:1px;
  background:linear-gradient(90deg,transparent,var(--glass-bd) 20%,var(--glass-bd) 80%,transparent);
}

/* ── Buttons ──────────────────────────────────────────────────────────────── */
#lp2 .btn {
  display:inline-flex; align-items:center; justify-content:center; gap:0.4rem;
  border:none; border-radius:0.6rem; cursor:pointer; font-size:0.95rem;
  font-weight:500; font-family:inherit;
  transition:transform .4s cubic-bezier(.2,.8,.2,1), box-shadow .4s ease, background .3s ease;
  text-decoration:none;
}
#lp2 .btn:hover { transform:translateY(-1px); }
#lp2 .btn-blue {
  background:var(--btn-blue-bg); color:var(--btn-blue-fg);
  padding:0 1.5rem; height:3rem;
}
#lp2 .btn-blue:hover {
  box-shadow:0 0 0 1px rgba(47,109,246,.4), 0 12px 40px -10px var(--glow);
}
#lp2 .btn-ghost {
  background:var(--btn-ghost-bg); color:var(--btn-ghost-fg);
  border:1px solid var(--btn-ghost-bd);
  padding:0 1.5rem; height:3rem;
}
#lp2 .btn-sm {
  height:2.25rem; padding:0 1rem; font-size:0.875rem; border-radius:0.5rem;
}
#lp2 .btn-nav-contact {
  background:var(--nav-contact-bg); color:var(--nav-contact-fg);
  padding:0 1rem; height:2.25rem; font-size:0.875rem; border-radius:0.5rem;
  border:none;
}

/* ── Navbar ───────────────────────────────────────────────────────────────── */
#lp2 .nav-outer {
  position:fixed; inset-inline:0; top:0; z-index:50;
  display:flex; justify-content:center; padding:1rem 1rem 0;
}
#lp2 .nav-inner {
  display:flex; width:100%; max-width:72rem;
  align-items:center; justify-content:space-between;
  border-radius:1rem; padding:0.625rem 1rem;
  transition:all 0.5s ease;
}
#lp2 .nav-inner.scrolled {
  background:var(--nav-bg);
  backdrop-filter:blur(24px) saturate(160%);
  -webkit-backdrop-filter:blur(24px) saturate(160%);
  border:1px solid var(--glass-bd);
  box-shadow:0 0 0 1px var(--glass-bd), 0 0 40px -8px var(--glow);
}
#lp2 .nav-logo {
  display:flex; align-items:center; gap:0.625rem; font-weight:600;
  letter-spacing:-0.02em; font-size:0.95rem;
}
#lp2 .nav-logo-img {
  width:1.75rem; height:1.75rem; border-radius:999px; object-fit:cover;
}
#lp2 .nav-logo-muted { color:var(--muted); font-weight:400; }
#lp2 .nav-links {
  display:none; align-items:center; gap:0.25rem;
}
@media(min-width:768px){ #lp2 .nav-links { display:flex; } }
#lp2 .nav-link {
  padding:0.375rem 0.75rem; border-radius:0.5rem; font-size:0.875rem;
  color:var(--muted); transition:color 0.2s ease;
}
#lp2 .nav-link:hover { color:var(--fg); }
#lp2 .nav-right { display:flex; align-items:center; gap:0.5rem; }
#lp2 .nav-theme-btn {
  display:flex; align-items:center; justify-content:center;
  width:2.25rem; height:2.25rem; border-radius:0.5rem;
  background:var(--glass-bg); border:1px solid var(--glass-bd);
  color:var(--muted); cursor:pointer; transition:color .2s ease;
}
#lp2 .nav-theme-btn:hover { color:var(--fg); }
@media(max-width:767px){ #lp2 .nav-theme-btn { display:none; } }
@media(max-width:767px){ #lp2 .nav-contact-btn { display:none; } }
/* hamburger */
#lp2 .nav-hamburger {
  display:none; align-items:center; justify-content:center;
  width:2.25rem; height:2.25rem; border-radius:0.5rem;
  background:var(--glass-bg); border:1px solid var(--glass-bd);
  color:var(--fg); cursor:pointer;
}
@media(max-width:767px){ #lp2 .nav-hamburger { display:flex; } }
/* mobile dropdown */
#lp2 .nav-mobile-menu {
  position:fixed; inset-inline:0; top:0; z-index:49;
  padding-top:5rem; padding-inline:1rem;
}
#lp2 .nav-mobile-inner {
  background:var(--nav-bg); backdrop-filter:blur(24px) saturate(160%);
  -webkit-backdrop-filter:blur(24px) saturate(160%);
  border:1px solid var(--glass-bd); border-radius:1rem;
  padding:0.75rem 0.5rem; display:flex; flex-direction:column; gap:0.25rem;
}
#lp2 .nav-mobile-link {
  display:block; padding:0.75rem 1rem; border-radius:0.5rem;
  font-size:0.9375rem; color:var(--muted);
  transition:background 0.15s ease, color 0.15s ease;
}
#lp2 .nav-mobile-link:hover { background:var(--glass-bg); color:var(--fg); }
#lp2 .nav-mobile-divider {
  height:1px; background:var(--glass-bd); margin:0.375rem 0.5rem;
}
#lp2 .nav-mobile-cta {
  margin:0.25rem 0.5rem 0; padding:0.75rem 1rem;
  background:var(--nav-contact-bg); color:var(--nav-contact-fg);
  border-radius:0.5rem; font-size:0.9375rem; font-weight:500;
  text-align:center; border:none; cursor:pointer; width:calc(100% - 1rem);
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */
#lp2 .hero-section {
  min-height:92svh; display:flex; align-items:center; justify-content:center;
  padding-top:5rem; padding-bottom:2.5rem; position:relative; overflow:hidden;
}
#lp2 .hero-bg-grad {
  position:absolute; inset:0; z-index:-3;
  background:var(--hero-grad);
}
#lp2 .hero-grid {
  position:absolute; inset:0; z-index:-2;
  background-image:
    linear-gradient(to right, var(--grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid) 1px, transparent 1px);
  background-size:56px 56px;
  mask-image:radial-gradient(ellipse 70% 60% at 50% 50%,#000 30%,transparent 80%);
  -webkit-mask-image:radial-gradient(ellipse 70% 60% at 50% 50%,#000 30%,transparent 80%);
}
#lp2 .hero-center-fade {
  position:absolute; inset:0; z-index:-1; pointer-events:none;
  background:radial-gradient(ellipse 55% 45% at 50% 50%,var(--bg) 25%,transparent 70%);
}
#lp2 .hero-content {
  position:relative; z-index:10;
  max-width:56rem; width:100%; margin:0 auto;
  display:flex; flex-direction:column; align-items:center; text-align:center;
  padding:0 1.5rem;
}
#lp2 .hero-h1 {
  margin-top:1.5rem;
  font-size:clamp(2.25rem,7vw,3.75rem);
  font-weight:600; line-height:1.05; letter-spacing:-0.03em;
  text-wrap:balance;
}
#lp2 .hero-lede {
  margin-top:1.25rem; max-width:44rem;
  font-size:clamp(1rem,2vw,1.125rem);
  color:var(--muted); text-wrap:balance; line-height:1.65;
}
#lp2 .hero-ctas {
  margin-top:2.25rem;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:0.75rem;
}
#lp2 .hero-pills {
  margin-top:2.5rem;
  display:flex; flex-wrap:wrap; align-items:center; justify-content:center;
  gap-x:1.5rem; gap-y:0.5rem; gap:1.5rem 1rem;
  font-size:0.75rem; text-transform:uppercase; letter-spacing:0.14em; color:var(--muted);
}
#lp2 .hero-pill {
  display:inline-flex; align-items:center; gap:0.5rem;
}
#lp2 .hero-dot {
  width:0.25rem; height:0.25rem; border-radius:999px;
  background:var(--cyan); box-shadow:0 0 10px var(--cyan);
}

/* ── Section ──────────────────────────────────────────────────────────────── */
#lp2 .section {
  padding:5rem 0; position:relative; overflow:hidden; isolation:isolate;
}
@media(min-width:768px){ #lp2 .section { padding:7rem 0; } }
#lp2 .section-inner { max-width:72rem; margin:0 auto; padding:0 1.5rem; }
#lp2 .section-header {
  display:flex; flex-direction:column; align-items:center; text-align:center;
  max-width:48rem; margin:0 auto;
}
#lp2 .section-header.wide { max-width:none; }
#lp2 .section-eyebrow { /* chip styles applied inline */ }
#lp2 .section-h2 {
  margin-top:1.75rem;
  font-size:clamp(1.75rem,4.5vw,3rem);
  font-weight:600; line-height:1.08; letter-spacing:-0.03em; text-wrap:balance;
}
#lp2 .section-sub {
  margin-top:1.75rem; max-width:36rem;
  font-size:clamp(0.9rem,1.5vw,1.1rem); color:var(--muted); line-height:1.65; text-wrap:balance;
}
#lp2 .section-sub.wide { max-width:none; white-space:nowrap; }

/* ── Cards ────────────────────────────────────────────────────────────────── */
#lp2 .card-grid-5 {
  display:grid; grid-template-columns:1fr;
  gap:0.75rem; margin-top:3rem;
}
@media(min-width:640px){ #lp2 .card-grid-5 { grid-template-columns:repeat(3,1fr); } }
@media(min-width:1024px){ #lp2 .card-grid-5 { grid-template-columns:repeat(5,1fr); } }

#lp2 .card-grid-3 {
  display:grid; grid-template-columns:1fr; gap:1.5rem; margin-top:3rem;
}
@media(min-width:1024px){ #lp2 .card-grid-3 { grid-template-columns:repeat(3,1fr); } }

#lp2 .card-grid-4 {
  display:grid; grid-template-columns:1fr; gap:1rem; margin-top:3rem;
}
@media(min-width:768px){ #lp2 .card-grid-4 { grid-template-columns:repeat(2,1fr); } }
@media(min-width:1024px){ #lp2 .card-grid-4 { grid-template-columns:repeat(4,1fr); } }

#lp2 .card-grid-2 {
  display:grid; grid-template-columns:1fr; gap:1.5rem; margin-top:3rem;
}
@media(min-width:768px){ #lp2 .card-grid-2 { grid-template-columns:repeat(2,1fr); } }

#lp2 .metric-card { padding:1rem; cursor:pointer; }
#lp2 .metric-label {
  font-size:0.625rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--muted);
  margin-bottom:0.75rem;
  font-family:'JetBrains Mono','Fira Code',ui-monospace,monospace;
}
#lp2 .metric-row { display:flex; align-items:center; gap:0.75rem; }
#lp2 .metric-icon {
  display:flex; align-items:center; justify-content:center;
  width:2.25rem; height:2.25rem; flex-shrink:0; border-radius:0.5rem;
}
#lp2 .metric-val { font-size:1.5rem; font-weight:600; letter-spacing:-0.02em; line-height:1; }
#lp2 .metric-sub { margin-top:0.125rem; font-size:0.6875rem; color:var(--muted); }

#lp2 .feat-card { padding:1.5rem; cursor:pointer; }
#lp2 .feat-card h3 { margin-top:1rem; font-size:1.125rem; font-weight:500; }
#lp2 .feat-card p { margin-top:0.5rem; font-size:0.875rem; color:var(--muted); line-height:1.6; }

#lp2 .step-card {
  padding:1.5rem; cursor:pointer; position:relative; overflow:hidden;
}
#lp2 .step-num {
  font-size:0.625rem; letter-spacing:0.12em; text-transform:uppercase;
  color:var(--cyan); margin-bottom:1rem;
  font-family:'JetBrains Mono','Fira Code',ui-monospace,monospace;
}
#lp2 .step-card h3 { margin-top:1rem; font-size:1rem; font-weight:500; }
#lp2 .step-card p { margin-top:0.5rem; font-size:0.875rem; color:var(--muted); line-height:1.6; }
#lp2 .step-sweep {
  position:absolute; bottom:0; left:0; right:0; height:1px; overflow:hidden;
}
#lp2 .step-sweep-line {
  height:100%; width:33%;
  background:linear-gradient(90deg,transparent,var(--cyan),transparent);
}

/* ── Dept Table ───────────────────────────────────────────────────────────── */
#lp2 .dept-table { margin-top:2.5rem; overflow:hidden; }
#lp2 .dept-header {
  display:flex; align-items:center; justify-content:space-between;
  border-bottom:1px solid var(--glass-bd); padding:0.75rem 1.25rem;
}
#lp2 .dept-live { display:flex; align-items:center; gap:0.5rem; }
#lp2 .dept-grid {
  display:grid; grid-template-columns:repeat(2,1fr);
  gap:0 1.5rem; padding:1.25rem;
}
@media(min-width:768px){ #lp2 .dept-grid { grid-template-columns:repeat(4,1fr); } }
#lp2 .dept-row {
  display:flex; align-items:center; justify-content:space-between;
  border-bottom:1px solid rgba(120,140,180,0.1); padding:0.625rem 0;
}
#lp2 .dept-row:last-child { border-bottom:none; }
#lp2 .dept-name { display:flex; align-items:center; gap:0.5rem; font-size:0.875rem; }
#lp2 .dept-dot { width:0.375rem; height:0.375rem; border-radius:999px; }
#lp2 .dept-count {
  font-size:0.75rem; color:var(--muted);
  font-family:'JetBrains Mono','Fira Code',ui-monospace,monospace;
}

/* ── Analytics ────────────────────────────────────────────────────────────── */
#lp2 .analytics-grid {
  display:grid; grid-template-columns:1fr; gap:1.5rem; margin-top:3rem;
}
@media(min-width:1024px){ #lp2 .analytics-grid { grid-template-columns:2fr 1fr; } }
#lp2 .big-graph-card { padding:1.5rem; cursor:pointer; overflow:hidden; }
#lp2 .graph-header { display:flex; align-items:flex-start; justify-content:space-between; }
#lp2 .graph-label {
  font-size:0.6875rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--muted);
  font-family:'JetBrains Mono','Fira Code',ui-monospace,monospace;
}
#lp2 .graph-val { margin-top:0.25rem; font-size:1.875rem; font-weight:600; letter-spacing:-0.02em; }
#lp2 .graph-val span { color:var(--muted); font-size:1.25rem; }
#lp2 .graph-legend { display:flex; gap:1rem; font-size:0.6875rem; }
#lp2 .graph-legend-item {
  display:flex; align-items:center; gap:0.375rem; color:var(--muted);
}
#lp2 .graph-legend-dot { width:0.375rem; height:0.375rem; border-radius:999px; }
#lp2 .kpi-stack { display:flex; flex-direction:column; gap:1rem; }
#lp2 .kpi-card {
  display:flex; align-items:center; justify-content:space-between;
  padding:1.25rem; cursor:pointer;
}
#lp2 .kpi-label {
  font-size:0.625rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--muted);
  font-family:'JetBrains Mono','Fira Code',ui-monospace,monospace;
}
#lp2 .kpi-val { margin-top:0.25rem; font-size:1.5rem; font-weight:600; letter-spacing:-0.02em; }
#lp2 .kpi-delta { font-size:0.6875rem; font-family:'JetBrains Mono','Fira Code',ui-monospace,monospace; }

/* ── Quote cards ──────────────────────────────────────────────────────────── */
#lp2 .quote-card {
  padding:1.75rem; display:flex; flex-direction:column; position:relative;
}
#lp2 .quote-accent {
  position:absolute; top:-1px; left:1.5rem; right:1.5rem; height:1px;
  background:linear-gradient(90deg,transparent,var(--cyan),transparent);
}
#lp2 .quote-text {
  flex:1; font-size:1.125rem; line-height:1.7; color:var(--fg);
}
#lp2 .quote-attr {
  margin-top:2rem; font-size:0.6875rem; letter-spacing:0.12em; text-transform:uppercase;
  color:var(--muted);
  font-family:'JetBrains Mono','Fira Code',ui-monospace,monospace;
}

/* ── CTA section ──────────────────────────────────────────────────────────── */
#lp2 .cta-section {
  padding:6rem 0 8rem; position:relative; overflow:hidden; isolation:isolate;
  display:flex; align-items:center;
}

/* ── Modal ────────────────────────────────────────────────────────────────── */
#lp2 .modal-backdrop {
  position:fixed; inset:0; z-index:200;
  background:rgba(0,0,0,0.6);
  backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px);
  display:flex; align-items:center; justify-content:center; padding:1.5rem;
}
#lp2 .modal-box {
  position:relative; width:100%; max-width:40rem; overflow:hidden;
  border-radius:1rem; border:1px solid var(--glass-bd);
  background:var(--surface-elev);
}
#lp2 .modal-grad {
  position:absolute; inset:0; pointer-events:none;
  background:
    radial-gradient(ellipse 80% 50% at 50% 0%,rgba(47,109,246,0.12),transparent 70%);
}
#lp2 .modal-grid {
  position:absolute; inset:0; pointer-events:none; opacity:0.2;
  background-image:
    linear-gradient(to right,var(--grid) 1px,transparent 1px),
    linear-gradient(to bottom,var(--grid) 1px,transparent 1px);
  background-size:28px 28px;
}
#lp2 .modal-inner { position:relative; padding:2rem; }
#lp2 .modal-close {
  position:absolute; top:1rem; right:1rem;
  background:var(--glass-bg); border:1px solid var(--glass-bd); border-radius:0.5rem;
  width:2rem; height:2rem; display:flex; align-items:center; justify-content:center;
  cursor:pointer; color:var(--muted); transition:color .2s;
}
#lp2 .modal-close:hover { color:var(--fg); }
#lp2 .modal-title { text-align:center; font-size:1.5rem; font-weight:600; letter-spacing:-0.02em; margin-top:0.75rem; }
#lp2 .modal-sub { text-align:center; font-size:0.875rem; color:var(--muted); margin-top:0.5rem; }
#lp2 .modal-form { display:grid; grid-template-columns:1fr; gap:1rem; margin-top:1.5rem; }
@media(min-width:640px){ #lp2 .modal-form { grid-template-columns:1fr 1fr; } }
#lp2 .modal-field { display:flex; flex-direction:column; gap:0.375rem; }
#lp2 .modal-field.full { grid-column:1/-1; }
#lp2 .modal-label {
  font-size:0.6875rem; letter-spacing:0.1em; text-transform:uppercase; color:var(--muted);
  font-family:'JetBrains Mono','Fira Code',ui-monospace,monospace;
}
#lp2 .modal-input, #lp2 .modal-select, #lp2 .modal-textarea {
  background:var(--glass-bg); border:1px solid var(--glass-bd); border-radius:0.5rem;
  color:var(--fg); font-family:inherit; font-size:0.9rem; padding:0.625rem 0.75rem;
  outline:none; transition:border-color .2s;
  backdrop-filter:blur(8px);
}
#lp2 .modal-input:focus, #lp2 .modal-select:focus, #lp2 .modal-textarea:focus {
  border-color:var(--blue);
}
#lp2 .modal-input::placeholder, #lp2 .modal-textarea::placeholder { color:var(--muted); }
#lp2 .modal-textarea { resize:vertical; min-height:5rem; }
#lp2 .modal-footer {
  display:flex; align-items:center; justify-content:space-between; gap:0.75rem;
  grid-column:1/-1; margin-top:0.25rem;
}
#lp2 .modal-note { font-size:0.75rem; color:var(--muted); }
#lp2 .modal-success {
  display:flex; flex-direction:column; align-items:center; gap:0.75rem; padding:3rem 0;
}
#lp2 .modal-success p { font-size:0.875rem; color:var(--muted); }

/* ── Section bg colors ────────────────────────────────────────────────────── */
#lp2 .bg-blue-tint {
  background:linear-gradient(180deg,
    var(--bg) 0%,
    color-mix(in srgb, var(--blue) 6%, var(--bg)) 50%,
    var(--bg) 100%
  );
}
#lp2 .bg-surface-tint {
  background:linear-gradient(180deg,
    var(--bg) 0%,
    var(--surface) 100%
  );
}
#lp2 .bg-purple-tint {
  background:linear-gradient(180deg,
    var(--bg) 0%,
    color-mix(in srgb, var(--purple) 5%, var(--bg)) 50%,
    var(--bg) 100%
  );
}
#lp2 .bg-blue-both-tint {
  background:linear-gradient(180deg,
    color-mix(in srgb, var(--blue) 8%, var(--bg)) 0%,
    var(--bg) 50%,
    color-mix(in srgb, var(--blue) 8%, var(--bg)) 100%
  );
}

/* ── Keyframes ────────────────────────────────────────────────────────────── */
@keyframes lp2-blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
@keyframes lp2-signal-sweep { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }
@keyframes lp2-spin { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }

/* ── Integrations ─────────────────────────────────────────────────────────── */
#lp2 .integ-grid {
  display:grid; grid-template-columns:repeat(3,1fr);
  gap:0.5rem; max-width:56rem; margin-left:auto; margin-right:auto;
}
@media(min-width:480px){ #lp2 .integ-grid { grid-template-columns:repeat(4,1fr); } }
@media(min-width:768px){ #lp2 .integ-grid { grid-template-columns:repeat(6,1fr); } }
@media(min-width:1024px){ #lp2 .integ-grid { grid-template-columns:repeat(8,1fr); } }
#lp2 .integ-item {
  display:flex; flex-direction:column; align-items:center; gap:0.5rem;
  padding:1rem 0.5rem; border-radius:0.75rem; cursor:pointer;
  transition:background 0.2s ease;
}
#lp2 .integ-item:hover { background:var(--glass-bg); }
#lp2 .integ-item.dimmed { opacity:0.35; cursor:default; pointer-events:none; }
#lp2 .integ-logo { width:2.25rem; height:2.25rem; object-fit:contain; border-radius:0.5rem; }
#lp2 .integ-name { font-size:0.6875rem; color:var(--muted); text-align:center; line-height:1.3; }
#lp2 .integ-divider {
  height:1px; max-width:56rem; margin:1.75rem auto;
  background:linear-gradient(90deg,transparent,var(--glass-bd) 20%,var(--glass-bd) 80%,transparent);
}

/* ── Pricing ──────────────────────────────────────────────────────────────── */
#lp2 .pricing-card {
  position:relative; border-radius:1rem; overflow:hidden; margin-top:2.5rem;
  border:1px solid rgba(47,109,246,0.4); background:var(--surface-elev);
}
#lp2 .pricing-card-top {
  display:grid; grid-template-columns:1fr; gap:1.5rem;
  padding:2rem 2rem 1.5rem; position:relative;
}
@media(min-width:768px){ #lp2 .pricing-card-top { grid-template-columns:1fr 240px; } }
#lp2 .pricing-ctas { display:flex; flex-direction:column; gap:0.75rem; justify-content:center; }
#lp2 .pricing-ctas .btn { width:100%; justify-content:center; }
#lp2 .pricing-card-features { padding:1.5rem 2rem 2rem; border-top:1px solid var(--glass-bd); }
#lp2 .pricing-feat-label {
  font-size:0.6875rem; letter-spacing:0.14em; text-transform:uppercase; color:var(--muted); margin-bottom:1.5rem;
}
#lp2 .pricing-feat-grid {
  display:grid; grid-template-columns:1fr; gap:1.5rem;
}
@media(min-width:640px){ #lp2 .pricing-feat-grid { grid-template-columns:repeat(2,1fr); } }
@media(min-width:1024px){ #lp2 .pricing-feat-grid { grid-template-columns:repeat(4,1fr); } }
#lp2 .pricing-col-title {
  display:flex; align-items:center; gap:0.5rem;
  font-size:0.75rem; font-weight:600; margin-bottom:0.75rem;
}
#lp2 .pricing-feat-item {
  display:flex; align-items:flex-start; gap:0.5rem;
  font-size:0.75rem; color:var(--muted); line-height:1.5; margin-bottom:0.5rem;
}
#lp2 .pricing-check {
  width:0.5rem; height:0.5rem; border-radius:999px;
  background:var(--cyan); flex-shrink:0; margin-top:0.3125rem;
}
#lp2 .pricing-highlights {
  display:grid; grid-template-columns:1fr; gap:0.75rem; margin-top:1rem;
}
@media(min-width:768px){ #lp2 .pricing-highlights { grid-template-columns:repeat(3,1fr); } }
#lp2 .pricing-highlight-item {
  display:flex; align-items:center; gap:0.75rem; padding:0.875rem 1rem;
}

/* ── Contact ──────────────────────────────────────────────────────────────── */
#lp2 .contact-grid {
  display:grid; grid-template-columns:1fr; gap:2.5rem; margin-top:3rem;
}
@media(min-width:1024px){ #lp2 .contact-grid { grid-template-columns:1fr 1.1fr; } }
#lp2 .contact-benefit {
  display:flex; align-items:flex-start; gap:0.75rem; margin-bottom:1.25rem;
}
#lp2 .contact-benefit-icon {
  width:2rem; height:2rem; border-radius:0.5rem;
  display:flex; align-items:center; justify-content:center; flex-shrink:0;
}
#lp2 .contact-badge {
  display:inline-flex; align-items:center; gap:0.25rem;
  padding:0.25rem 0.625rem; border-radius:0.5rem;
  font-size:0.6875rem; font-weight:500;
  background:var(--glass-bg); border:1px solid var(--glass-bd); color:var(--muted);
}
#lp2 .contact-form-card {
  border-radius:1rem; border:1px solid var(--glass-bd);
  background:var(--surface-elev); padding:1.75rem; position:relative; overflow:hidden;
}
#lp2 .contact-form-grid {
  display:grid; grid-template-columns:1fr; gap:1rem;
}
@media(min-width:480px){ #lp2 .contact-form-grid { grid-template-columns:1fr 1fr; } }
`;

/* ─── Canvas ──────────────────────────────────────────────────────────────── */

type CanvasVariant =
  | "topology" | "telemetry" | "mesh" | "analytics"
  | "orchestration" | "governance";

function SceneCanvas({
  variant,
  theme,
  intensity = 1,
  style,
}: {
  variant: CanvasVariant;
  theme: Theme;
  intensity?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0, h = 0, dpr = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const isDark = theme === "dark";
    const c = {
      line: isDark ? "rgba(120,160,220," : "rgba(47,109,246,",
      blue: "rgba(47,109,246,",
      cyan: isDark ? "rgba(0,209,255," : "rgba(0,153,204,",
      purple: "rgba(139,92,246,",
      green: "rgba(24,184,122,",
    };

    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    let nodes: Node[] = [];

    const seed = () => {
      const count = Math.round((variant === "telemetry" ? 36 : 28) * intensity);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15,
        r: Math.random() * 1.6 + 0.6,
      }));
    };
    seed();

    let t = 0;
    const draw = () => {
      t += 0.006;
      ctx.clearRect(0, 0, w, h);

      const g = ctx.createRadialGradient(w / 2, h * 0.2, 50, w / 2, h * 0.5, Math.max(w, h));
      g.addColorStop(0, c.blue + (isDark ? 0.18 : 0.22) + ")");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

      if (variant === "topology" || variant === "mesh") {
        for (const n of nodes) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < 180) {
              ctx.strokeStyle = c.line + (1 - d / 180) * (isDark ? 0.28 : 0.42) + ")";
              ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
            }
          }
        }
        for (const n of nodes) {
          ctx.fillStyle = c.cyan + (isDark ? 0.7 : 0.85) + ")";
          ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
        }
      }

      if (variant === "telemetry" || variant === "analytics") {
        const lines = variant === "analytics" ? 5 : 4;
        const lc = [c.blue, c.cyan, c.purple, c.green, c.blue];
        for (let i = 0; i < lines; i++) {
          ctx.beginPath();
          const y0 = h * (0.2 + (i / lines) * 0.6);
          const amp = 16 + i * 6, speed = 1 + i * 0.4;
          ctx.moveTo(0, y0);
          for (let x = 0; x <= w; x += 6)
            ctx.lineTo(x, y0 + Math.sin((x / 80) + t * speed + i) * amp * 0.6
              + Math.cos((x / 220) - t * speed * 0.6) * amp * 0.4);
          ctx.strokeStyle = lc[i % lc.length] + (isDark ? 0.55 : 0.7) + ")";
          ctx.lineWidth = 1.2;
          ctx.shadowColor = lc[i % lc.length] + "1)";
          ctx.shadowBlur = 14; ctx.stroke(); ctx.shadowBlur = 0;
        }
        for (const n of nodes) {
          n.x += 0.6; if (n.x > w) n.x = 0;
          ctx.fillStyle = c.cyan + (isDark ? 0.6 : 0.7) + ")";
          ctx.fillRect(n.x, n.y, 2, 2);
        }
      }

      if (variant === "orchestration") {
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          const y = h * (0.15 + (i / 6) * 0.7);
          const phase = t * (0.6 + i * 0.1) + i;
          ctx.moveTo(0, y);
          for (let x = 0; x <= w; x += 8)
            ctx.lineTo(x, y + Math.sin(x / 140 + phase) * 28);
          ctx.strokeStyle = (i % 2 === 0 ? c.blue : c.purple) + (isDark ? 0.4 : 0.55) + ")";
          ctx.lineWidth = 1; ctx.stroke();
        }
        for (let i = 0; i < 8; i++) {
          const x = ((t * 60 + i * 140) % (w + 60)) - 30;
          const y = h * (0.2 + (i % 5) * 0.15);
          const r = 4 + Math.sin(t * 4 + i) * 2;
          ctx.fillStyle = c.green + "0.9)"; ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = c.green + "0.4)"; ctx.beginPath();
          ctx.arc(x, y, r * 3, 0, Math.PI * 2); ctx.stroke();
        }
      }

      if (variant === "governance") {
        const cx = w / 2, cy = h * 0.55;
        for (let i = 0; i < 6; i++) {
          const r = (Math.min(w, h) * 0.18) + i * 60 + Math.sin(t + i) * 4;
          ctx.strokeStyle = c.blue + ((isDark ? 0.04 : 0.08) + i * (isDark ? 0.02 : 0.03)) + ")";
          ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        }
        for (const n of nodes) {
          n.x += n.vx * 0.4; n.y += n.vy * 0.4;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
          ctx.fillStyle = c.cyan + (isDark ? 0.5 : 0.55) + ")";
          ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 0.9, 0, Math.PI * 2); ctx.fill();
        }
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.6);
        const grad = ctx.createLinearGradient(0, 0, 400, 0);
        grad.addColorStop(0, c.cyan + "0.5)"); grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.strokeStyle = grad; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(400, 0); ctx.stroke();
        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [variant, theme, intensity]);

  return (
    <canvas
      ref={ref}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", ...style }}
    />
  );
}

/* ─── Section Header ──────────────────────────────────────────────────────── */

function SectionHeader({
  eyebrow, title, subtitle, wide = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  wide?: boolean;
}) {
  return (
    <motion.div
      className={`section-header${wide ? " wide" : ""}`}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="chip"><span className="chip-dot" />{eyebrow}</div>
      <h2 className="section-h2">{title}</h2>
      {subtitle && <p className={`section-sub${wide ? " wide" : ""}`}>{subtitle}</p>}
    </motion.div>
  );
}

/* ─── Navbar ──────────────────────────────────────────────────────────────── */

const NAV_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Observability", href: "#runtime" },
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "/docs" },
  { label: "Insights", href: "/blogs" },
];

function Navbar({ theme, onToggle, onContact }: {
  theme: Theme;
  onToggle: () => void;
  onContact: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className="nav-outer"
        style={{ zIndex: 50 }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className={`nav-inner${scrolled || menuOpen ? " scrolled" : ""}`}>
          <a href="https://agenticants.ai/" className="nav-logo">
            <img src="/ants-cropped.png" alt="ANTS" className="nav-logo-img" />
            ANTS<span className="nav-logo-muted"> Platform</span>
          </a>
          <nav className="nav-links">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="nav-link">{l.label}</a>
            ))}
          </nav>
          <div className="nav-right">
            <button className="nav-theme-btn" aria-label="Toggle theme" onClick={onToggle}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button className="btn nav-contact-btn btn-nav-contact" onClick={onContact}>
              Book a Demo
            </button>
            <button
              className="nav-hamburger"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {menuOpen && (
        <div className="nav-mobile-menu" onClick={() => setMenuOpen(false)}>
          <div className="nav-mobile-inner" onClick={(e) => e.stopPropagation()}>
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="nav-mobile-link" onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            ))}
            <div className="nav-mobile-divider" />
            <button className="nav-mobile-cta" onClick={() => { setMenuOpen(false); onContact(); }}>
              Book a Demo
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* ─── Hero ────────────────────────────────────────────────────────────────── */

function HeroSection({ theme, onDemo, onContact }: {
  theme: Theme;
  onDemo: () => void;
  onContact: () => void;
}) {
  return (
    <section id="top" className="hero-section">
      <div className="hero-bg-grad" />
      <div className="hero-grid" />
      <div className="hero-center-fade" />
      <div style={{ position: "absolute", inset: 0, zIndex: -2, opacity: 0.7 }}>
        <SceneCanvas variant="topology" theme={theme} />
      </div>

      <div className="hero-content">
        <motion.div
          className="chip"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Sparkles size={12} style={{ color: "var(--cyan)" }} />
          <span>AI Productivity For Enterprises</span>
        </motion.div>

        <motion.h1
          className="hero-h1"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
        >
          Measure the{" "}
          <span className="grad-text">Productivity</span> of Your{" "}
          <span className="grad-text">AI Workforce</span>
        </motion.h1>

        <motion.p
          className="hero-lede"
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          Your CEO wants to know if AI is improving productivity. ANTS gives you the answer with
          runtime governance, shadow AI detection and live agent intelligence across every department.
        </motion.p>

        <motion.div
          className="hero-ctas"
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <button className="btn btn-blue" onClick={onDemo}>
            Book a Demo <ArrowRight size={16} />
          </button>
        </motion.div>

        <motion.div
          className="hero-pills mono"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          {[
            "Runtime Governance",
            "Shadow AI Detection",
            "Enterprise Visibility",
            "AI Productivity Intelligence",
          ].map((t) => (
            <span key={t} className="hero-pill">
              <span className="hero-dot" />
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Productivity Section ────────────────────────────────────────────────── */

function ProductivitySection({ theme }: { theme: Theme }) {
  const metrics = [
    { Icon: Bot, k: "TOTAL AGENTS", v: "47", sub: "17 active (7d)", ibg: "rgba(96,165,250,0.15)", ic: "var(--blue)" },
    { Icon: Activity, k: "REQUESTS (7D)", v: "342", sub: "342 successful", ibg: "rgba(239,68,68,0.12)", ic: "#f87171" },
    { Icon: DollarSign, k: "COST (7D)", v: "$11.25", sub: "1.3M tokens", ibg: "rgba(234,179,8,0.12)", ic: "#facc15" },
    { Icon: Clock, k: "LATENCY (7D)", v: "28.66s", sub: "P50 response time", ibg: "rgba(52,211,153,0.15)", ic: "var(--green)" },
    { Icon: AlertTriangle, k: "ERRORS (7D)", v: "5%", sub: "20 total", ibg: "rgba(239,68,68,0.12)", ic: "#f87171" },
  ];

  return (
    <section id="platform" className="section bg-blue-tint">
      <div style={{
        position: "absolute", inset: 0, zIndex: -1, opacity: 0.6,
      }}>
        <SceneCanvas variant="telemetry" theme={theme} />
      </div>
      <div className="divider-fade" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />

      <div className="section-inner">
        <SectionHeader
          eyebrow="AI PRODUCTIVITY INTELLIGENCE"
          title={<>Measure the Output of <br />Every <span className="grad-text">AI Agent</span></>}
          subtitle="Live productivity metrics for every model, every workflow, every department in one operational view."
        />

        <div className="card-grid-5">
          {metrics.map((m, i) => (
            <motion.div
              key={m.k}
              className="glass metric-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
            >
              <div className="metric-label mono">{m.k}</div>
              <div className="metric-row">
                <div className="metric-icon" style={{ background: m.ibg }}>
                  <m.Icon size={16} style={{ color: m.ic }} />
                </div>
                <div>
                  <div className="metric-val">{m.v}</div>
                  <div className="metric-sub">{m.sub}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Topology Section ────────────────────────────────────────────────────── */

const departments = [
  { name: "Engineering", agents: 412, risk: "low" },
  { name: "Operations", agents: 287, risk: "medium" },
  { name: "Sales", agents: 198, risk: "low" },
  { name: "Finance", agents: 134, risk: "high" },
  { name: "Legal", agents: 88, risk: "medium" },
  { name: "Marketing", agents: 246, risk: "low" },
  { name: "Support", agents: 533, risk: "medium" },
  { name: "Research", agents: 162, risk: "high" },
];

const riskColors: Record<string, string> = {
  low: "var(--green)", medium: "var(--orange)", high: "var(--red)",
};

function TopologySection({ theme }: { theme: Theme }) {
  return (
    <section id="runtime" className="section bg-surface-tint">
      <div style={{ position: "absolute", inset: 0, zIndex: -1, opacity: 0.7 }}>
        <SceneCanvas variant="mesh" theme={theme} />
      </div>

      <div className="section-inner">
        <SectionHeader
          eyebrow="ENTERPRISE OBSERVABILITY"
          wide
          title={<>See Every AI Agent <br /><span className="grad-text">Across The Org</span></>}
          subtitle="Live topology of Agents, Models and Shadow AI usage mapped to the teams running them."
        />

        <div className="card-grid-3">
          {[
            { Icon: Eye, t: "Shadow AI Detection", d: "Surface unsanctioned models and tools running inside your org." },
            { Icon: Network, t: "Live Agent Topology", d: "Real-time graph of every agent, owner and data path." },
            { Icon: Shield, t: "Runtime Enforcement", d: "Policy-bound guardrails that act before risk reaches production." },
          ].map((c, i) => (
            <motion.div
              key={c.t}
              className="glass feat-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <c.Icon size={20} style={{ color: "var(--cyan)" }} />
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass dept-table"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginTop: "2.5rem" }}
        >
          <div className="dept-header">
            <div className="dept-live">
              <span className="chip-dot blink" />
              <span className="mono" style={{ fontSize: "0.6875rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)" }}>
                department.telemetry
              </span>
            </div>
            <span className="mono" style={{ fontSize: "0.6875rem", color: "var(--muted)" }}>refresh · 2s</span>
          </div>
          <div className="dept-grid">
            {departments.map((d, i) => (
              <motion.div
                key={d.name}
                className="dept-row"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <div className="dept-name">
                  <span
                    className="dept-dot"
                    style={{ background: riskColors[d.risk], boxShadow: `0 0 8px ${riskColors[d.risk]}` }}
                  />
                  {d.name}
                </div>
                <span className="dept-count">{d.agents}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Analytics Section ───────────────────────────────────────────────────── */

function BigGraph() {
  const [t, setT] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    let start = 0;
    const tick = (n: number) => {
      if (!start) start = n;
      setT((n - start) / 1000);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const series = (offset: number, amp: number) =>
    Array.from({ length: 60 }, (_, i) => {
      const x = (i / 59) * 100;
      const y = 50 - Math.sin(i * 0.35 + t * 0.8 + offset) * amp - Math.cos(i * 0.12 + t * 0.4) * amp * 0.5;
      return `${x},${y}`;
    }).join(" ");

  return (
    <motion.div
      className="glass big-graph-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      whileHover={{ y: -4 }}
    >
      <div className="graph-header">
        <div>
          <div className="graph-label mono">token.throughput</div>
          <div className="graph-val">1.42<span> M / min</span></div>
        </div>
        <div className="graph-legend">
          {[["GPT-4o", "var(--blue)"], ["Claude", "var(--purple)"], ["Llama", "var(--cyan)"]].map(([k, color]) => (
            <div key={k} className="graph-legend-item">
              <span className="graph-legend-dot" style={{ background: color }} />
              {k}
            </div>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ marginTop: "1.5rem", height: "16rem", width: "100%" }}>
        <defs>
          <linearGradient id="lp2-gFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--blue)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--blue)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={i} x1="0" x2="100" y1={i * 20 + 10} y2={i * 20 + 10} stroke="var(--glass-bd)" strokeWidth="0.15" />
        ))}
        <polygon points={`0,100 ${series(0, 14)} 100,100`} fill="url(#lp2-gFill)" />
        <polyline points={series(0, 14)} fill="none" stroke="var(--blue)" strokeWidth="0.5" />
        <polyline points={series(1.2, 10)} fill="none" stroke="var(--purple)" strokeWidth="0.5" />
        <polyline points={series(2.4, 7)} fill="none" stroke="var(--cyan)" strokeWidth="0.5" />
      </svg>
    </motion.div>
  );
}

function AnalyticsSection({ theme }: { theme: Theme }) {
  const kpis = [
    { k: "Monthly spend", v: "$284,910", d: "−12.4% MoM", c: "var(--green)" },
    { k: "Avg cost / task", v: "$0.018", d: "−8% MoM", c: "var(--cyan)" },
    { k: "Anomalies caught", v: "1,284", d: "last 24h", c: "var(--orange)" },
    { k: "Productivity index", v: "94 / 100", d: "+2.1 this week", c: "var(--blue)" },
  ];

  return (
    <section id="intelligence" className="section bg-purple-tint">
      <div style={{ position: "absolute", inset: 0, zIndex: -1, opacity: 0.6 }}>
        <SceneCanvas variant="analytics" theme={theme} />
      </div>

      <div className="section-inner">
        <SectionHeader
          eyebrow="RUNTIME ANALYTICS"
          wide
          title={<>Token, Cost &amp; Behavior <span className="grad-text">Intelligence</span></>}
          subtitle="Bloomberg-grade telemetry for the AI runtime — every prompt, every model call, every dollar accounted for."
        />

        <div className="analytics-grid">
          <BigGraph />
          <div className="kpi-stack">
            {kpis.map((item, idx) => (
              <motion.div
                key={item.k}
                className="glass kpi-card"
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <div>
                  <div className="kpi-label mono">{item.k}</div>
                  <div className="kpi-val">{item.v}</div>
                </div>
                <div className="kpi-delta mono" style={{ color: item.c }}>{item.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Orchestration Section ───────────────────────────────────────────────── */

function OrchestrationSection({ theme }: { theme: Theme }) {
  const steps = [
    { Icon: Cpu, t: "Agent invokes runtime", d: "Every model call is intercepted at the network edge." },
    { Icon: ShieldCheck, t: "Policy evaluation", d: "Identity, data sensitivity & cost guardrails checked in <8ms." },
    { Icon: WorkflowIcon, t: "Route & enforce", d: "Allow, redact, downgrade or block — automatically." },
    { Icon: GitBranch, t: "Telemetry to control plane", d: "Every decision streamed to analytics & audit log." },
  ];

  return (
    <section id="orchestration" className="section bg-surface-tint">
      <div style={{ position: "absolute", inset: 0, zIndex: -1, opacity: 0.7 }}>
        <SceneCanvas variant="orchestration" theme={theme} />
      </div>

      <div className="section-inner">
        <SectionHeader
          eyebrow="RUNTIME ORCHESTRATION"
          wide
          title={<>Govern AI Behavior <span className="grad-text">in Production</span></>}
          subtitle="A control plane between every agent and every model. Policies enforced at runtime, not in a spreadsheet."
        />

        <div className="card-grid-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.t}
              className="glass step-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="step-num mono">Step {String(i + 1).padStart(2, "0")}</div>
              <s.Icon size={20} style={{ color: "var(--cyan)" }} />
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <div className="step-sweep">
                <div
                  className="step-sweep-line"
                  style={{ animation: `lp2-signal-sweep ${3 + i * 0.4}s linear infinite` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Intelligence / Testimonials Section ────────────────────────────────── */

function IntelligenceSection() {
  const quotes = [
    {
      q: "ANTS gave us the first honest answer to a question our board kept asking: is AI actually moving the needle?",
      a: "Head of AI · Fortune 100 Bank",
    },
    {
      q: "We retired three internal dashboards and a shadow AI committee in one quarter.",
      a: "VP Platform Engineering · Global Insurer",
    },
  ];

  return (
    <section id="docs" className="section bg-blue-both-tint">
      <div style={{
        position: "absolute", inset: 0, zIndex: -1, opacity: 0.3,
        backgroundImage: "linear-gradient(to right,var(--grid) 1px,transparent 1px),linear-gradient(to bottom,var(--grid) 1px,transparent 1px)",
        backgroundSize: "28px 28px",
      }} />

      <div className="section-inner">
        <SectionHeader
          eyebrow="OPERATIONAL INTELLIGENCE"
          title={<>Built for the People <span className="grad-text">Accountable for AI</span></>}
          subtitle="Designed with CIOs, CISOs and Heads of AI deploying real agents at real scale."
        />

        <div className="card-grid-2">
          {quotes.map((q, i) => (
            <motion.figure
              key={i}
              className="glass quote-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <div className="quote-accent" />
              <blockquote className="quote-text">&ldquo;{q.q}&rdquo;</blockquote>
              <figcaption className="quote-attr mono">{q.a}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Integrations Section ────────────────────────────────────────────────── */

const INTEG_AVAILABLE = [
  { name: "JIRA", img: "/Jira.webp" },
  { name: "Slack", img: "/slackicon.svg" },
  { name: "Linear", img: "/linear.svg" },
  { name: "JS/TS SDK", img: "/ts.svg" },
  { name: "Python SDK", img: "/python.svg" },
  { name: "OpenTelemetry", img: "/opentelemetry_icon.svg" },
  { name: "CrewAI", img: "/crewai_logo.jpeg" },
  { name: "LangChain", img: "/langchain-color.svg" },
  { name: "ServiceNow", img: "/servicenow_logo.webp" },
  { name: "PagerDuty", img: "/pagerduty_logo.webp" },
];

const INTEG_SOON = [
  { name: "LlamaIndex", img: "/llamaindex_icon.webp" },
  { name: "Semantic Kernel", img: "/microsoft_icon.svg" },
  { name: "AutoGen", img: "/autogen_icon.svg" },
  { name: "Haystack", img: "/haystack_icon.webp" },
  { name: "Flowise", img: "/flowise_logo.webp" },
  { name: "Langflow", img: "/logo-langflow.svg" },
  { name: "Dify.AI", img: "/dify_icon.webp" },
  { name: "n8n", img: "/n8n_icon.svg" },
  { name: "LobeChat", img: "/lobechat_icon.webp" },
  { name: "OpenRouter", img: "/openrouter_icon.svg" },
  { name: "LiteLLM", img: "/litellm_icon.webp" },
];

function IntegrationsV2Section({ theme }: { theme: Theme }) {
  return (
    <section id="integrations" className="section bg-surface-tint">
      <div style={{ position: "absolute", inset: 0, zIndex: -1, opacity: 0.5 }}>
        <SceneCanvas variant="mesh" theme={theme} />
      </div>
      <div className="divider-fade" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="section-inner">
        <SectionHeader
          eyebrow="ECOSYSTEM"
          title={<>Connect with Your <span className="grad-text">AI Stack</span></>}
          subtitle="Native integrations with the frameworks, tools and workflows your teams already use."
        />

        <div style={{ marginTop: "2.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center", marginBottom: "1rem" }}>
            <span style={{ width: "0.375rem", height: "0.375rem", borderRadius: "999px", background: "var(--green)", boxShadow: "0 0 8px var(--green)", display: "inline-block" }} />
            <span className="mono" style={{ fontSize: "0.625rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>Available now</span>
          </div>
          <div className="integ-grid">
            {INTEG_AVAILABLE.map((item, i) => (
              <motion.div
                key={item.name}
                className="integ-item glass"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                whileHover={{ y: -3 }}
              >
                <img src={item.img} alt={item.name} className="integ-logo" />
                <span className="integ-name">{item.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="integ-divider" />

        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center", marginBottom: "1rem" }}>
            <span style={{ width: "0.375rem", height: "0.375rem", borderRadius: "999px", background: "var(--orange)", display: "inline-block" }} />
            <span className="mono" style={{ fontSize: "0.625rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>Coming soon</span>
          </div>
          <div className="integ-grid">
            {INTEG_SOON.map((item, i) => (
              <motion.div
                key={item.name}
                className="integ-item dimmed"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <img src={item.img} alt={item.name} className="integ-logo" />
                <span className="integ-name">{item.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ textAlign: "center", marginTop: "2rem", fontSize: "0.75rem", color: "var(--muted)" }}
        >
          Need something else?{" "}
          <a href="#contact" style={{ color: "var(--blue)", fontWeight: 500 }}>Request an integration</a>
        </motion.p>
      </div>
    </section>
  );
}

/* ─── Pricing Section ─────────────────────────────────────────────────────── */

const PRICING_COLS = [
  {
    title: "Observability & Analysis",
    color: "var(--blue)",
    items: [
      "Agentic Observability (tracing, sessions, OpenTelemetry)",
      "Prompts & Playground",
      "AI Cost Optimizer & cost/latency analysis",
      "1st, 2nd & 3rd party AI agent tracing",
      "AI usage analytics & user sentiment",
    ],
  },
  {
    title: "Evaluations & Trust",
    color: "var(--purple)",
    items: [
      "Evaluations — LLM-as-a-Judge, scores, human annotation, datasets",
      "Ants Trust Models for bias & ethics detection at run-time",
      "PII / PCI / HIPAA scanning",
    ],
  },
  {
    title: "Governance & Compliance",
    color: "var(--green)",
    items: [
      "AI Agent Discovery — inventory, Shadow AI detection",
      "AI Policies — guardrails & drift detection",
      "AI Compliance — ISO 42001, EU AI Act, NIST RMF, CA AI Act",
      "Risk Management Dashboard",
      "RBAC, audit logs & evidence export",
    ],
  },
  {
    title: "Integrations & Security",
    color: "var(--orange)",
    items: [
      "Slack, Jira, PagerDuty & ServiceNow integrations",
      "Enterprise SSO (Okta, EntraID)",
      "SSO & data masking",
      "Custom ingestion & retention",
      "30-day data retention",
    ],
  },
];

function PricingV2Section({ theme, onContact }: { theme: Theme; onContact: () => void }) {
  return (
    <section id="pricing" className="section bg-blue-tint">
      <div style={{ position: "absolute", inset: 0, zIndex: -1, opacity: 0.5 }}>
        <SceneCanvas variant="telemetry" theme={theme} />
      </div>
      <div className="divider-fade" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="section-inner">
        <SectionHeader
          eyebrow="PRICING"
          title={<>One Platform. <span className="grad-text">Full Coverage.</span></>}
          subtitle="Pay only for what you use with our credit-based system — applied flexibly across observability, governance, policies, and evaluations."
        />

        <motion.div
          className="pricing-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(47,109,246,0.12),transparent 70%)",
          }} />

          <div className="pricing-card-top">
            <div>
              <div style={{ marginBottom: "1rem" }}>
                <div className="chip" style={{ display: "inline-flex" }}>
                  <Sparkles size={12} style={{ color: "var(--cyan)" }} />
                  Enterprise
                </div>
              </div>
              <h3 style={{ fontSize: "1.75rem", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
                ANTS Platform
              </h3>
              <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "var(--muted)", maxWidth: "28rem", lineHeight: 1.65 }}>
                End-to-end AI governance for mission-critical, regulated workloads
              </p>
            </div>

            <div className="pricing-ctas">
              <button className="btn btn-blue" onClick={onContact}>
                Contact Sales <ArrowRight size={15} />
              </button>
              <a
                href="https://app.agenticants.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Start a Production Pilot
              </a>
              <p style={{ fontSize: "0.6875rem", color: "var(--muted)", textAlign: "center" }}>
                No credit card required
              </p>
            </div>
          </div>

          <div className="pricing-card-features">
            <p className="pricing-feat-label mono">Everything Included</p>
            <div className="pricing-feat-grid">
              {PRICING_COLS.map((col, ci) => (
                <motion.div
                  key={col.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + ci * 0.07 }}
                >
                  <div className="pricing-col-title">
                    <span style={{
                      width: "0.5rem", height: "0.5rem", borderRadius: "999px",
                      background: col.color, boxShadow: `0 0 8px ${col.color}`,
                      display: "inline-block", flexShrink: 0,
                    }} />
                    <span style={{ color: col.color }}>{col.title}</span>
                  </div>
                  {col.items.map((item) => (
                    <div key={item} className="pricing-feat-item">
                      <span className="pricing-check" />
                      {item}
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              style={{
                marginTop: "1.5rem", padding: "0.75rem 1rem", borderRadius: "0.75rem",
                background: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.2)",
                display: "flex", alignItems: "center", gap: "0.5rem",
              }}
            >
              <Shield size={14} style={{ color: "var(--orange)", flexShrink: 0 }} />
              <span style={{ fontSize: "0.75rem", color: "var(--orange)" }}>
                For ISO auditors — please reach out for partnership opportunities.
              </span>
            </motion.div>
          </div>
        </motion.div>

        <div className="pricing-highlights">
          {[
            { t: "Credit-Based Pricing", d: "Pay for what you use — credits flex across all modules" },
            { t: "Rapid Onboarding", d: "One-click integrations via OpenTelemetry, Python & JS SDKs" },
            { t: "Dedicated CSM", d: "Customer success manager + Enterprise SLA included" },
          ].map((item, i) => (
            <motion.div
              key={item.t}
              className="glass pricing-highlight-item"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.07 }}
            >
              <span className="chip-dot" />
              <div>
                <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>{item.t}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.125rem" }}>{item.d}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact Section ─────────────────────────────────────────────────────── */

function ContactV2Section({ theme }: { theme: Theme }) {
  const [form, setForm] = useState({
    name: "", email: "", company: "", jobTitle: "", agentCount: "", useCase: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setTimeout(() => {
          setStatus("idle");
          setForm({ name: "", email: "", company: "", jobTitle: "", agentCount: "", useCase: "" });
        }, 4000);
      } else {
        setErrorMsg(data.message || "Failed to submit. Please try again.");
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const inputSty: React.CSSProperties = {
    width: "100%", padding: "0.625rem 0.75rem", fontSize: "0.875rem",
    background: "var(--glass-bg)", border: "1px solid var(--glass-bd)",
    borderRadius: "0.5rem", color: "var(--fg)", fontFamily: "inherit",
    outline: "none", backdropFilter: "blur(8px)",
  };

  return (
    <section id="contact" className="section bg-purple-tint">
      <div style={{ position: "absolute", inset: 0, zIndex: -1, opacity: 0.5 }}>
        <SceneCanvas variant="topology" theme={theme} />
      </div>
      <div className="divider-fade" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="section-inner">
        <SectionHeader
          eyebrow="GET IN TOUCH"
          title={<>Ready to <span className="grad-text">Transform</span> Your AI Operations?</>}
          subtitle="See how ANTS Platform helps you manage your agentic workforce with end-to-end AI governance and runtime enforcement."
        />

        <div className="contact-grid">
          {/* Left: benefits */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ paddingTop: "0.5rem" }}
          >
            {[
              { t: "Quick Setup", d: "Get up and running in under 30 minutes", c: "var(--green)" },
              { t: "Expert Guidance", d: "Dedicated success manager for Enterprise plans", c: "var(--blue)" },
              { t: "Enterprise Security", d: "SOC 2, GDPR, HIPAA compliant from day one", c: "var(--purple)" },
            ].map((b) => (
              <div key={b.t} className="contact-benefit">
                <div className="contact-benefit-icon glass">
                  <CheckCircle2 size={16} style={{ color: b.c }} />
                </div>
                <div>
                  <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>{b.t}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.125rem" }}>{b.d}</div>
                </div>
              </div>
            ))}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.75rem" }}>
              {["SOC 2", "GDPR", "HIPAA", "ISO 42001"].map((badge) => (
                <span key={badge} className="contact-badge">
                  <Shield size={11} />
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="contact-form-card">
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center", gap: "0.75rem",
                    background: "var(--surface-elev)", borderRadius: "1rem", zIndex: 10,
                  }}
                >
                  <CheckCircle2 size={40} style={{ color: "var(--green)" }} />
                  <p style={{ fontSize: "1rem", fontWeight: 600 }}>Demo Request Sent!</p>
                  <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>We&apos;ll reach out within 24 hours.</p>
                </motion.div>
              )}

              <div style={{ marginBottom: "1.25rem" }}>
                <h3 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.25rem" }}>Request a Demo</h3>
                <p style={{ fontSize: "0.8125rem", color: "var(--muted)" }}>See ANTS Platform in action with a personalized demo</p>
              </div>

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  style={{
                    marginBottom: "1rem", padding: "0.75rem",
                    background: "rgba(255,77,79,0.08)", border: "1px solid rgba(255,77,79,0.25)",
                    borderRadius: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem",
                  }}
                >
                  <AlertTriangle size={14} style={{ color: "var(--red)", flexShrink: 0 }} />
                  <p style={{ fontSize: "0.75rem", color: "var(--red)" }}>{errorMsg}</p>
                </motion.div>
              )}

              <form onSubmit={submit}>
                <div className="contact-form-grid">
                  <div className="modal-field">
                    <label className="modal-label">Full Name <span style={{ color: "var(--red)" }}>*</span></label>
                    <input required value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="John Smith" style={inputSty} />
                  </div>
                  <div className="modal-field">
                    <label className="modal-label">Work Email <span style={{ color: "var(--red)" }}>*</span></label>
                    <input required type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="john@company.com" style={inputSty} />
                  </div>
                  <div className="modal-field">
                    <label className="modal-label">Company <span style={{ color: "var(--red)" }}>*</span></label>
                    <input required value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="Acme Corp" style={inputSty} />
                  </div>
                  <div className="modal-field">
                    <label className="modal-label">Job Title</label>
                    <input value={form.jobTitle} onChange={(e) => set("jobTitle", e.target.value)} placeholder="e.g., VP of AI" style={inputSty} />
                  </div>
                  <div className="modal-field full">
                    <label className="modal-label">AI Agents in Production</label>
                    <select value={form.agentCount} onChange={(e) => set("agentCount", e.target.value)} style={{ ...inputSty, cursor: "pointer" }}>
                      <option value="">Select range</option>
                      {["1-10", "10-50", "50-100", "100-500", "500-1000", "1000+"].map((o) => (
                        <option key={o} value={o}>{o} agents</option>
                      ))}
                    </select>
                  </div>
                  <div className="modal-field full">
                    <label className="modal-label">What would you like to discuss?</label>
                    <textarea
                      rows={3} value={form.useCase} onChange={(e) => set("useCase", e.target.value)}
                      placeholder="e.g., We have 50+ AI agents and need governance, cost tracking, and compliance reporting..."
                      style={{ ...inputSty, resize: "vertical", minHeight: "5rem" }}
                    />
                  </div>
                  <div className="modal-footer">
                    <p className="modal-note">We respond within 24 hours. SOC 2 compliant.</p>
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="btn btn-blue btn-sm"
                      style={{ flexShrink: 0, opacity: status === "loading" ? 0.7 : 1 }}
                    >
                      {status === "loading" ? (
                        <>
                          <span style={{
                            width: "0.875rem", height: "0.875rem",
                            border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff",
                            borderRadius: "999px", display: "inline-block",
                            animation: "lp2-spin 0.7s linear infinite",
                          }} />
                          Sending...
                        </>
                      ) : (
                        <>Contact Sales <ArrowRight size={14} /></>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ─────────────────────────────────────────────────────────── */

function CtaSection({ theme, onDemo, onContact }: {
  theme: Theme;
  onDemo: () => void;
  onContact: () => void;
}) {
  return (
    <section className="cta-section">
      <div style={{
        position: "absolute", inset: 0, zIndex: -2,
        background: "linear-gradient(180deg,var(--bg) 0%,var(--surface) 100%)",
      }} />
      <div style={{ position: "absolute", inset: 0, zIndex: -1, opacity: 0.8 }}>
        <SceneCanvas variant="governance" theme={theme} intensity={1.2} />
      </div>
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", zIndex: -1,
        background: "linear-gradient(180deg,transparent,var(--bg) 90%)",
      }} />

      <div style={{ maxWidth: "48rem", margin: "0 auto", padding: "0 1.5rem", textAlign: "center", width: "100%" }}>
        <motion.div
          className="center-stack"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="chip">
            <span className="chip-dot blink" />
            THE CONTROL LAYER
          </div>
          <h2 style={{
            marginTop: "1.5rem",
            fontSize: "clamp(2rem,6vw,3.75rem)",
            fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.03em", textWrap: "balance",
          }}>
            ANTS is the Control Layer for{" "}
            <span className="grad-text">AI Agents</span>
          </h2>
          <p style={{ marginTop: "1.5rem", maxWidth: "32rem", fontSize: "1.125rem", color: "var(--muted)", lineHeight: 1.65 }}>
            See where AI is working. Scale what moves the business.
          </p>

          <div style={{ marginTop: "2.5rem", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "0.75rem" }}>
            <button className="btn btn-blue" onClick={onDemo}>
              Book a Demo <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Demo Modal ──────────────────────────────────────────────────────────── */

function DemoModal({ open, onClose, variant }: {
  open: boolean;
  onClose: () => void;
  variant: "demo" | "sales";
}) {
  const [submitted, setSubmitted] = useState(false);

  const title = variant === "sales" ? "Contact Sales" : "Request a Demo";
  const subtitle = variant === "sales"
    ? "Talk to our enterprise team about deploying ANTS in your runtime."
    : "See ANTS Platform in action with a personalized demo.";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); onClose(); }, 2000);
  };

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <motion.div
        className="modal-box"
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-grad" />
        <div className="modal-grid" />
        <div className="modal-inner">
          <button className="modal-close" onClick={onClose}><X size={14} /></button>

          <div style={{ textAlign: "center" }}>
            <div className="chip" style={{ margin: "0 auto" }}>
              <span className="chip-dot blink" />
              {variant === "sales" ? "ENTERPRISE SALES" : "PERSONALIZED WALKTHROUGH"}
            </div>
          </div>
          <div className="modal-title">{title}</div>
          <div className="modal-sub">{subtitle}</div>

          {submitted ? (
            <div className="modal-success">
              <CheckCircle2 size={40} style={{ color: "var(--green)" }} />
              <p>Request received. We will be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="modal-form">
              <div className="modal-field">
                <label className="modal-label">Full Name</label>
                <input required className="modal-input" placeholder="Jane Cooper" />
              </div>
              <div className="modal-field">
                <label className="modal-label">Work Email</label>
                <input required type="email" className="modal-input" placeholder="jane@company.com" />
              </div>
              <div className="modal-field">
                <label className="modal-label">Company</label>
                <input required className="modal-input" placeholder="Acme Corp" />
              </div>
              <div className="modal-field">
                <label className="modal-label">Job Title</label>
                <input required className="modal-input" placeholder="VP of AI" />
              </div>
              <div className="modal-field full">
                <label className="modal-label">AI Agents in Production</label>
                <select className="modal-select">
                  <option value="">Select range</option>
                  <option value="0-10">0 – 10</option>
                  <option value="10-100">10 – 100</option>
                  <option value="100-1000">100 – 1,000</option>
                  <option value="1000+">1,000+</option>
                </select>
              </div>
              <div className="modal-field full">
                <label className="modal-label">What would you like to discuss?</label>
                <textarea
                  className="modal-textarea"
                  rows={3}
                  placeholder="Tell us about your AI runtime, governance goals, or what you'd like to see in the demo."
                />
              </div>
              <div className="modal-footer">
                <p className="modal-note">We respond within 24 hours. SOC 2 compliant.</p>
                <button type="submit" className="btn btn-blue btn-sm" style={{ flexShrink: 0 }}>
                  {variant === "sales" ? "Contact Sales" : "Request Demo"}
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────────── */

export default function LandingV2() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [modal, setModal] = useState<null | "demo" | "sales">(null);

  useEffect(() => {
    const saved = localStorage.getItem("ants-lp2-theme") as Theme | null;
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("ants-lp2-theme", next);
  }

  const openDemo = () => setModal("demo");
  const openSales = () => setModal("sales");
  const closeModal = () => setModal(null);

  return (
    <div id="lp2" data-theme={theme}>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <Head>
        <title>ANTS Platform — The Control Layer for AI Agents & Shadow AI</title>
        <meta name="description" content="Measure, govern and scale your AI workforce. Runtime governance, shadow AI detection and enterprise AI productivity intelligence." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </Head>

      <Navbar theme={theme} onToggle={toggleTheme} onContact={openSales} />

      <main>
        <HeroSection theme={theme} onDemo={openDemo} onContact={openSales} />
        <ProductivitySection theme={theme} />
        <TopologySection theme={theme} />
        <AnalyticsSection theme={theme} />
        <OrchestrationSection theme={theme} />
        <IntelligenceSection />
        <IntegrationsV2Section theme={theme} />
        <PricingV2Section theme={theme} onContact={openSales} />
        <ContactV2Section theme={theme} />
        <CtaSection theme={theme} onDemo={openDemo} onContact={openSales} />
      </main>

      <DemoModal open={modal !== null} onClose={closeModal} variant={modal === "sales" ? "sales" : "demo"} />
    </div>
  );
}
