import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sun, Moon } from "lucide-react";

type Theme = "dark" | "light";

/* ─── Data ────────────────────────────────────────────────────────────────── */

const FEATURED = {
  slug: "/blogs/ceo-ai-productivity",
  tags: ["leadership", "framework"],
  category: "Leadership",
  tag: "Featured",
  readTime: "9 min read",
  date: "Jun 10, 2026",
  title: "Your CEO Is Asking About AI Productivity. Most CIOs Don't Have the Answer Yet.",
  excerpt:
    "74% of CIOs increased AI spend in 2025 — fewer than 20% can quantify the return. The methodology, the four dimensions, and a 90-day case study from a BFSI claims workflow.",
};

/* ─── CSS ─────────────────────────────────────────────────────────────────── */

const BLOGS_CSS = `
/* ── tokens ── */
#blogs[data-theme="dark"]{
  --bg:#06080d; --bg-2:#0a0f1a;
  --panel:rgba(18,26,44,0.55); --panel-2:rgba(12,18,32,0.70);
  --border:rgba(120,160,220,0.10); --border-2:rgba(120,160,220,0.18);
  --ink:#e9eef8; --ink-2:#aab4c8; --ink-3:#6b7689;
  --brand:#3b82f6; --brand-2:#60a5fa; --teal:#2dd4bf; --green:#34d399;
  --orange:#f59e0b; --red:#f87171; --violet:#a78bfa;
  --grad-text:linear-gradient(180deg,#93c5fd 0%,#3b82f6 75%);
  --nav-bg:rgba(10,15,26,0.65);
  --btn-cta-bg:#fff; --btn-cta-ink:#0a0f1a;
  --grid-line:rgba(80,130,200,0.06);
  --wave-1:rgba(56,189,248,0.42); --wave-2:rgba(168,85,247,0.38);
}
#blogs[data-theme="light"]{
  --bg:#f1f4fb; --bg-2:#eaeef8;
  --panel:#ffffff; --panel-2:#ffffff;
  --border:rgba(20,40,80,0.08); --border-2:rgba(20,40,80,0.14);
  --ink:#0b1220; --ink-2:#4a5670; --ink-3:#8893a8;
  --brand:#2563eb; --brand-2:#3b82f6; --teal:#0d9488; --green:#059669;
  --orange:#d97706; --red:#dc2626; --violet:#7c3aed;
  --grad-text:linear-gradient(180deg,#3b82f6 0%,#1e40af 100%);
  --nav-bg:rgba(255,255,255,0.85);
  --btn-cta-bg:#0a0f1a; --btn-cta-ink:#fff;
  --grid-line:rgba(60,90,160,0.07);
  --wave-1:rgba(56,130,246,0.32); --wave-2:rgba(168,85,247,0.22);
}

/* ── base ── */
#blogs *{ box-sizing:border-box; margin:0; padding:0; }
#blogs{
  font-family:'Inter',system-ui,-apple-system,sans-serif;
  background:var(--bg); color:var(--ink);
  -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
  overflow-x:hidden; min-height:100vh;
}
#blogs a{ color:inherit; text-decoration:none; }

/* ── nav ── */
#blogs .nav-wrap{
  position:fixed; top:18px; left:0; right:0;
  display:flex; justify-content:center; z-index:50; pointer-events:none;
}
#blogs .nav{
  pointer-events:auto;
  display:flex; align-items:center; gap:18px;
  width:min(1180px,calc(100% - 48px));
  padding:10px 12px 10px 22px;
  background:var(--nav-bg);
  backdrop-filter:blur(16px) saturate(140%);
  -webkit-backdrop-filter:blur(16px) saturate(140%);
  border:1px solid var(--border-2); border-radius:999px;
  box-shadow:0 10px 40px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.04);
}
#blogs .brand{
  display:flex; align-items:center; gap:10px;
  font-weight:600; letter-spacing:0.02em; color:var(--ink); font-size:15px;
}
#blogs .brand .logo{
  width:22px; height:22px; border-radius:50%; overflow:hidden; flex-shrink:0;
}
#blogs .brand .logo img{ width:100%; height:100%; object-fit:cover; }
#blogs .brand b{ font-weight:700; }
#blogs .brand .sub{ font-weight:400; color:var(--ink-2); margin-left:2px; }
#blogs .nav-links{ display:flex; gap:34px; margin:0 auto; font-size:14px; }
#blogs .nav-links a{ color:var(--ink-2); transition:color .15s ease; }
#blogs .nav-links a:hover,#blogs .nav-links a.active{ color:var(--ink); }
#blogs .nav-right{ display:flex; align-items:center; gap:10px; }
#blogs .theme-btn{
  width:36px; height:36px; border-radius:50%;
  background:transparent; border:1px solid var(--border-2); color:var(--ink-2);
  display:flex; align-items:center; justify-content:center; cursor:pointer;
  transition:background .15s ease,color .15s ease;
}
#blogs .theme-btn:hover{ color:var(--ink); background:rgba(255,255,255,0.04); }
#blogs[data-theme="light"] .theme-btn:hover{ background:rgba(0,0,0,.04); }
#blogs .cta-pill{
  display:inline-flex; align-items:center; gap:8px;
  padding:9px 16px 9px 18px; border-radius:999px;
  background:var(--btn-cta-bg); color:var(--btn-cta-ink);
  font-size:13.5px; font-weight:500;
}
@media(max-width:980px){ #blogs .nav-links{ display:none; } }

/* ── hero ── */
#blogs .hero{
  position:relative;
  padding:180px 24px 80px;
  background:
    radial-gradient(ellipse 80% 60% at 50% 0%,rgba(37,99,235,0.18),transparent 70%),
    var(--bg);
  overflow:hidden;
}
#blogs[data-theme="light"] .hero{
  background:
    radial-gradient(ellipse 80% 60% at 50% 0%,rgba(96,165,250,0.20),transparent 70%),
    linear-gradient(180deg,#e8edfa 0%,#f1f4fb 100%);
}
#blogs .bg-grid{
  position:absolute; inset:0; pointer-events:none;
  background-image:
    linear-gradient(var(--grid-line) 1px,transparent 1px),
    linear-gradient(90deg,var(--grid-line) 1px,transparent 1px);
  background-size:56px 56px;
  mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,#000 30%,transparent 80%);
  -webkit-mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,#000 30%,transparent 80%);
}
#blogs .container{ max-width:1240px; margin:0 auto; position:relative; z-index:2; }
#blogs .eyebrow{
  display:inline-flex; align-items:center; gap:8px;
  padding:7px 16px 7px 14px; border-radius:999px;
  border:1px solid var(--border-2);
  background:linear-gradient(180deg,rgba(60,120,220,0.10),rgba(60,120,220,0.02));
  font-family:'JetBrains Mono',monospace;
  font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:var(--ink-2);
}
#blogs .eyebrow .dot{
  width:6px; height:6px; border-radius:50%;
  background:var(--teal); box-shadow:0 0 10px var(--teal);
}
#blogs[data-theme="light"] .eyebrow{ background:#fff; }
#blogs .h1{
  font-size:clamp(40px,5.4vw,68px);
  line-height:1.06; letter-spacing:-0.025em; font-weight:700;
  margin:22px 0 14px; text-wrap:balance;
}
#blogs .grad{
  background:var(--grad-text);
  -webkit-background-clip:text; background-clip:text; color:transparent;
}
#blogs .lede{
  font-size:clamp(15px,1.15vw,17.5px); color:var(--ink-2); line-height:1.6;
  max-width:680px; margin:0 0 22px; text-wrap:pretty;
}

/* ── list section ── */
#blogs .list-section{
  padding:40px 24px 90px; background:var(--bg); position:relative; overflow:hidden;
}
#blogs .bg-waves{
  position:absolute; left:-10%; right:-10%; top:30%; width:120%; height:60%;
  transform:translateY(-50%); pointer-events:none; opacity:.6;
}
@keyframes blogs-drift1{ from{transform:translateX(0)} to{transform:translateX(-820px)} }
@keyframes blogs-drift2{ from{transform:translateX(-200px)} to{transform:translateX(620px)} }
#blogs .wave-anim path:nth-child(1){ animation:blogs-drift1 22s linear infinite; }
#blogs .wave-anim path:nth-child(2){ animation:blogs-drift2 30s linear infinite; }
@media(prefers-reduced-motion:reduce){ #blogs .wave-anim path{ animation:none; } }

/* ── featured ── */
#blogs .featured{
  margin-bottom:28px; background:var(--panel);
  border:1px solid var(--border-2); border-radius:18px; overflow:hidden;
  display:grid; grid-template-columns:1.1fr 1fr; color:inherit;
  transition:border-color .2s ease,transform .2s ease,box-shadow .2s ease;
  position:relative; cursor:pointer;
}
#blogs .featured:hover{
  border-color:rgba(96,165,250,0.35); transform:translateY(-2px);
  box-shadow:0 24px 60px -22px rgba(37,99,235,0.5);
}
#blogs .featured .art{
  position:relative;
  background:
    radial-gradient(ellipse 80% 100% at 50% 50%,rgba(59,130,246,0.22),transparent 70%),
    linear-gradient(135deg,#0a1124 0%,#0e1a35 60%,#18254a 100%);
  min-height:320px; overflow:hidden;
}
#blogs[data-theme="light"] .featured .art{
  background:
    radial-gradient(ellipse 80% 100% at 50% 50%,rgba(96,165,250,0.35),transparent 70%),
    linear-gradient(135deg,#e2eafb 0%,#dbe5fb 60%,#c9d8f6 100%);
}
#blogs .featured .art svg{ position:absolute; inset:0; width:100%; height:100%; }
#blogs .featured .copy{
  padding:38px 36px 32px; display:flex; flex-direction:column; justify-content:center;
}
#blogs .meta-row{
  display:flex; gap:14px; align-items:center;
  font-family:'JetBrains Mono',monospace; font-size:10.5px;
  letter-spacing:0.16em; text-transform:uppercase; color:var(--ink-3); margin-bottom:18px;
}
#blogs .meta-row .tag{
  color:var(--brand-2); padding:4px 10px;
  border:1px solid rgba(96,165,250,0.28); border-radius:999px;
  background:rgba(59,130,246,0.08);
}
#blogs .featured h2{
  font-size:clamp(22px,2.6vw,32px); line-height:1.18;
  letter-spacing:-0.015em; font-weight:650; margin:0 0 14px; text-wrap:balance;
}
#blogs .featured p{ font-size:15px; line-height:1.6; color:var(--ink-2); margin:0 0 22px; }
#blogs .read{
  display:inline-flex; align-items:center; gap:8px;
  font-size:13px; font-weight:500; color:var(--brand-2);
  font-family:'JetBrains Mono',monospace; letter-spacing:0.06em; text-transform:uppercase;
}
#blogs .read svg{ width:14px; height:14px; transition:transform .2s ease; }
#blogs .featured:hover .read svg{ transform:translateX(3px); }

/* ── footer ── */
#blogs footer{ border-top:1px solid var(--border); padding:36px 24px; background:var(--bg); }
#blogs .foot{
  max-width:1240px; margin:0 auto; display:flex;
  justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;
  font-size:13px; color:var(--ink-3);
}
#blogs .foot-links{ display:flex; gap:24px; }
#blogs .foot-links a{ color:var(--ink-3); transition:color .15s; }
#blogs .foot-links a:hover{ color:var(--ink); }

/* ── responsive ── */
@media(max-width:980px){
  #blogs .featured{ grid-template-columns:1fr; }
  #blogs .featured .art{ min-height:220px; }
  #blogs .newsletter{ grid-template-columns:1fr; }
}
@media(max-width:620px){
  #blogs .hero{ padding-top:140px; padding-bottom:50px; }
  #blogs .featured .copy{ padding:24px 20px 20px; }
  #blogs .newsletter{ padding:24px 20px 20px; }
}
`;

