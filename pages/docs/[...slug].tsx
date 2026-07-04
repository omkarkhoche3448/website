import fs from "fs";
import path from "path";
import Head from "next/head";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import type { GetStaticPaths, GetStaticProps } from "next";
import { serialize } from "next-mdx-remote/serialize";
import { MDXRemote } from "next-mdx-remote";
import type { MDXRemoteSerializeResult } from "next-mdx-remote";
import {
  DV2_CSS,
  DV2Theme,
  TocItem,
  DocsSidebar,
  DocsTopNav,
  DocsToc,
  DocsFooter,
} from "../../src/components/DocsV2Shell";

/* ─── Utilities ─── */

function slugify(text: string): string {
  return String(text)
    .replace(/`[^`]*`/g, (m) => m.slice(1, -1))
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function getChildrenText(c: React.ReactNode): string {
  if (typeof c === "string" || typeof c === "number") return String(c);
  if (Array.isArray(c)) return c.map(getChildrenText).join("");
  if (c && typeof c === "object" && "props" in (c as object)) {
    return getChildrenText((c as React.ReactElement).props.children);
  }
  return "";
}

function extractTOC(markdown: string): TocItem[] {
  const items: TocItem[] = [];
  for (const line of markdown.split("\n")) {
    const h2 = line.match(/^## (.+)$/);
    const h3 = line.match(/^### (.+)$/);
    if (h2) {
      const raw = h2[1].replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
      items.push({ id: slugify(raw), label: raw, level: 2 });
    }
    if (h3) {
      const raw = h3[1].replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
      items.push({ id: slugify(raw), label: raw, level: 3 });
    }
  }
  return items;
}

/* Convert GFM pipe-tables to HTML so next-mdx-remote renders them without remark-gfm */
function tableRowCells(row: string): string[] {
  return row.replace(/^\||\|$/g, "").split("|").map(c => c.trim());
}
function fmtCell(t: string): string {
  // Escape chars MDX would treat as JSX (braces → expressions, angle brackets → tags)
  // BEFORE adding our own <strong>/<code> tags from markdown markers.
  const esc: Record<string, string> = { "<": "&lt;", ">": "&gt;", "{": "&#123;", "}": "&#125;" };
  return t
    .replace(/[<>{}]/g, (ch) => esc[ch])
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}
function convertTables(src: string): string {
  const lines = src.split("\n");
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const cur = lines[i].trim();
    const next = lines[i + 1]?.trim() ?? "";
    if (/^\|.+\|/.test(cur) && /^\|[-:| ]+\|/.test(next)) {
      const headers = tableRowCells(cur);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && /^\|/.test(lines[i].trim())) {
        rows.push(tableRowCells(lines[i].trim()));
        i++;
      }
      // Emit on a SINGLE line — MDX parses HTML as JSX and chokes on newlines
      // between block tags (<thead>/<tbody>), so keep the whole table contiguous.
      let html = "<table><thead><tr>";
      headers.forEach(h => { html += `<th>${fmtCell(h)}</th>`; });
      html += "</tr></thead><tbody>";
      rows.forEach(r => {
        html += "<tr>";
        r.forEach(c => { html += `<td>${fmtCell(c)}</td>`; });
        html += "</tr>";
      });
      html += "</tbody></table>";
      // Surround with blank lines so MDX treats it as a standalone flow block
      out.push("");
      out.push(html);
      out.push("");
    } else {
      out.push(lines[i]);
      i++;
    }
  }
  return out.join("\n");
}

function preprocessMDX(raw: string): string {
  // Strip YAML frontmatter
  let content = raw.replace(/^---[\s\S]*?---\s*\n/, "");
  // Strip import statements
  content = content.replace(/^import\s[^\n]*\n/gm, "");
  // Strip export default / export const (MDX metadata exports)
  content = content.replace(/^export\s+default[^\n]*\n/gm, "");
  content = content.replace(/^export\s+const\s+metadata[^=]*=[\s\S]*?\n\n/gm, "");
  // Convert GFM pipe-tables to HTML before MDX serialization
  content = convertTables(content);
  // Encode Tabs items array as a string prop so it survives next-mdx-remote serialization.
  // Array JSX props (e.g. items={['npm','pip']}) are sometimes lost after serialize().
  content = content.replace(
    /<Tabs\s+items=\{(\[[^\]]*\])\}>/g,
    (_match: string, raw: string) => {
      try {
        const arr: string[] = JSON.parse(raw.replace(/'/g, '"'));
        return `<Tabs _items="${arr.join(",")}">`;
      } catch {
        return _match;
      }
    }
  );
  return content.trim();
}

function getAllMdxFiles(dir: string, base = dir): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...getAllMdxFiles(full, base));
    } else if (entry.isFile() && entry.name.endsWith(".mdx")) {
      results.push(full);
    }
  }
  return results;
}

/* ─── Custom MDX components (Nextra stubs) ─── */

function Callout({ children, type = "default", emoji }: { children: React.ReactNode; type?: string; emoji?: string }) {
  const cls = type === "warning" || type === "error" ? "dv2-warn" : type === "info" ? "dv2-tip" : "dv2-note";
  const icon = emoji || (type === "warning" ? "⚠" : type === "error" ? "✕" : "ℹ");
  return (
    <div className={`dv2-callout ${cls}`}>
      <div className="dv2-callout-ico">{icon}</div>
      <div className="dv2-callout-body">{children}</div>
    </div>
  );
}

function Tabs({ children, items, _items }: { children: React.ReactNode; items?: string[]; _items?: string }) {
  const [active, setActive] = useState(0);
  const childArray = React.Children.toArray(children).filter(React.isValidElement);
  const resolved = (Array.isArray(items) && items.length > 0) ? items
    : (typeof _items === "string" && _items) ? _items.split(",")
    : null;
  const tabNames = resolved && resolved.length > 0 ? resolved : childArray.map((_, i) => `Tab ${i + 1}`);
  return (
    <div className="dv2-tabs-wrapper">
      <div className="dv2-tabs-list">
        {tabNames.map((name, i) => (
          <button key={i} className={`dv2-tab-btn${active === i ? " dv2-active" : ""}`}
            onClick={() => setActive(i)}>
            {name}
          </button>
        ))}
      </div>
      <div>{childArray[active]}</div>
    </div>
  );
}

function Tab({ children }: { children: React.ReactNode }) {
  return <div className="dv2-tab-panel dv2-active">{children}</div>;
}

function Steps({ children }: { children: React.ReactNode }) {
  return <div style={{ borderLeft: "2px solid var(--dv2-accent)", paddingLeft: "24px", margin: "24px 0" }}>{children}</div>;
}

function Step({ children }: { children: React.ReactNode }) {
  return <div style={{ marginBottom: "24px" }}>{children}</div>;
}

function Cards({ children }: { children: React.ReactNode }) {
  return <div className="dv2-cards">{children}</div>;
}

function Card({ title, href, children }: { title?: string; href?: string; children?: React.ReactNode }) {
  return (
    <a href={href || "#"} className="dv2-card">
      {title && <div className="dv2-card-h">{title}</div>}
      {children && <div className="dv2-card-p">{children}</div>}
    </a>
  );
}

function FileTree({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: "var(--dv2-mono)", fontSize: "13px", background: "var(--dv2-bg-soft)", border: "1px solid var(--dv2-border)", borderRadius: "var(--dv2-r)", padding: "16px 20px", margin: "16px 0" }}>
      {children}
    </div>
  );
}

function FileTreeFolder({ name, children }: { name?: string; children?: React.ReactNode }) {
  return <div><div>📁 {name}</div><div style={{ paddingLeft: "16px" }}>{children}</div></div>;
}

function FileTreeFile({ name }: { name?: string }) {
  return <div>📄 {name}</div>;
}

/* ─── Syntax highlighting ─── */

const KW = new Set([
  "import","from","export","const","let","var","function","class","return",
  "async","await","if","else","for","while","in","of","new","this","typeof",
  "instanceof","void","try","catch","finally","throw","switch","case","break",
  "continue","default","do","delete","debugger","yield","super",
  "null","undefined","true","false",
  "def","self","None","True","False","and","or","not","elif","except",
  "with","as","pass","raise","lambda","global","nonlocal","del","assert","is",
  "type","interface","enum","namespace","abstract","implements","extends",
  "readonly","static","public","private","protected","override","declare",
]);

type Tok = { t: string; c?: string };

function tokenize(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    // Python / shell comment
    if (ch === "#") {
      const nl = src.indexOf("\n", i); const e = nl === -1 ? src.length : nl;
      out.push({ t: src.slice(i, e), c: "tok-c" }); i = e; continue;
    }
    // JS line comment
    if (ch === "/" && src[i+1] === "/") {
      const nl = src.indexOf("\n", i); const e = nl === -1 ? src.length : nl;
      out.push({ t: src.slice(i, e), c: "tok-c" }); i = e; continue;
    }
    // JS block comment
    if (ch === "/" && src[i+1] === "*") {
      const e2 = src.indexOf("*/", i+2); const e = e2 === -1 ? src.length : e2+2;
      out.push({ t: src.slice(i, e), c: "tok-c" }); i = e; continue;
    }
    // Triple-quoted string (Python)
    if ((ch === '"' || ch === "'") && src.slice(i, i+3) === ch.repeat(3)) {
      const q3 = ch.repeat(3); const e2 = src.indexOf(q3, i+3);
      const e = e2 === -1 ? src.length : e2+3;
      out.push({ t: src.slice(i, e), c: "tok-s" }); i = e; continue;
    }
    // Single-quoted / double-quoted / template string
    if (ch === '"' || ch === "'" || ch === "`") {
      let j = i+1;
      while (j < src.length) {
        if (src[j] === "\\") { j += 2; continue; }
        if (src[j] === ch) { j++; break; }
        j++;
      }
      out.push({ t: src.slice(i, j), c: "tok-s" }); i = j; continue;
    }
    // Identifier / keyword
    if (/[a-zA-Z_]/.test(ch)) {
      let j = i; while (j < src.length && /\w/.test(src[j])) j++;
      const w = src.slice(i, j);
      out.push({ t: w, c: KW.has(w) ? "tok-k" : undefined }); i = j; continue;
    }
    // Number
    if (/[0-9]/.test(ch)) {
      let j = i; while (j < src.length && /[0-9.xXa-fA-FbBoOeE_]/.test(src[j])) j++;
      out.push({ t: src.slice(i, j), c: "tok-d" }); i = j; continue;
    }
    out.push({ t: ch }); i++;
  }
  return out;
}

const LANG_LABEL: Record<string, string> = {
  python:"python", py:"python",
  javascript:"javascript", js:"javascript",
  typescript:"typescript", ts:"typescript",
  jsx:"jsx", tsx:"tsx",
  bash:"bash", sh:"shell", shell:"shell",
  json:"json", yaml:"yaml", yml:"yaml",
  toml:"toml", html:"html", css:"css",
  sql:"sql", go:"go", rust:"rust",
};

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="5" width="9" height="10" rx="1.5"/>
      <path d="M11 5V4a1.5 1.5 0 0 0-1.5-1.5H3A1.5 1.5 0 0 0 1.5 4v8A1.5 1.5 0 0 0 3 13.5h1"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="2,9 6,13 14,4"/>
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2H2v4M10 2h4v4M6 14H2v-4M10 14h4v-4"/>
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4l8 8M12 4l-8 8"/>
    </svg>
  );
}

/* Render Mermaid diagrams client-side (mermaid uses the DOM, so SSR is skipped) */
let __mmdSeq = 0;
function Mermaid({ code }: { code: string }) {
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [open, setOpen] = useState(false);

  // Track the docs-v2 theme so the diagram re-renders on light/dark toggle
  useEffect(() => {
    const el = document.getElementById("docs-v2");
    const read = () => setTheme(el?.getAttribute("data-theme") === "dark" ? "dark" : "light");
    read();
    const obs = new MutationObserver(read);
    if (el) obs.observe(el, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: theme === "dark" ? "dark" : "default",
          securityLevel: "loose",
          // Render at natural px size (legible text). Inline view scales it down to fit
          // the column (complete diagram); the fullscreen dialog shows it large.
          flowchart: { useMaxWidth: false, htmlLabels: true, curve: "basis" },
          themeVariables: { fontSize: "15px" },
        });
        const { svg } = await mermaid.render(`dv2mmd${++__mmdSeq}`, code);
        if (!cancelled) { setSvg(svg); setFailed(false); }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => { cancelled = true; };
  }, [code, theme]);

  // Close on Escape + lock background scroll while the dialog is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  if (failed) {
    return <pre style={{ background: "#1e1e2e", color: "#cdd6f4", padding: "18px 20px", borderRadius: "12px", overflow: "auto", fontFamily: "monospace", fontSize: "13px", lineHeight: "1.7" }}>{code}</pre>;
  }
  return (
    <>
      <div className="dv2-mermaid">
        {svg && (
          <button className="dv2-mermaid-expand" onClick={() => setOpen(true)} title="View fullscreen">
            <ExpandIcon /> Fullscreen
          </button>
        )}
        {svg
          ? <div className="dv2-mermaid-svg" dangerouslySetInnerHTML={{ __html: svg }} />
          : <span className="dv2-mermaid-loading">Rendering diagram…</span>}
      </div>
      {open && svg && (
        <div className="dv2-mermaid-modal" onClick={() => setOpen(false)} role="dialog" aria-modal="true">
          <div className="dv2-mermaid-modal-bar">
            <span className="dv2-mermaid-modal-title">Diagram</span>
            <button className="dv2-mermaid-modal-close" onClick={() => setOpen(false)}>
              <CloseIcon /> Close
            </button>
          </div>
          <div
            className="dv2-mermaid-modal-body"
            onClick={(e) => e.stopPropagation()}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </div>
      )}
    </>
  );
}