/* ─── Featured SVG Art ───────────────────────────────────────────────────── */

function ArtFeatured() {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="none">
      <defs>
        <linearGradient id="bl-fla" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#60a5fa" stopOpacity="0.45" />
          <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
        <line x1="0" y1="80" x2="600" y2="80" />
        <line x1="0" y1="160" x2="600" y2="160" />
        <line x1="0" y1="240" x2="600" y2="240" />
        <line x1="0" y1="320" x2="600" y2="320" />
      </g>
      <g fill="#60a5fa" opacity="0.45">
        <rect x="40"  y="220" width="22" height="120" rx="2" />
        <rect x="80"  y="180" width="22" height="160" rx="2" />
        <rect x="120" y="240" width="22" height="100" rx="2" />
        <rect x="160" y="150" width="22" height="190" rx="2" />
        <rect x="200" y="200" width="22" height="140" rx="2" />
        <rect x="240" y="120" width="22" height="220" rx="2" />
        <rect x="280" y="170" width="22" height="170" rx="2" />
      </g>
      <path d="M0 250 Q 80 180 160 220 T 320 180 T 480 140 T 600 160 L 600 400 L 0 400 Z" fill="url(#bl-fla)" />
      <path d="M0 250 Q 80 180 160 220 T 320 180 T 480 140 T 600 160" fill="none" stroke="#93c5fd" strokeWidth="2.5" />
      <path d="M0 320 Q 100 280 200 290 T 400 240 T 600 220" fill="none" stroke="#2dd4bf" strokeWidth="2" opacity="0.7" />
      <g fill="#fff">
        <circle cx="160" cy="220" r="3.5" />
        <circle cx="320" cy="180" r="3.5" />
        <circle cx="480" cy="140" r="3.5" />
      </g>
    </svg>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────────── */

export default function BlogsPage() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const saved = localStorage.getItem("ants-blogs-theme") as Theme | null;
    if (saved === "dark" || saved === "light") setTheme(saved);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("ants-blogs-theme", next);
  }


  return (
    <div id="blogs" data-theme={theme}>
      <style dangerouslySetInnerHTML={{ __html: BLOGS_CSS }} />
      <Head>
        <title>Insights — ANTS Platform</title>
        <meta
          name="description"
          content="Research, frameworks and field reports from the CIOs, CISOs and Heads of AI building measurable AI workforces."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </Head>

      {/* ── Nav ─────────────────────────────────────────────────────────── */}
      <div className="nav-wrap">
        <nav className="nav" aria-label="Primary">
          <Link href="/" className="brand">
            <span className="logo">
              <img src="/ants-cropped.png" alt="ANTS" />
            </span>
            <b>ANTS</b><span className="sub"> Platform</span>
          </Link>
          <div className="nav-links">
            <Link href="/#platform">Platform</Link>
            <Link href="/#runtime">Observability</Link>
            <Link href="/#integrations">Integrations</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/docs">Docs</Link>
            <Link href="/blogs" className="active">Insights</Link>
          </div>
          <div className="nav-right">
            <button className="theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link href="/#contact" className="cta-pill">
              Contact Sales <ArrowRight size={14} />
            </Link>
          </div>
        </nav>
      </div>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <header className="hero">
        <div className="bg-grid" />
        <div className="container">
          <span className="eyebrow"><span className="dot" />Insights &amp; Field Notes</span>
          <h1 className="h1">
            Research &amp; Field Reports on<br />
            <span className="grad">AI Productivity</span>
          </h1>
          <p className="lede">
            Research, frameworks and field reports from the CIOs, CISOs and Heads of AI
            building the next generation of measurable AI workforces.
          </p>

        </div>
      </header>

      {/* ── List ─────────────────────────────────────────────────────────── */}
      <section className="list-section">
        <svg
          className="bg-waves wave-anim"
          viewBox="0 0 1640 400"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-1200 200 Q -1050 110 -900 200 T -600 200 T -300 200 T 0 200 T 300 200 T 600 200 T 900 200 T 1200 200 T 1500 200 T 1800 200 T 2100 200 T 2400 200 T 2700 200 T 3000 200"
            fill="none" stroke="var(--wave-1)" strokeWidth="1.4"
          />
          <path
            d="M-1200 252 Q -1050 162 -900 252 T -600 252 T -300 252 T 0 252 T 300 252 T 600 252 T 900 252 T 1200 252 T 1500 252 T 1800 252 T 2100 252 T 2400 252 T 2700 252 T 3000 252"
            fill="none" stroke="var(--wave-2)" strokeWidth="1.2"
          />
        </svg>

        <div className="container">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Link href={FEATURED.slug} className="featured">
                <div className="art">
                  <ArtFeatured />
                </div>
                <div className="copy">
                  <div className="meta-row">
                    <span className="tag">{FEATURED.tag}</span>
                    <span>{FEATURED.category}</span>
                    <span>{FEATURED.readTime}</span>
                    <span>{FEATURED.date}</span>
                  </div>
                  <h2>{FEATURED.title}</h2>
                  <p>{FEATURED.excerpt}</p>
                  <span className="read">
                    Read the article <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.div>

        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer>
        <div className="foot">
          <div>© 2026 ANTS Platform. All systems nominal.</div>
          <div className="foot-links">
            <Link href="/#platform">Platform</Link>
            <Link href="/#runtime">Observability</Link>
            <Link href="/docs">Docs</Link>
            <Link href="/blogs">Insights</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