function CodeBlock({ children }: React.HTMLAttributes<HTMLPreElement>) {
  const [copied, setCopied] = useState(false);

  const codeEl = React.Children.toArray(children).find(
    (c): c is React.ReactElement => React.isValidElement(c)
  ) as React.ReactElement | undefined;

  if (!codeEl) {
    return (
      <pre style={{ background:"#1e1e2e", color:"#cdd6f4", padding:"18px 20px", borderRadius:"12px", overflow:"auto", fontFamily:"monospace", fontSize:"13px", lineHeight:"1.7" }}>
        {children}
      </pre>
    );
  }

  const rawLang = String(codeEl.props?.className ?? "").replace("language-", "").toLowerCase();
  const raw = String(codeEl.props?.children ?? "").replace(/\n$/, "");

  // Mermaid diagrams render as SVG, not as a code block
  if (rawLang === "mermaid") {
    return <Mermaid code={raw} />;
  }

  const lang = LANG_LABEL[rawLang] || rawLang || "code";
  const tokens = tokenize(raw);

  const copy = () => {
    navigator.clipboard?.writeText(raw)?.then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="dv2-codeblock">
      <div className="dv2-code-head">
        <span>{lang}</span>
        <button className={`dv2-code-copy${copied ? " dv2-copied" : ""}`} onClick={copy} title="Copy">
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
      </div>
      <div className="dv2-code-body">
        {tokens.map((tk, idx) =>
          tk.c
            ? <span key={idx} className={tk.c}>{tk.t}</span>
            : <React.Fragment key={idx}>{tk.t}</React.Fragment>
        )}
      </div>
    </div>
  );
}

/* ── Pillar Diagram ── */
function PillarDiagram() {
  const pillars = [
    { n:"01", ico:"💰", title:"AI Cost", tag:"FinOps", desc:"Cost Visibility, Allocation, Optimization & Accountability", feats:["Token Usage Monitoring","Cost Attribution","Budget Management","ROI Analytics"], c:"#10b981" },
    { n:"02", ico:"⚡", title:"AI Resilient", tag:"SRE", desc:"Latency, Performance, Availability & Reliability", feats:["End-to-End Tracing","Performance Monitoring","Automated Alerting","Incident Response"], c:"#3b82f6" },
    { n:"03", ico:"🛡️", title:"AI Governance", tag:"Security", desc:"Compliance, Risk Management & Policy Enforcement", feats:["PII Detection","Security Guardrails","Compliance Reporting","Audit Trails"], c:"#ef4444" },
  ];
  return (
    <div className="dv2-pillar-diagram">
      <div className="dv2-pillar-fw-bar">
        <span className="dv2-pillar-fw-lbl">🏗 LLMOps Framework</span>
        <span className="dv2-pillar-fw-sub">Large Language Model Operations</span>
      </div>
      <div className="dv2-pillars-row">
        {pillars.map(p => (
          <div key={p.n} className="dv2-pillar-card" style={{"--pc": p.c} as React.CSSProperties}>
            <div className="dv2-pillar-card-head">
              <span className="dv2-pillar-card-n">PILLAR {p.n}</span>
              <span className="dv2-pillar-card-ico">{p.ico}</span>
            </div>
            <div className="dv2-pillar-card-body">
              <div className="dv2-pillar-card-title">{p.title}</div>
              <span className="dv2-pillar-card-tag">{p.tag}</span>
              <p className="dv2-pillar-card-desc">{p.desc}</p>
              <ul className="dv2-pillar-card-feats">
                {p.feats.map(f => <li key={f}>{f}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IncidentFlowDiagram() {
  return (
    <div className="dv2-iflow">
      <div className="dv2-iflow-step" style={{"--step-c":"#3b82f6"} as React.CSSProperties}>
        <div className="dv2-iflow-dot">1</div>
        <div className="dv2-iflow-content">
          <div className="dv2-iflow-lbl">AI Resilient (SRE)</div>
          <div className="dv2-iflow-txt">Detects high error rate → Alert sent to on-call engineer</div>
        </div>
      </div>
      <div className="dv2-iflow-step" style={{"--step-c":"#10b981"} as React.CSSProperties}>
        <div className="dv2-iflow-dot">2</div>
        <div className="dv2-iflow-content">
          <div className="dv2-iflow-lbl">AI Cost (FinOps)</div>
          <div className="dv2-iflow-txt">Identifies cost spike → Related to failed retries</div>
        </div>
      </div>
      <div className="dv2-iflow-step" style={{"--step-c":"#ef4444"} as React.CSSProperties}>
        <div className="dv2-iflow-dot">3</div>
        <div className="dv2-iflow-content">
          <div className="dv2-iflow-lbl">AI Governance</div>
          <div className="dv2-iflow-txt">Reviews audit logs → No security breach, compliance maintained</div>
        </div>
      </div>
      <div className="dv2-iflow-result">
        <div className="dv2-iflow-result-lbl">Resolution</div>
        <div className="dv2-iflow-result-txt">Performance fixed · Cost impact tracked · Compliance documented</div>
      </div>
    </div>
  );
}

function CostOptFlowDiagram() {
  return (
    <div className="dv2-iflow">
      <div className="dv2-iflow-step" style={{"--step-c":"#10b981"} as React.CSSProperties}>
        <div className="dv2-iflow-dot">1</div>
        <div className="dv2-iflow-content">
          <div className="dv2-iflow-lbl">AI Cost (FinOps)</div>
          <div className="dv2-iflow-txt">Identifies expensive queries → Customer X costs $500/day</div>
        </div>
      </div>
      <div className="dv2-iflow-step" style={{"--step-c":"#3b82f6"} as React.CSSProperties}>
        <div className="dv2-iflow-dot">2</div>
        <div className="dv2-iflow-content">
          <div className="dv2-iflow-lbl">AI Resilient (SRE)</div>
          <div className="dv2-iflow-txt">Analyzes latency → Slow queries causing retries</div>
        </div>
      </div>
      <div className="dv2-iflow-step" style={{"--step-c":"#ef4444"} as React.CSSProperties}>
        <div className="dv2-iflow-dot">3</div>
        <div className="dv2-iflow-content">
          <div className="dv2-iflow-lbl">AI Governance</div>
          <div className="dv2-iflow-txt">Checks data access → Authorization and policy compliance confirmed</div>
        </div>
      </div>
      <div className="dv2-iflow-result">
        <div className="dv2-iflow-result-lbl">Optimization</div>
        <div className="dv2-iflow-result-txt">Query performance improved · Cost reduction validated · Changes audited</div>
      </div>
    </div>
  );
}

/* ── Data model hierarchy ── */
const HIER_DATASETS: Record<string, { name: string; desc: string; ico: string }[]> = {
  datamodel: [
    { name: "Organization", desc: "Your company or team",               ico: "🏢" },
    { name: "Project",      desc: "A logical grouping of agents",       ico: "📁" },
    { name: "Environment",  desc: "Deployment environment",             ico: "🌐" },
    { name: "Agent",        desc: "An AI agent or system",              ico: "🤖" },
    { name: "Trace",        desc: "Complete execution of a request",    ico: "🧵" },
    { name: "Span",         desc: "Single unit of work within a trace", ico: "▪" },
    { name: "Event",        desc: "Point-in-time occurrence",           ico: "⚡" },
  ],
  concept: [
    { name: "Trace", desc: "Complete request lifecycle", ico: "🧵" },
    { name: "Span",  desc: "Unit of work",               ico: "▪" },
    { name: "Event", desc: "Point-in-time occurrence",   ico: "⚡" },
  ],
};
function DataHierarchy({ variant = "datamodel" }: { variant?: string }) {
  const levels = HIER_DATASETS[variant] ?? HIER_DATASETS.datamodel;
  return (
    <div className="dv2-hier">
      {levels.map((l, i) => (
        <div key={i} className="dv2-hier-row" style={{ paddingLeft: i * 24 }}>
          {i > 0 && <span className="dv2-hier-arrow">↳</span>}
          <div className="dv2-hier-card">
            <span className="dv2-hier-ico">{l.ico}</span>
            <span className="dv2-hier-name">{l.name}</span>
            <span className="dv2-hier-desc">{l.desc}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Span/Event structure tree ── */
function SpanTree() {
  type Node = { type: "span" | "event"; label: string; depth: number };
  const nodes: Node[] = [
    { type: "span",  label: "Classify intent",         depth: 0 },
    { type: "event", label: "LLM tokens used: 50",      depth: 1 },
    { type: "span",  label: "Retrieve context",         depth: 0 },
    { type: "span",  label: "Query vector DB",          depth: 1 },
    { type: "event", label: "Found 3 documents",        depth: 2 },
    { type: "span",  label: "Fetch customer history",   depth: 1 },
    { type: "span",  label: "Generate response",        depth: 0 },
    { type: "event", label: "LLM tokens used: 200",     depth: 1 },
    { type: "span",  label: "Send response",            depth: 0 },
  ];
  return (
    <div className="dv2-ttree">
      <div className="dv2-ttree-head">
        <span className="dv2-ttree-id">🧵 Process customer support query</span>
        <span className="dv2-ttree-meta">trace</span>
      </div>
      <div className="dv2-ttree-body">
        {nodes.map((n, i) => (
          <div key={i} className="dv2-ttree-row" style={{ paddingLeft: 16 + n.depth * 24 }}>
            {n.depth > 0 && <span className="dv2-ttree-guide" />}
            <span className={`dv2-stree-badge dv2-stree-${n.type}`}>{n.type === "span" ? "SPAN" : "EVENT"}</span>
            <span className="dv2-ttree-name">{n.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Event timeline ── */
function Timeline() {
  type Row = { t: string; label: string; depth: number };
  const rows: Row[] = [
    { t: "0ms",    label: "Trace started",               depth: 0 },
    { t: "10ms",   label: "Input validated",             depth: 0 },
    { t: "50ms",   label: "Context retrieval started",   depth: 0 },
    { t: "60ms",   label: "Database query started",      depth: 1 },
    { t: "150ms",  label: "Database query completed",    depth: 1 },
    { t: "200ms",  label: "Context retrieval completed", depth: 0 },
    { t: "220ms",  label: "LLM inference started",       depth: 0 },
    { t: "230ms",  label: "Prompt constructed",          depth: 1 },
    { t: "250ms",  label: "API call started",            depth: 1 },
    { t: "2200ms", label: "API call completed",          depth: 1 },
    { t: "2220ms", label: "Response parsed",             depth: 1 },
    { t: "2220ms", label: "LLM inference completed",     depth: 0 },
    { t: "2250ms", label: "Response formatted",          depth: 0 },
    { t: "2300ms", label: "Trace completed",             depth: 0 },
  ];
  return (
    <div className="dv2-tl">
      {rows.map((r, i) => (
        <div key={i} className={`dv2-tl-row${r.depth > 0 ? " dv2-tl-sub" : ""}`}>
          <span className="dv2-tl-time">{r.t}</span>
          <span className="dv2-tl-node" />
          <span className="dv2-tl-label">{r.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Cost breakdown ── */
function CostBreakdown() {
  const cats = [
    { name: "LLM API Calls",  pct: 70, c: "#6366f1", items: [
      { name: "GPT-4",   amt: "$5,250", sub: "75%" },
      { name: "GPT-3.5", amt: "$1,050", sub: "15%" },
      { name: "Claude",  amt: "$700",   sub: "10%" },
    ]},
    { name: "Embeddings",     pct: 15, c: "#3b82f6", items: [
      { name: "text-embedding-ada-002", amt: "$1,125", sub: "" },
    ]},
    { name: "Vector Storage", pct: 10, c: "#10b981", items: [
      { name: "Pinecone", amt: "$750", sub: "" },
    ]},
    { name: "Infrastructure", pct: 5,  c: "#f59e0b", items: [
      { name: "Compute", amt: "$375", sub: "" },
    ]},
  ];
  return (
    <div className="dv2-cbreak">
      <div className="dv2-cbreak-head">AI Costs Breakdown</div>
      <div className="dv2-cbreak-body">
        {cats.map((cat) => (
          <div key={cat.name} className="dv2-cbreak-cat">
            <div className="dv2-cbreak-cat-row">
              <span className="dv2-cbreak-dot" style={{ background: cat.c }} />
              <span className="dv2-cbreak-cat-name">{cat.name}</span>
              <div className="dv2-cbreak-bar"><div style={{ width: `${cat.pct}%`, background: cat.c }} /></div>
              <span className="dv2-cbreak-cat-pct">{cat.pct}%</span>
            </div>
            <div className="dv2-cbreak-items">
              {cat.items.map((it) => (
                <div key={it.name} className="dv2-cbreak-item">
                  <span className="dv2-cbreak-item-name">{it.name}</span>
                  <span className="dv2-cbreak-item-amt">{it.amt}{it.sub ? ` · ${it.sub}` : ""}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="dv2-cbreak-total">
        <span className="dv2-cbreak-total-lbl">Total</span>
        <span className="dv2-cbreak-total-amt">$7,500<small>/month</small></span>
      </div>
    </div>
  );
}

/* ── Cost dashboard ── */
function CostDashboard() {
  const stats = [
    { label: "Today",      value: "$245.50", delta: "12%", dir: "up" as const },
    { label: "This Week",  value: "$1,680",  delta: "5%",  dir: "down" as const },
    { label: "This Month", value: "$6,420",  delta: "8%",  dir: "up" as const },
  ];
  const budget = { total: "$10,000", pct: 64 };
  const consumers = [
    { rank: 1, name: "customer-support",   amount: "$2,100", pct: 33 },
    { rank: 2, name: "content-generation", amount: "$1,800", pct: 28 },
    { rank: 3, name: "code-assistant",     amount: "$1,200", pct: 19 },
  ];
  return (
    <div className="dv2-cdash">
      <div className="dv2-cdash-head">
        <span className="dv2-cdash-title">📊 AI Spending Overview</span>
        <span className="dv2-cdash-live"><i />Live</span>
      </div>
      <div className="dv2-cdash-stats">
        {stats.map((s) => (
          <div key={s.label} className="dv2-cdash-stat">
            <div className="dv2-cdash-stat-label">{s.label}</div>
            <div className="dv2-cdash-stat-val">{s.value}</div>
            <span className={`dv2-cdash-delta dv2-cdash-${s.dir}`}>
              {s.dir === "up" ? "↑" : "↓"} {s.delta}
            </span>
          </div>
        ))}
      </div>
      <div className="dv2-cdash-budget">
        <div className="dv2-cdash-budget-top">
          <span>Monthly Budget</span>
          <span className="dv2-cdash-budget-num">{budget.total} · <b>{budget.pct}% used</b></span>
        </div>
        <div className="dv2-cdash-budget-bar">
          <div className="dv2-cdash-budget-fill" style={{ width: `${budget.pct}%` }} />
        </div>
      </div>
      <div className="dv2-cdash-consumers">
        <div className="dv2-cdash-sec-title">Top Consumers</div>
        {consumers.map((c) => (
          <div key={c.rank} className="dv2-cdash-consumer">
            <span className="dv2-cdash-rank">{c.rank}</span>
            <span className="dv2-cdash-cname">{c.name}</span>
            <div className="dv2-cdash-cbar"><div style={{ width: `${c.pct}%` }} /></div>
            <span className="dv2-cdash-camt">{c.amount}</span>
            <span className="dv2-cdash-cpct">{c.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Trace span tree ── */
function TraceTree() {
  type Node = { name: string; dur: string; depth: number; kind: "llm" | "io" | "compute" };
  const nodes: Node[] = [
    { name: "input-validation",    dur: "10ms",  depth: 0, kind: "compute" },
    { name: "context-retrieval",   dur: "200ms", depth: 0, kind: "io" },
    { name: "fetch-user-data",     dur: "50ms",  depth: 1, kind: "io" },
    { name: "fetch-history",       dur: "100ms", depth: 1, kind: "io" },
    { name: "fetch-preferences",   dur: "50ms",  depth: 1, kind: "io" },
    { name: "llm-inference",       dur: "2.0s",  depth: 0, kind: "llm" },
    { name: "prompt-construction", dur: "20ms",  depth: 1, kind: "compute" },
    { name: "api-call",            dur: "1.95s", depth: 1, kind: "llm" },
    { name: "response-parsing",    dur: "30ms",  depth: 1, kind: "compute" },
    { name: "response-formatting", dur: "290ms", depth: 0, kind: "compute" },
  ];
  const colors: Record<Node["kind"], string> = { llm: "#f59e0b", io: "#3b82f6", compute: "#10b981" };
  return (
    <div className="dv2-ttree">
      <div className="dv2-ttree-head">
        <span className="dv2-ttree-id">trace_abc123</span>
        <span className="dv2-ttree-meta"><i className="dv2-ttree-ok" /> Success · 2.5s</span>
      </div>
      <div className="dv2-ttree-body">
        {nodes.map((n, i) => (
          <div key={i} className="dv2-ttree-row" style={{ paddingLeft: 16 + n.depth * 24 }}>
            {n.depth > 0 && <span className="dv2-ttree-guide" />}
            <span className="dv2-ttree-bullet" style={{ background: colors[n.kind] }} />
            <span className="dv2-ttree-name">{n.name}</span>
            <span className="dv2-ttree-dur">{n.dur}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Trace Waterfall (flamegraph) ── */
type WfSpan = { name: string; start: number; dur: number; d: string; depth: number; kind: "root" | "llm" | "io" | "compute" };
const WF_DATASETS: Record<string, { title: string; total: number; totalLabel: string; spans: WfSpan[] }> = {
  support: {
    title: "customer-support-query", total: 2500, totalLabel: "2.5s total",
    spans: [
      { name: "customer-support-query", start: 0,    dur: 2500, d: "2.5s",  depth: 0, kind: "root" },
      { name: "input-validation",       start: 0,    dur: 10,   d: "10ms",  depth: 1, kind: "compute" },
      { name: "context-retrieval",      start: 10,   dur: 200,  d: "200ms", depth: 1, kind: "io" },
      { name: "fetch-user",             start: 10,   dur: 50,   d: "50ms",  depth: 2, kind: "io" },
      { name: "fetch-history",          start: 60,   dur: 100,  d: "100ms", depth: 2, kind: "io" },
      { name: "fetch-prefs",            start: 160,  dur: 50,   d: "50ms",  depth: 2, kind: "io" },
      { name: "llm-inference",          start: 210,  dur: 2000, d: "2.0s",  depth: 1, kind: "llm" },
      { name: "construct",              start: 210,  dur: 20,   d: "20ms",  depth: 2, kind: "compute" },
      { name: "api-call",               start: 230,  dur: 1950, d: "1.95s", depth: 2, kind: "llm" },
      { name: "parse",                  start: 2180, dur: 30,   d: "30ms",  depth: 2, kind: "compute" },
      { name: "format",                 start: 2210, dur: 290,  d: "290ms", depth: 1, kind: "compute" },
    ],
  },
  agent: {
    title: "agent-execution", total: 2300, totalLabel: "2.3s total",
    spans: [
      { name: "agent-execution",  start: 0,    dur: 2300, d: "2.3s",  depth: 0, kind: "root" },
      { name: "validate",         start: 0,    dur: 10,   d: "10ms",  depth: 1, kind: "compute" },
      { name: "retrieve-context", start: 10,   dur: 150,  d: "150ms", depth: 1, kind: "io" },
      { name: "db-query",         start: 10,   dur: 90,   d: "90ms",  depth: 2, kind: "io" },
      { name: "llm-inference",    start: 160,  dur: 2000, d: "2.0s",  depth: 1, kind: "llm" },
      { name: "construct",        start: 160,  dur: 10,   d: "10ms",  depth: 2, kind: "compute" },
      { name: "api-call",         start: 170,  dur: 1980, d: "1.98s", depth: 2, kind: "llm" },
      { name: "parse",            start: 2150, dur: 10,   d: "10ms",  depth: 2, kind: "compute" },
      { name: "format",           start: 2160, dur: 30,   d: "30ms",  depth: 1, kind: "compute" },
    ],
  },
};
function TraceWaterfall({ variant = "support" }: { variant?: string }) {
  const data = WF_DATASETS[variant] ?? WF_DATASETS.support;
  const { title, total, totalLabel, spans } = data;
  const colors: Record<WfSpan["kind"], string> = { root: "#6366f1", llm: "#f59e0b", io: "#3b82f6", compute: "#10b981" };
  return (
    <div className="dv2-trace">
      <div className="dv2-trace-head">
        <span className="dv2-trace-title">⎯ {title}</span>
        <span className="dv2-trace-dur">{totalLabel}</span>
      </div>
      <div className="dv2-trace-rows">
        {spans.map((s, i) => (
          <div key={i} className="dv2-trace-row">
            <div className="dv2-trace-name" style={{ paddingLeft: 4 + s.depth * 15 }}>
              <span className="dv2-trace-tick" style={{ background: colors[s.kind] }} />
              <span className="dv2-trace-spanname">{s.name}</span>
              <b>{s.d}</b>
            </div>
            <div className="dv2-trace-track">
              <div
                className="dv2-trace-bar"
                style={{
                  left: `${(s.start / total) * 100}%`,
                  width: `${Math.max((s.dur / total) * 100, 0.5)}%`,
                  background: colors[s.kind],
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="dv2-trace-legend">
        <span><i style={{ background: colors.llm }} />LLM</span>
        <span><i style={{ background: colors.io }} />I/O · Retrieval</span>
        <span><i style={{ background: colors.compute }} />Compute</span>
      </div>
    </div>
  );
}

/* Heading components with IDs for anchor links */
function H1({ children, ...p }: React.HTMLAttributes<HTMLHeadingElement>) {
  const id = slugify(getChildrenText(children));
  return <h1 id={id} {...p}>{children}</h1>;
}
function H2({ children, ...p }: React.HTMLAttributes<HTMLHeadingElement>) {
  const id = slugify(getChildrenText(children));
  return <h2 id={id} {...p}>{children}</h2>;
}
function H3({ children, ...p }: React.HTMLAttributes<HTMLHeadingElement>) {
  const id = slugify(getChildrenText(children));
  return <h3 id={id} {...p}>{children}</h3>;
}

// Attach Tab as compound property so <Tabs.Tab> in MDX resolves to components.Tabs.Tab
(Tabs as any).Tab = Tab;

const MDX_COMPONENTS = {
  Callout, Tabs, Tab, Steps, Step, Cards, Card,
  FileTree, FileTreeFolder, FileTreeFile,
  PillarDiagram, IncidentFlowDiagram, CostOptFlowDiagram, TraceWaterfall, TraceTree, DataHierarchy,
  SpanTree, Timeline, CostDashboard, CostBreakdown,
  h1: H1, h2: H2, h3: H3,
  pre: CodeBlock,
};

/* ─── Static generation ─── */

const DOCS_DIR = path.join(process.cwd(), "content/docs-legacy");

export const getStaticPaths: GetStaticPaths = async () => {
  const files = getAllMdxFiles(DOCS_DIR);
  const paths: { params: { slug: string[] } }[] = [];

  for (const file of files) {
    const rel = path.relative(DOCS_DIR, file);
    const withoutExt = rel.replace(/\.mdx$/, "").replace(/\\/g, "/");

    // Skip root index (handled by /docs)
    if (withoutExt === "index") continue;

    // Collapse /index suffix → parent slug
    const clean = withoutExt.replace(/\/index$/, "");
    const slug = clean.split("/").filter(Boolean);

    if (slug.length > 0) {
      paths.push({ params: { slug } });
    }
  }

  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = (params?.slug as string[]) || [];

  // Try slug as file, then as index file
  let filePath = path.join(DOCS_DIR, ...slug) + ".mdx";
  if (!fs.existsSync(filePath)) {
    filePath = path.join(DOCS_DIR, ...slug, "index.mdx");
  }
  if (!fs.existsSync(filePath)) {
    return { notFound: true };
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  const processed = preprocessMDX(raw);
  const toc = extractTOC(processed);

  // Extract title from first h1
  const h1Match = processed.match(/^# (.+)$/m);
  const title = h1Match
    ? h1Match[1].replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").trim()
    : slug[slug.length - 1].replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

  // Breadcrumb: e.g. ['getting-started', 'installation']
  const breadcrumb = slug.map((s) => s.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()));

  // Serialize MDX
  let mdxSource: MDXRemoteSerializeResult | null = null;
  try {
    mdxSource = await serialize(processed, {
      mdxOptions: { development: process.env.NODE_ENV === "development" },
    });
  } catch (_err) {
    // Fallback: strip all JSX-like tags for plain markdown rendering
    try {
      const stripped = processed
        .replace(/<[A-Z][^>]*\/>/g, "")
        .replace(/<[A-Z][^>]*>[\s\S]*?<\/[A-Z][^>]*>/g, "")
        .trim();
      mdxSource = await serialize(stripped, { mdxOptions: {} });
    } catch (_err2) {
      mdxSource = null;
    }
  }

  return {
    props: {
      mdxSource,
      rawContent: processed,
      toc,
      title,
      breadcrumb,
      slug,
    },
  };
};

/* ─── Page component ─── */

interface PageProps {
  mdxSource: MDXRemoteSerializeResult | null;
  rawContent: string;
  toc: TocItem[];
  title: string;
  breadcrumb: string[];
  slug: string[];
}

export default function DocsSlugPage({ mdxSource, rawContent, toc, title, breadcrumb, slug }: PageProps) {
  const [theme, setTheme] = useState<DV2Theme>("light");

  useEffect(() => {
    const saved = localStorage.getItem("ants-dv2-theme") as DV2Theme | null;
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  function toggleTheme() {
    const next: DV2Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("ants-dv2-theme", next);
  }

  const activePath = `/docs/${slug.join("/")}`;

  return (
    <div id="docs-v2" data-theme={theme}>
      <style dangerouslySetInnerHTML={{ __html: DV2_CSS }} />
      <Head>
        <title>{`${title} · ANTS Platform Docs`}</title>
        <link rel="icon" href="/ants-cropped.png" type="image/png" />
        <meta name="description" content={`${title} — ANTS Platform documentation`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </Head>

      <DocsTopNav theme={theme} onToggleTheme={toggleTheme} />

      <div className="dv2-shell">
        <DocsSidebar activePath={activePath} />

        <main className="dv2-content">
          {/* Breadcrumb */}
          <div className="dv2-crumbs">
            <a href="/docs">Docs</a>
            {breadcrumb.slice(0, -1).map((crumb, i) => (
              <span key={i}>
                <span className="dv2-sep">/</span>
                <span>{crumb}</span>
              </span>
            ))}
            {breadcrumb.length > 0 && (
              <>
                <span className="dv2-sep">/</span>
                <span className="dv2-cur">{breadcrumb[breadcrumb.length - 1]}</span>
              </>
            )}
          </div>

          {/* MDX content */}
          {mdxSource ? (
            <MDXRemote {...mdxSource} components={MDX_COMPONENTS} />
          ) : (
            <pre style={{ whiteSpace: "pre-wrap", fontFamily: "var(--dv2-mono)", fontSize: "13px" }}>
              {rawContent}
            </pre>
          )}
        </main>

        <DocsToc items={toc} />
      </div>

      <DocsFooter />
    </div>
  );
}
