"use client";
import { useState, useEffect } from "react";

/* ─── Types ─── */
export type DV2Theme = "light" | "dark";

export interface TocItem {
  id: string;
  label: string;
  level: number;
}

type NavLink   = { label: string; href: string };
type NavGroup  = { group: string };
type NavNested = { label: string; nested: NavLink[] };
type NavChild  = NavLink | NavGroup | NavNested;

/* ─── CSS (injected once per page via <style>) ─── */
export const DV2_CSS = `
  #docs-v2 {
    --dv2-bg:#ffffff;--dv2-bg-soft:#fafafa;--dv2-bg-inv:#0a0a0b;
    --dv2-fg:#0a0a0a;--dv2-fg-soft:#1f2937;--dv2-fg-muted:#6b7280;
    --dv2-fg-subtle:#9ca3af;--dv2-fg-inv:#fafafa;
    --dv2-border:#e7e7e9;--dv2-border-soft:#f0f0f2;--dv2-border-strong:#d4d4d8;
    --dv2-accent:#6366f1;--dv2-accent-strong:#4f46e5;
    --dv2-accent-soft:#eef2ff;--dv2-accent-fg:#ffffff;
    --dv2-warn:#d97706;--dv2-ok:#16a34a;
    --dv2-r:10px;--dv2-r-sm:6px;--dv2-r-lg:16px;
    --dv2-mono:"Geist Mono","JetBrains Mono",ui-monospace,monospace;
    --dv2-sans:"Geist","Inter",system-ui,-apple-system,sans-serif;
    font-family:var(--dv2-sans);
    background:var(--dv2-bg);color:var(--dv2-fg);
    min-height:100vh;-webkit-font-smoothing:antialiased;
  }
  #docs-v2[data-theme="dark"]{
    --dv2-bg:#0a0a0b;--dv2-bg-soft:#111114;--dv2-bg-inv:#fafafa;
    --dv2-fg:#fafafa;--dv2-fg-soft:#e4e4e7;--dv2-fg-muted:#a1a1aa;
    --dv2-fg-subtle:#71717a;--dv2-fg-inv:#0a0a0a;
    --dv2-border:#26262b;--dv2-border-soft:#1c1c20;--dv2-border-strong:#3f3f46;
    --dv2-accent-soft:#1e1b4b;
  }
  #docs-v2 *{box-sizing:border-box;}
  #docs-v2 a{color:inherit;text-decoration:none;}
  #docs-v2 button{font-family:inherit;cursor:pointer;}

  /* Top nav */
  #docs-v2 .dv2-topnav{
    position:sticky;top:0;z-index:40;background:var(--dv2-bg);
    border-bottom:1px solid var(--dv2-border);
  }
  #docs-v2 .dv2-nav-inner{
    display:grid;grid-template-columns:264px 1fr auto;
    gap:32px;align-items:center;height:64px;
    max-width:1320px;margin:0 auto;padding:0 24px;
  }
  #docs-v2 .dv2-brand{
    display:flex;align-items:center;gap:10px;
    font-weight:700;font-size:15px;letter-spacing:-0.01em;
    color:var(--dv2-fg);text-decoration:none;
  }
  #docs-v2 .dv2-brand-logo{
    width:28px;height:28px;border-radius:50%;overflow:hidden;flex:none;
    display:flex;align-items:center;justify-content:center;
  }
  #docs-v2 .dv2-brand-logo img{width:100%;height:100%;object-fit:cover;}
  #docs-v2 .dv2-brand-muted{font-weight:400;color:var(--dv2-fg-subtle);margin-left:1px;}
  #docs-v2 .dv2-search{
    position:relative;max-width:480px;width:100%;margin:0 auto;
  }
  #docs-v2 .dv2-search input{
    width:100%;height:36px;background:var(--dv2-bg-soft);
    border:1px solid var(--dv2-border);border-radius:8px;
    padding:0 80px 0 36px;color:var(--dv2-fg);
    font-family:var(--dv2-sans);font-size:13.5px;outline:none;
    transition:border-color 120ms ease;
  }
  #docs-v2 .dv2-search input::placeholder{color:var(--dv2-fg-subtle);}
  #docs-v2 .dv2-search input:focus{border-color:var(--dv2-accent);}
  #docs-v2 .dv2-search .dv2-search-ico{
    position:absolute;left:12px;top:50%;transform:translateY(-50%);
    color:var(--dv2-fg-subtle);pointer-events:none;
  }
  #docs-v2 .dv2-search .dv2-search-kbd{
    position:absolute;right:8px;top:50%;transform:translateY(-50%);
    font-family:var(--dv2-mono);font-size:10px;padding:2px 6px;
    border:1px solid var(--dv2-border-strong);border-radius:4px;
    color:var(--dv2-fg-subtle);background:var(--dv2-bg);letter-spacing:0.04em;
  }
  #docs-v2 .dv2-nav-actions{display:flex;gap:4px;align-items:center;margin-right:-4px;}
  #docs-v2 .dv2-icon-btn{
    width:36px;height:36px;display:inline-flex;align-items:center;justify-content:center;
    border-radius:8px;color:var(--dv2-fg-muted);border:1px solid transparent;
    background:transparent;transition:background 120ms ease,color 120ms ease;
  }
  #docs-v2 .dv2-icon-btn:hover{background:var(--dv2-bg-soft);color:var(--dv2-fg);}
  #docs-v2 .dv2-btn-home{
    width:36px;height:36px;display:inline-flex;align-items:center;justify-content:center;
    border-radius:8px;color:var(--dv2-fg-muted);border:1px solid transparent;
    background:transparent;transition:background 120ms ease,color 120ms ease;
  }
  #docs-v2 .dv2-btn-home:hover{background:var(--dv2-bg-soft);color:var(--dv2-fg);}

  @media(max-width:767px){
    #docs-v2 .dv2-nav-inner{
      grid-template-columns:1fr auto;
      grid-template-rows:56px auto;
      height:auto;
      padding-bottom:10px;
      gap:0 16px;
    }
    #docs-v2 .dv2-search{
      grid-column:1 / -1;
      grid-row:2;
      max-width:100%;
      margin:0;
      padding-top:8px;
    }
    #docs-v2 .dv2-theme-btn{ display:none; }
  }

  /* 3-column shell */
  #docs-v2 .dv2-shell{
    display:grid;grid-template-columns:264px minmax(0,1fr) 232px;
    gap:48px;max-width:1320px;margin:0 auto;
    padding:24px 24px 80px;align-items:start;
  }

  /* Sidebar */
  #docs-v2 .dv2-sidebar{
    position:sticky;top:80px;max-height:calc(100vh - 96px);
    overflow-y:auto;padding-right:8px;font-size:14px;
  }
  #docs-v2 .dv2-sidebar::-webkit-scrollbar{width:6px;}
  #docs-v2 .dv2-sidebar::-webkit-scrollbar-thumb{background:var(--dv2-border-strong);border-radius:3px;}
  #docs-v2 .dv2-sb-section{margin-bottom:4px;}
  #docs-v2 .dv2-sb-head{
    width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;
    padding:9px 12px;background:transparent;color:var(--dv2-fg-soft);
    border:0;border-radius:8px;font-weight:540;text-align:left;font-size:13.5px;
    letter-spacing:-0.005em;cursor:pointer;transition:background 120ms ease;
  }
  #docs-v2 .dv2-sb-head:hover{background:var(--dv2-bg-soft);}
  #docs-v2 .dv2-sb-head[aria-expanded="true"]{color:var(--dv2-fg);}
  #docs-v2 .dv2-sb-head-l{display:flex;align-items:center;gap:10px;}
  #docs-v2 .dv2-sb-ico{width:16px;height:16px;color:var(--dv2-fg-subtle);flex:none;}
  #docs-v2 .dv2-sb-chev{width:14px;height:14px;transition:transform 200ms ease;color:var(--dv2-fg-subtle);flex:none;}
  #docs-v2 .dv2-sb-head[aria-expanded="true"] .dv2-sb-chev{transform:rotate(90deg);}
  #docs-v2 .dv2-sb-children{
    display:grid;margin:2px 0 8px 14px;
    padding-left:14px;border-left:1px solid var(--dv2-border-soft);
  }
  #docs-v2 .dv2-sb-link{
    display:block;padding:6px 10px;border-radius:6px;
    color:var(--dv2-fg-muted);font-size:13.5px;letter-spacing:-0.005em;
    transition:background 120ms ease,color 120ms ease;
  }
  #docs-v2 .dv2-sb-link:hover{background:var(--dv2-bg-soft);color:var(--dv2-fg);}
  #docs-v2 .dv2-sb-link.dv2-active{background:var(--dv2-accent-soft);color:var(--dv2-accent);font-weight:540;}
  /* Group label */
  #docs-v2 .dv2-sb-group{
    padding:10px 10px 3px;
    font-size:12px;font-weight:700;letter-spacing:-0.01em;
    color:var(--dv2-fg-soft);user-select:none;
  }
  /* Nested expandable (e.g. CrewAI) */
  #docs-v2 .dv2-sb-nested-head{
    width:100%;display:flex;align-items:center;justify-content:space-between;
    padding:6px 10px;background:transparent;color:var(--dv2-fg-muted);
    border:0;border-radius:6px;font-size:13.5px;letter-spacing:-0.005em;
    cursor:pointer;transition:background 120ms ease,color 120ms ease;text-align:left;
    font-family:inherit;
  }
  #docs-v2 .dv2-sb-nested-head:hover{background:var(--dv2-bg-soft);color:var(--dv2-fg);}
  #docs-v2 .dv2-sb-nested-head.dv2-active{color:var(--dv2-accent);font-weight:540;}
  #docs-v2 .dv2-sb-nested-head .dv2-sb-chev{transition:transform 200ms ease;}
  #docs-v2 .dv2-sb-nested-head[aria-expanded="true"] .dv2-sb-chev{transform:rotate(90deg);}
  #docs-v2 .dv2-sb-nested-body{
    margin:2px 0 4px 12px;
    padding-left:10px;border-left:1px solid var(--dv2-border-soft);
  }

  /* Main content */
  #docs-v2 .dv2-content{min-width:0;max-width:760px;}
  #docs-v2 .dv2-crumbs{
    font-family:var(--dv2-mono);font-size:12px;color:var(--dv2-fg-subtle);
    letter-spacing:0.02em;margin-bottom:18px;
  }
  #docs-v2 .dv2-crumbs a{color:var(--dv2-fg-muted);}
  #docs-v2 .dv2-crumbs a:hover{color:var(--dv2-fg);}
  #docs-v2 .dv2-crumbs .dv2-sep{margin:0 8px;color:var(--dv2-fg-subtle);}
  #docs-v2 .dv2-crumbs .dv2-cur{color:var(--dv2-fg);}
  #docs-v2 .dv2-content h1{
    font-size:clamp(30px,4vw,44px);letter-spacing:-0.03em;font-weight:600;
    line-height:1.05;margin:0 0 16px;
  }
  #docs-v2 .dv2-lead{
    font-size:18px;color:var(--dv2-fg-muted);line-height:1.55;
    margin:0 0 32px;max-width:64ch;
  }
  #docs-v2 .dv2-content h2{
    font-size:26px;letter-spacing:-0.02em;font-weight:600;
    margin:52px 0 14px;padding-top:16px;scroll-margin-top:88px;
    display:flex;align-items:baseline;gap:10px;
  }
  #docs-v2 .dv2-content h2::before{
    content:"";width:28px;height:1px;background:var(--dv2-accent);
    display:inline-block;margin-right:4px;flex:none;position:relative;top:-6px;
  }
  #docs-v2 .dv2-content h3{
    font-size:19px;letter-spacing:-0.012em;font-weight:600;
    margin:32px 0 10px;scroll-margin-top:88px;
  }
  #docs-v2 .dv2-content h4{
    font-size:16px;letter-spacing:-0.008em;font-weight:600;
    margin:22px 0 8px;
  }
  #docs-v2 .dv2-content p{
    font-size:15.5px;line-height:1.7;color:var(--dv2-fg-soft);margin:0 0 16px;
  }
  #docs-v2 .dv2-content p strong{color:var(--dv2-fg);font-weight:600;}
  #docs-v2 .dv2-content a{color:var(--dv2-accent);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px;}
  #docs-v2 .dv2-content a:hover{text-decoration-thickness:2px;}
  #docs-v2 .dv2-content ul,#docs-v2 .dv2-content ol{margin:0 0 18px;padding-left:0;list-style:none;}
  #docs-v2 .dv2-content li{
    font-size:15.5px;line-height:1.65;color:var(--dv2-fg-soft);
    padding:4px 0 4px 22px;position:relative;
  }
  #docs-v2 .dv2-content ul li::before{
    content:"";width:5px;height:5px;border-radius:50%;
    background:var(--dv2-accent);position:absolute;left:6px;top:14px;
  }
  #docs-v2 .dv2-content ol{counter-reset:ord;}
  #docs-v2 .dv2-content ol li{counter-increment:ord;}
  #docs-v2 .dv2-content ol li::before{
    content:counter(ord,decimal-leading-zero);position:absolute;left:0;top:4px;
    font-family:var(--dv2-mono);font-size:12px;color:var(--dv2-accent);letter-spacing:0.02em;
  }
  #docs-v2 .dv2-content code{
    font-family:var(--dv2-mono);font-size:0.88em;
    background:var(--dv2-bg-soft);border:1px solid var(--dv2-border-soft);
    border-radius:4px;padding:1px 6px;color:var(--dv2-fg);
  }
  #docs-v2 .dv2-content pre code{
    background:none;border:none;padding:0;font-size:inherit;color:inherit;
  }
  #docs-v2 .dv2-content blockquote{
    border-left:3px solid var(--dv2-accent);padding:10px 18px;
    background:var(--dv2-bg-soft);border-radius:0 var(--dv2-r) var(--dv2-r) 0;
    margin:16px 0;color:var(--dv2-fg-muted);font-style:italic;
  }
  #docs-v2 .dv2-content hr{border:none;border-top:1px solid var(--dv2-border);margin:32px 0;}
  #docs-v2 .dv2-content table{
    width:100%;border-collapse:collapse;margin:16px 0 24px;font-size:14px;
  }
  #docs-v2 .dv2-content th{
    text-align:left;padding:10px 14px;
    border-bottom:2px solid var(--dv2-border-strong);
    font-weight:600;color:var(--dv2-fg);font-family:var(--dv2-mono);font-size:12px;
    text-transform:uppercase;letter-spacing:0.06em;
  }
  #docs-v2 .dv2-content td{
    padding:10px 14px;border-bottom:1px solid var(--dv2-border-soft);
    color:var(--dv2-fg-soft);vertical-align:top;
  }
  #docs-v2 .dv2-content tr:last-child td{border-bottom:none;}

  /* Callouts */
  #docs-v2 .dv2-callout{
    display:grid;grid-template-columns:auto 1fr;gap:16px;
    padding:18px 22px;border-radius:var(--dv2-r);
    border:1px solid var(--dv2-border);background:var(--dv2-bg-soft);margin:24px 0 28px;
  }
  #docs-v2 .dv2-callout-ico{
    width:30px;height:30px;border-radius:8px;display:inline-flex;
    align-items:center;justify-content:center;
    background:var(--dv2-accent-soft);color:var(--dv2-accent);
    border:1px solid rgba(99,102,241,0.25);flex:none;
  }
  #docs-v2 .dv2-callout-body{font-size:14.5px;line-height:1.6;color:var(--dv2-fg-soft);}
  #docs-v2 .dv2-callout-body strong{color:var(--dv2-fg);}
  #docs-v2 .dv2-callout-body a{color:var(--dv2-accent);text-decoration:underline;text-underline-offset:3px;}
  #docs-v2 .dv2-callout-body p{margin:0;}
  #docs-v2 .dv2-callout.dv2-tip{border-color:rgba(99,102,241,0.3);background:rgba(99,102,241,0.04);}
  #docs-v2 .dv2-callout.dv2-warn{border-color:rgba(217,119,6,0.3);background:rgba(217,119,6,0.05);}
  #docs-v2 .dv2-callout.dv2-warn .dv2-callout-ico{background:rgba(217,119,6,0.12);color:var(--dv2-warn);border-color:rgba(217,119,6,0.3);}
  #docs-v2 .dv2-callout.dv2-note{border-color:var(--dv2-border);background:var(--dv2-bg-soft);}
  #docs-v2 .dv2-callout.dv2-note .dv2-callout-ico{background:var(--dv2-bg);color:var(--dv2-fg-muted);border-color:var(--dv2-border);}

  /* Code blocks (from MDX) — always terminal-dark regardless of theme */
  #docs-v2 .dv2-content pre{
    background:#1e1e2e;color:#cdd6f4;
    border-radius:var(--dv2-r-lg);padding:18px 20px;margin:8px 0 28px;
    overflow-x:auto;border:1px solid rgba(255,255,255,0.07);
    font-family:var(--dv2-mono);font-size:13px;line-height:1.7;
  }
  /* Custom CodeBlock */
  #docs-v2 .dv2-codeblock{
    background:#1e1e2e;color:#cdd6f4;
    border-radius:var(--dv2-r-lg);padding:0;margin:8px 0 28px;
    overflow:hidden;border:1px solid rgba(255,255,255,0.07);
  }
  #docs-v2 .dv2-code-head{
    display:flex;align-items:center;justify-content:space-between;
    padding:8px 14px;border-bottom:1px solid rgba(255,255,255,0.06);
    font-family:var(--dv2-mono);font-size:11px;letter-spacing:0.06em;text-transform:uppercase;
    color:rgba(205,214,244,0.35);
  }
  #docs-v2 .dv2-code-copy{
    cursor:pointer;transition:color 150ms ease;
    background:none;border:none;padding:2px;display:flex;align-items:center;
    color:rgba(205,214,244,0.35);
  }
  #docs-v2 .dv2-code-copy:hover{color:rgba(205,214,244,0.9);}
  #docs-v2 .dv2-code-copy.dv2-copied{color:#a6e3a1;}
  #docs-v2 .dv2-code-body{
    font-family:var(--dv2-mono);font-size:13px;line-height:1.7;color:#cdd6f4;
    padding:18px 20px;white-space:pre;overflow-x:auto;
  }
  #docs-v2 .dv2-code-body .tok-c{color:#6c7086;}
  #docs-v2 .dv2-code-body .tok-k{color:#ff9e64;}
  #docs-v2 .dv2-code-body .tok-s{color:#a6e3a1;}
  #docs-v2 .dv2-code-body .tok-d{color:#fab387;}

  /* Tabs (Nextra stub) */
  #docs-v2 .dv2-tabs-wrapper{margin:16px 0 24px;}
  #docs-v2 .dv2-tabs-list{
    display:flex;gap:0;border-bottom:1px solid var(--dv2-border);
    margin-bottom:20px;overflow-x:auto;
  }
  #docs-v2 .dv2-tab-btn{
    padding:9px 18px;font-size:13.5px;font-weight:500;
    background:transparent;border:none;border-bottom:2px solid transparent;
    color:var(--dv2-fg-muted);cursor:pointer;transition:color 120ms ease,border-color 120ms ease;
    margin-bottom:-1px;white-space:nowrap;
  }
  #docs-v2 .dv2-tab-btn.dv2-active{color:var(--dv2-accent);border-bottom-color:var(--dv2-accent);}
  #docs-v2 .dv2-tab-panel{display:none;}
  #docs-v2 .dv2-tab-panel.dv2-active{display:block;}

  /* Doc cards */
  #docs-v2 .dv2-cards{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:20px 0 32px;}
  #docs-v2 .dv2-card{
    display:block;padding:18px 20px;border:1px solid var(--dv2-border);border-radius:var(--dv2-r);
    background:var(--dv2-bg);transition:background 160ms ease,border-color 160ms ease,transform 160ms ease;
    text-decoration:none !important;
  }
  #docs-v2 .dv2-card:hover{background:var(--dv2-bg-soft);border-color:var(--dv2-border-strong);transform:translateY(-1px);}
  #docs-v2 .dv2-card-k{
    font-family:var(--dv2-mono);font-size:10px;text-transform:uppercase;
    letter-spacing:0.08em;color:var(--dv2-accent);margin-bottom:8px;display:block;
  }
  #docs-v2 .dv2-card-h{
    display:flex;align-items:center;justify-content:space-between;
    font-weight:600;font-size:15px;color:var(--dv2-fg);letter-spacing:-0.01em;
  }
  #docs-v2 .dv2-card-h .dv2-arr{color:var(--dv2-fg-subtle);transition:transform 160ms ease,color 160ms ease;}
  #docs-v2 .dv2-card:hover .dv2-arr{transform:translateX(2px);color:var(--dv2-accent);}
  #docs-v2 .dv2-card-p{margin-top:6px;color:var(--dv2-fg-muted);font-size:13.5px;line-height:1.5;}

  /* Pager */
  #docs-v2 .dv2-pager{
    display:grid;grid-template-columns:1fr 1fr;gap:12px;
    margin-top:64px;padding-top:32px;border-top:1px solid var(--dv2-border);
  }
  #docs-v2 .dv2-pager-link{
    border:1px solid var(--dv2-border);border-radius:var(--dv2-r);
    padding:14px 18px;display:block;
    transition:border-color 160ms ease,background 160ms ease;
  }
  #docs-v2 .dv2-pager-link:hover{border-color:var(--dv2-border-strong);background:var(--dv2-bg-soft);}
  #docs-v2 .dv2-pager-link.dv2-next{text-align:right;}
  #docs-v2 .dv2-pager-k{font-family:var(--dv2-mono);font-size:11px;color:var(--dv2-fg-subtle);letter-spacing:0.04em;}
  #docs-v2 .dv2-pager-v{font-weight:600;font-size:15px;color:var(--dv2-fg);letter-spacing:-0.01em;margin-top:4px;}

  /* ToC */
  #docs-v2 .dv2-toc{
    position:sticky;top:80px;max-height:calc(100vh - 96px);overflow-y:auto;
    font-size:13px;padding-left:16px;border-left:1px solid var(--dv2-border-soft);
  }
  #docs-v2 .dv2-toc-label{
    font-family:var(--dv2-mono);font-size:10px;text-transform:uppercase;
    letter-spacing:0.1em;color:var(--dv2-fg-subtle);margin-bottom:14px;
  }
  #docs-v2 .dv2-toc-list{list-style:none;padding:0;margin:0;}
  #docs-v2 .dv2-toc-list li{margin:0;padding:0;}
  #docs-v2 .dv2-toc-list a{
    display:block;padding:5px 0 5px 12px;color:var(--dv2-fg-muted);
    border-left:1.5px solid transparent;margin-left:-13.5px;line-height:1.4;
    letter-spacing:-0.005em;transition:color 120ms ease,border-color 120ms ease;
  }
  #docs-v2 .dv2-toc-list a:hover{color:var(--dv2-fg);}
  #docs-v2 .dv2-toc-list a.dv2-active{color:var(--dv2-accent);border-left-color:var(--dv2-accent);font-weight:600;}
  #docs-v2 .dv2-toc-list .dv2-lvl3 a{padding-left:24px;font-size:12.5px;}

  /* Footer */
  #docs-v2 .dv2-footer{
    padding:24px;border-top:1px solid var(--dv2-border);
    display:flex;justify-content:space-between;align-items:center;
    font-family:var(--dv2-mono);font-size:12px;color:var(--dv2-fg-subtle);
    max-width:1320px;margin:0 auto;
  }

  /* ── Pillar Diagram ── */
  #docs-v2 .dv2-pillar-diagram{margin:24px 0;border:1px solid var(--dv2-border);border-radius:12px;overflow:hidden;}
  #docs-v2 .dv2-pillar-fw-bar{
    padding:14px 20px;
    background:linear-gradient(90deg,#4f46e5 0%,#7c3aed 100%);
    display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;
  }
  #docs-v2 .dv2-pillar-fw-lbl{color:#fff;font-weight:700;font-size:14px;letter-spacing:-0.01em;}
  #docs-v2 .dv2-pillar-fw-sub{color:rgba(255,255,255,0.7);font-size:12px;}
  #docs-v2 .dv2-pillars-row{display:grid;grid-template-columns:repeat(3,1fr);}
  #docs-v2 .dv2-pillar-card{border-right:1px solid var(--dv2-border);background:var(--dv2-bg);}
  #docs-v2 .dv2-pillar-card:last-child{border-right:none;}
  #docs-v2 .dv2-pillar-card-head{
    padding:14px 16px 10px;border-bottom:1px solid var(--dv2-border);
    background:rgba(0,0,0,0.02);
    display:flex;align-items:center;justify-content:space-between;
    border-top:3px solid var(--pc);
  }
  [data-theme=dark] #docs-v2 .dv2-pillar-card-head{background:rgba(255,255,255,0.02);}
  #docs-v2 .dv2-pillar-card-n{font-family:var(--dv2-mono);font-size:11px;font-weight:700;letter-spacing:0.08em;color:var(--pc);}
  #docs-v2 .dv2-pillar-card-ico{font-size:20px;}
  #docs-v2 .dv2-pillar-card-body{padding:14px 16px 16px;}
  #docs-v2 .dv2-pillar-card-title{font-size:14px;font-weight:700;color:var(--dv2-fg);letter-spacing:-0.01em;}
  #docs-v2 .dv2-pillar-card-tag{
    display:inline-block;margin-top:4px;margin-bottom:10px;
    padding:2px 8px;border-radius:999px;background:rgba(0,0,0,0.05);
    color:var(--pc);font-size:11px;font-weight:600;
  }
  [data-theme=dark] #docs-v2 .dv2-pillar-card-tag{background:rgba(255,255,255,0.06);}
  #docs-v2 .dv2-pillar-card-desc{margin:0 0 10px;font-size:12.5px;color:var(--dv2-fg-muted);line-height:1.5;}
  #docs-v2 .dv2-pillar-card-feats{list-style:none;padding:0;margin:0;display:grid;gap:5px;}
  #docs-v2 .dv2-pillar-card-feats li{font-size:12px;color:var(--dv2-fg-muted);padding-left:12px;position:relative;}
  #docs-v2 .dv2-pillar-card-feats li::before{content:"";position:absolute;left:0;top:6px;width:5px;height:5px;border-radius:50%;background:var(--pc);}

  /* ── Integration Flow Diagram ── */
  #docs-v2 .dv2-iflow{margin:16px 0 24px;position:relative;padding-left:46px;}
  #docs-v2 .dv2-iflow::before{content:"";position:absolute;left:15px;top:16px;bottom:52px;width:2px;background:var(--dv2-border);}
  #docs-v2 .dv2-iflow-step{position:relative;margin-bottom:8px;}
  #docs-v2 .dv2-iflow-dot{
    position:absolute;left:-46px;top:10px;
    width:30px;height:30px;border-radius:50%;
    display:flex;align-items:center;justify-content:center;
    font-weight:700;font-size:12px;color:#fff;
    background:var(--step-c);box-shadow:0 0 0 3px var(--dv2-bg);
  }
  #docs-v2 .dv2-iflow-content{
    padding:10px 14px;border:1px solid var(--dv2-border);border-radius:8px;
    background:var(--dv2-bg);border-left:3px solid var(--step-c);
  }
  #docs-v2 .dv2-iflow-lbl{font-size:13px;font-weight:600;color:var(--step-c);}
  #docs-v2 .dv2-iflow-txt{font-size:12.5px;color:var(--dv2-fg-muted);margin-top:2px;}
  #docs-v2 .dv2-iflow-result{
    padding:12px 16px;
    border:1px solid rgba(99,102,241,0.35);border-radius:8px;
    background:rgba(99,102,241,0.05);
  }
  #docs-v2 .dv2-iflow-result-lbl{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#6366f1;margin-bottom:4px;}
  #docs-v2 .dv2-iflow-result-txt{font-size:12.5px;color:var(--dv2-fg-muted);}

  /* ── Trace Waterfall ── */
  #docs-v2 .dv2-trace{margin:20px 0 28px;border:1px solid var(--dv2-border);border-radius:12px;overflow:hidden;background:var(--dv2-bg);}
  #docs-v2 .dv2-trace-head{
    padding:11px 16px;border-bottom:1px solid var(--dv2-border);background:rgba(0,0,0,0.02);
    display:flex;justify-content:space-between;align-items:center;
  }
  [data-theme=dark] #docs-v2 .dv2-trace-head{background:rgba(255,255,255,0.02);}
  #docs-v2 .dv2-trace-title{font-family:var(--dv2-mono);font-size:12.5px;font-weight:600;color:var(--dv2-fg);}
  #docs-v2 .dv2-trace-dur{font-family:var(--dv2-mono);font-size:11.5px;color:var(--dv2-fg-subtle);}
  #docs-v2 .dv2-trace-rows{padding:8px 0;}
  #docs-v2 .dv2-trace-row{display:grid;grid-template-columns:235px 1fr;align-items:center;gap:14px;padding:3px 16px;}
  #docs-v2 .dv2-trace-row:hover{background:rgba(99,102,241,0.045);}
  #docs-v2 .dv2-trace-name{display:flex;align-items:center;gap:7px;font-family:var(--dv2-mono);font-size:12px;color:var(--dv2-fg-soft);min-width:0;}
  #docs-v2 .dv2-trace-spanname{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  #docs-v2 .dv2-trace-tick{width:7px;height:7px;border-radius:2px;flex-shrink:0;}
  #docs-v2 .dv2-trace-name b{color:var(--dv2-fg-subtle);font-weight:400;margin-left:auto;padding-left:8px;flex-shrink:0;}
  #docs-v2 .dv2-trace-track{position:relative;height:17px;background:rgba(0,0,0,0.035);border-radius:4px;}
  [data-theme=dark] #docs-v2 .dv2-trace-track{background:rgba(255,255,255,0.045);}
  #docs-v2 .dv2-trace-bar{position:absolute;top:0;height:17px;border-radius:4px;min-width:3px;opacity:0.9;transition:opacity .15s;}
  #docs-v2 .dv2-trace-row:hover .dv2-trace-bar{opacity:1;}
  #docs-v2 .dv2-trace-legend{
    display:flex;gap:18px;padding:10px 16px;border-top:1px solid var(--dv2-border);
    font-size:11.5px;color:var(--dv2-fg-muted);
  }
  #docs-v2 .dv2-trace-legend span{display:flex;align-items:center;gap:6px;}
  #docs-v2 .dv2-trace-legend i{width:9px;height:9px;border-radius:2px;display:inline-block;}

  /* ── Trace span tree ── */
  #docs-v2 .dv2-ttree{margin:18px 0 24px;border:1px solid var(--dv2-border);border-radius:12px;overflow:hidden;background:var(--dv2-bg);}
  #docs-v2 .dv2-ttree-head{
    padding:11px 16px;border-bottom:1px solid var(--dv2-border);background:rgba(0,0,0,0.02);
    display:flex;justify-content:space-between;align-items:center;
  }
  [data-theme=dark] #docs-v2 .dv2-ttree-head{background:rgba(255,255,255,0.02);}
  #docs-v2 .dv2-ttree-id{font-family:var(--dv2-mono);font-size:12.5px;font-weight:600;color:var(--dv2-fg);}
  #docs-v2 .dv2-ttree-meta{font-family:var(--dv2-mono);font-size:11.5px;color:var(--dv2-fg-subtle);display:flex;align-items:center;gap:7px;}
  #docs-v2 .dv2-ttree-ok{width:7px;height:7px;border-radius:50%;background:#10b981;display:inline-block;}
  #docs-v2 .dv2-ttree-body{padding:8px 0;}
  #docs-v2 .dv2-ttree-row{
    display:flex;align-items:center;gap:9px;padding:4px 16px;
    font-family:var(--dv2-mono);font-size:12px;position:relative;
  }
  #docs-v2 .dv2-ttree-row:hover{background:rgba(99,102,241,0.045);}
  #docs-v2 .dv2-ttree-guide{
    width:11px;height:1px;background:var(--dv2-border);flex-shrink:0;margin-left:-4px;
  }
  #docs-v2 .dv2-ttree-bullet{width:7px;height:7px;border-radius:2px;flex-shrink:0;}
  #docs-v2 .dv2-ttree-name{color:var(--dv2-fg-soft);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  #docs-v2 .dv2-ttree-dur{margin-left:auto;padding-left:10px;color:var(--dv2-fg-subtle);flex-shrink:0;}

  /* ── Span/Event tree badges ── */
  #docs-v2 .dv2-stree-badge{
    font-size:9.5px;font-weight:700;letter-spacing:0.04em;padding:2px 6px;border-radius:4px;
    flex-shrink:0;font-family:var(--dv2-mono);line-height:1.4;
  }
  #docs-v2 .dv2-stree-span{background:rgba(99,102,241,0.12);color:#6366f1;}
  #docs-v2 .dv2-stree-event{background:rgba(245,158,11,0.14);color:#d97706;}
  [data-theme=dark] #docs-v2 .dv2-stree-event{color:#f59e0b;}

  /* ── Event timeline ── */
  #docs-v2 .dv2-tl{margin:18px 0 24px;border:1px solid var(--dv2-border);border-radius:12px;padding:14px 18px;background:var(--dv2-bg);}
  #docs-v2 .dv2-tl-row{
    display:grid;grid-template-columns:64px 16px 1fr;align-items:center;gap:10px;
    position:relative;padding:3px 0;font-family:var(--dv2-mono);font-size:12px;
  }
  #docs-v2 .dv2-tl-time{text-align:right;color:var(--dv2-fg-subtle);font-size:11.5px;}
  #docs-v2 .dv2-tl-node{
    position:relative;width:9px;height:9px;border-radius:50%;
    background:var(--dv2-accent);justify-self:center;z-index:1;
  }
  /* connecting line through the node column */
  #docs-v2 .dv2-tl-row::before{
    content:"";position:absolute;left:calc(64px + 10px + 4px);top:0;bottom:0;width:1px;background:var(--dv2-border);
  }
  #docs-v2 .dv2-tl-row:first-child::before{top:50%;}
  #docs-v2 .dv2-tl-row:last-child::before{bottom:50%;}
  #docs-v2 .dv2-tl-label{color:var(--dv2-fg-soft);}
  #docs-v2 .dv2-tl-sub .dv2-tl-node{width:6px;height:6px;background:var(--dv2-fg-subtle);}
  #docs-v2 .dv2-tl-sub .dv2-tl-label{color:var(--dv2-fg-muted);padding-left:14px;}

  /* ── Cost breakdown ── */
  #docs-v2 .dv2-cbreak{margin:20px 0 28px;border:1px solid var(--dv2-border);border-radius:12px;overflow:hidden;background:var(--dv2-bg);}
  #docs-v2 .dv2-cbreak-head{
    padding:11px 18px;border-bottom:1px solid var(--dv2-border);background:rgba(0,0,0,0.02);
    font-size:11px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:var(--dv2-fg-subtle);
  }
  [data-theme=dark] #docs-v2 .dv2-cbreak-head{background:rgba(255,255,255,0.02);}
  #docs-v2 .dv2-cbreak-body{padding:6px 18px;}
  #docs-v2 .dv2-cbreak-cat{padding:11px 0;border-bottom:1px solid var(--dv2-border);}
  #docs-v2 .dv2-cbreak-cat:last-child{border-bottom:none;}
  #docs-v2 .dv2-cbreak-cat-row{display:grid;grid-template-columns:9px 150px 1fr 42px;align-items:center;gap:11px;}
  #docs-v2 .dv2-cbreak-dot{width:9px;height:9px;border-radius:2px;}
  #docs-v2 .dv2-cbreak-cat-name{font-size:13px;font-weight:600;color:var(--dv2-fg);}
  #docs-v2 .dv2-cbreak-bar{height:8px;border-radius:999px;background:rgba(0,0,0,0.05);overflow:hidden;}
  [data-theme=dark] #docs-v2 .dv2-cbreak-bar{background:rgba(255,255,255,0.06);}
  #docs-v2 .dv2-cbreak-bar div{height:100%;border-radius:999px;}
  #docs-v2 .dv2-cbreak-cat-pct{font-family:var(--dv2-mono);font-size:12px;color:var(--dv2-fg-soft);text-align:right;}
  #docs-v2 .dv2-cbreak-items{margin:8px 0 0 20px;display:grid;gap:3px;}
  #docs-v2 .dv2-cbreak-item{display:flex;justify-content:space-between;gap:12px;font-family:var(--dv2-mono);font-size:12px;color:var(--dv2-fg-muted);}
  #docs-v2 .dv2-cbreak-item-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  #docs-v2 .dv2-cbreak-item-amt{color:var(--dv2-fg-soft);flex-shrink:0;}
  #docs-v2 .dv2-cbreak-total{
    display:flex;justify-content:space-between;align-items:center;
    padding:13px 18px;border-top:1px solid var(--dv2-border);background:rgba(0,0,0,0.02);
  }
  [data-theme=dark] #docs-v2 .dv2-cbreak-total{background:rgba(255,255,255,0.02);}
  #docs-v2 .dv2-cbreak-total-lbl{font-size:13px;font-weight:700;color:var(--dv2-fg);}
  #docs-v2 .dv2-cbreak-total-amt{font-family:var(--dv2-mono);font-size:16px;font-weight:700;color:var(--dv2-fg);}
  #docs-v2 .dv2-cbreak-total-amt small{font-size:11px;font-weight:400;color:var(--dv2-fg-subtle);}

  /* ── Cost dashboard ── */
  #docs-v2 .dv2-cdash{margin:20px 0 28px;border:1px solid var(--dv2-border);border-radius:12px;overflow:hidden;background:var(--dv2-bg);}
  #docs-v2 .dv2-cdash-head{
    padding:12px 18px;border-bottom:1px solid var(--dv2-border);background:rgba(0,0,0,0.02);
    display:flex;align-items:center;justify-content:space-between;
  }
  [data-theme=dark] #docs-v2 .dv2-cdash-head{background:rgba(255,255,255,0.02);}
  #docs-v2 .dv2-cdash-title{font-size:13px;font-weight:700;color:var(--dv2-fg);letter-spacing:-0.01em;}
  #docs-v2 .dv2-cdash-live{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:#10b981;font-family:var(--dv2-mono);}
  #docs-v2 .dv2-cdash-live i{width:7px;height:7px;border-radius:50%;background:#10b981;box-shadow:0 0 0 3px rgba(16,185,129,0.15);}
  #docs-v2 .dv2-cdash-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--dv2-border);}
  #docs-v2 .dv2-cdash-stat{padding:14px 18px;background:var(--dv2-bg);}
  #docs-v2 .dv2-cdash-stat-label{font-size:11.5px;color:var(--dv2-fg-muted);margin-bottom:6px;}
  #docs-v2 .dv2-cdash-stat-val{font-size:21px;font-weight:700;color:var(--dv2-fg);letter-spacing:-0.02em;font-family:var(--dv2-mono);}
  #docs-v2 .dv2-cdash-delta{display:inline-block;margin-top:6px;font-size:11.5px;font-weight:600;font-family:var(--dv2-mono);}
  #docs-v2 .dv2-cdash-up{color:#ef4444;}
  #docs-v2 .dv2-cdash-down{color:#10b981;}
  #docs-v2 .dv2-cdash-budget{padding:16px 18px;border-top:1px solid var(--dv2-border);}
  #docs-v2 .dv2-cdash-budget-top{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:var(--dv2-fg-soft);margin-bottom:9px;}
  #docs-v2 .dv2-cdash-budget-num{font-family:var(--dv2-mono);font-size:12px;color:var(--dv2-fg-muted);}
  #docs-v2 .dv2-cdash-budget-num b{color:var(--dv2-fg);font-weight:600;}
  #docs-v2 .dv2-cdash-budget-bar{height:8px;border-radius:999px;background:rgba(0,0,0,0.06);overflow:hidden;}
  [data-theme=dark] #docs-v2 .dv2-cdash-budget-bar{background:rgba(255,255,255,0.07);}
  #docs-v2 .dv2-cdash-budget-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#6366f1,#8b5cf6);}
  #docs-v2 .dv2-cdash-consumers{padding:16px 18px;border-top:1px solid var(--dv2-border);}
  #docs-v2 .dv2-cdash-sec-title{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--dv2-fg-subtle);margin-bottom:12px;}
  #docs-v2 .dv2-cdash-consumer{display:grid;grid-template-columns:18px 150px 1fr 64px 38px;align-items:center;gap:10px;padding:5px 0;font-size:12.5px;}
  #docs-v2 .dv2-cdash-rank{font-family:var(--dv2-mono);font-size:11px;color:var(--dv2-fg-subtle);text-align:center;}
  #docs-v2 .dv2-cdash-cname{color:var(--dv2-fg-soft);font-family:var(--dv2-mono);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  #docs-v2 .dv2-cdash-cbar{height:7px;border-radius:999px;background:rgba(0,0,0,0.05);overflow:hidden;}
  [data-theme=dark] #docs-v2 .dv2-cdash-cbar{background:rgba(255,255,255,0.06);}
  #docs-v2 .dv2-cdash-cbar div{height:100%;border-radius:999px;background:var(--dv2-accent);opacity:0.85;}
  #docs-v2 .dv2-cdash-camt{font-family:var(--dv2-mono);font-size:12px;color:var(--dv2-fg);text-align:right;}
  #docs-v2 .dv2-cdash-cpct{font-family:var(--dv2-mono);font-size:11.5px;color:var(--dv2-fg-subtle);text-align:right;}

  /* ── Mermaid diagrams ── */
  /* Inline view scales the whole diagram to fit the column (complete, if small text);
     the Fullscreen button opens it large in a dialog. */
  #docs-v2 .dv2-mermaid{
    position:relative;
    margin:20px 0 28px;border:1px solid var(--dv2-border);border-radius:12px;
    padding:24px;background:var(--dv2-bg);min-height:80px;text-align:center;overflow:hidden;
  }
  #docs-v2 .dv2-mermaid-svg{width:100%;}
  #docs-v2 .dv2-mermaid-svg svg{width:100%;height:auto;max-width:100%;display:block;margin:0 auto;}
  #docs-v2 .dv2-mermaid-loading{font-family:var(--dv2-mono);font-size:12.5px;color:var(--dv2-fg-subtle);}
  #docs-v2 .dv2-mermaid-expand{
    position:absolute;top:10px;right:10px;z-index:2;
    display:inline-flex;align-items:center;gap:5px;
    padding:5px 10px;border:1px solid var(--dv2-border);border-radius:7px;
    background:var(--dv2-bg);color:var(--dv2-fg-soft);
    font-size:11.5px;font-weight:600;cursor:pointer;
  }
  #docs-v2 .dv2-mermaid-expand:hover{background:var(--dv2-bg-soft);color:var(--dv2-fg);border-color:var(--dv2-accent);}

  /* Fullscreen dialog */
  #docs-v2 .dv2-mermaid-modal{
    position:fixed;inset:0;z-index:9999;
    background:rgba(10,12,20,0.72);backdrop-filter:blur(3px);
    display:flex;flex-direction:column;
  }
  #docs-v2 .dv2-mermaid-modal-bar{
    display:flex;align-items:center;justify-content:space-between;
    padding:14px 20px;flex-shrink:0;
  }
  #docs-v2 .dv2-mermaid-modal-title{font-size:13px;font-weight:600;font-family:var(--dv2-mono);color:rgba(255,255,255,0.85);}
  #docs-v2 .dv2-mermaid-modal-close{
    display:inline-flex;align-items:center;gap:6px;
    padding:7px 14px;border:1px solid rgba(255,255,255,0.28);border-radius:8px;
    background:rgba(255,255,255,0.12);color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;
  }
  #docs-v2 .dv2-mermaid-modal-close:hover{background:rgba(255,255,255,0.22);}
  #docs-v2 .dv2-mermaid-modal-body{
    flex:1;margin:0 20px 20px;border-radius:14px;background:#fff;
    overflow:auto;display:flex;align-items:center;justify-content:center;padding:32px;
  }
  [data-theme=dark] #docs-v2 .dv2-mermaid-modal-body{background:#1e1e2e;}
  #docs-v2 .dv2-mermaid-modal-body svg{
    width:auto;height:auto;max-width:calc(100vw - 104px);max-height:calc(100vh - 132px);
  }

  /* ── Data model hierarchy ── */
  #docs-v2 .dv2-hier{margin:18px 0 26px;display:flex;flex-direction:column;gap:6px;}
  #docs-v2 .dv2-hier-row{display:flex;align-items:center;}
  #docs-v2 .dv2-hier-arrow{color:var(--dv2-fg-subtle);font-size:14px;margin-right:6px;flex-shrink:0;}
  #docs-v2 .dv2-hier-card{
    display:flex;align-items:center;gap:10px;flex:1;min-width:0;
    padding:9px 14px;border:1px solid var(--dv2-border);border-radius:9px;
    background:var(--dv2-bg);border-left:3px solid var(--dv2-accent);
  }
  #docs-v2 .dv2-hier-ico{font-size:15px;flex-shrink:0;}
  #docs-v2 .dv2-hier-name{font-weight:600;font-size:13px;color:var(--dv2-fg);flex-shrink:0;}
  #docs-v2 .dv2-hier-desc{font-size:12px;color:var(--dv2-fg-muted);margin-left:auto;padding-left:12px;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}

  /* Responsive */
  @media(max-width:1180px){
    #docs-v2 .dv2-shell{grid-template-columns:240px minmax(0,1fr);}
    #docs-v2 .dv2-toc{display:none;}
  }
  @media(max-width:880px){
    #docs-v2 .dv2-shell{grid-template-columns:1fr;padding:16px;}
    #docs-v2 .dv2-sidebar{position:static;max-height:none;margin-bottom:24px;border-bottom:1px solid var(--dv2-border);padding-bottom:16px;}
    #docs-v2 .dv2-nav-inner{grid-template-columns:auto 1fr auto;gap:16px;}
    #docs-v2 .dv2-search{max-width:100%;}
  }
  @media(max-width:640px){
    #docs-v2 .dv2-cards{grid-template-columns:1fr;}
    #docs-v2 .dv2-pager{grid-template-columns:1fr;}
    #docs-v2 .dv2-pillars-row{grid-template-columns:1fr;}
    #docs-v2 .dv2-pillar-card{border-right:none;border-bottom:1px solid var(--dv2-border);}
    #docs-v2 .dv2-pillar-card:last-child{border-bottom:none;}
    #docs-v2 .dv2-trace-row{grid-template-columns:140px 1fr;gap:8px;}
    #docs-v2 .dv2-trace-name b{display:none;}
    #docs-v2 .dv2-hier-desc{display:none;}
    #docs-v2 .dv2-cdash-stats{grid-template-columns:1fr;}
    #docs-v2 .dv2-cdash-consumer{grid-template-columns:16px 1fr 56px 34px;}
    #docs-v2 .dv2-cdash-cbar{display:none;}
  }
`;

/* ─── Navigation tree ─── */
export const DV2_NAV_TREE = [
  {
    key: "docs",
    label: "Docs",
    icon: "book",
    defaultOpen: true,
    children: [
      { label: "Overview", href: "/docs" },
    ],
  },
  {
    key: "getting-started",
    label: "Getting Started",
    icon: "rocket",
    defaultOpen: true,
    children: [
      { label: "Quick Start",    href: "/docs/getting-started/quick-start" },
      { label: "Installation",   href: "/docs/getting-started/installation" },
      { label: "Authentication", href: "/docs/getting-started/authentication" },
    ],
  },
  {
    key: "core-concepts",
    label: "Core Concepts",
    icon: "cube",
    defaultOpen: false,
    children: [
      { label: "Overview",      href: "/docs/core-concepts" },
      { label: "AI Agents",     href: "/docs/core-concepts/ai-agents" },
      { label: "Three Pillars", href: "/docs/core-concepts/three-pillars" },
      { label: "Credits",       href: "/docs/core-concepts/credits" },
      { label: "Observability", href: "/docs/core-concepts/observability" },
      { label: "Tracing",       href: "/docs/core-concepts/tracing" },
    ],
  },
  {
    key: "observability",
    label: "Observability",
    icon: "monitor",
    defaultOpen: false,
    children: [
      { label: "Overview",     href: "/docs/observability" },
      { label: "Traces",       href: "/docs/observability/traces" },
      { label: "Trace Graphs", href: "/docs/observability/trace-graphs" },
      { label: "Sessions",     href: "/docs/observability/sessions" },
      { label: "Users",        href: "/docs/observability/users" },
      { label: "Ingestion",    href: "/docs/observability/ingestion" },
      { label: "Media",        href: "/docs/observability/media" },
    ],
  },
  {
    key: "governance",
    label: "AI Governance",
    icon: "shield",
    defaultOpen: false,
    children: [
      { label: "Overview",             href: "/docs/aigovernance" },
      { label: "Command Center",       href: "/docs/aigovernance/command-center" },
      { label: "Risk Dashboard",       href: "/docs/aigovernance/risk-dashboard" },
      { label: "AI Inventory",         href: "/docs/aigovernance/ai-inventory" },
      { label: "Security Guardrails",  href: "/docs/aigovernance/guardrails" },
      { label: "Violations",           href: "/docs/aigovernance/violations" },
      { label: "PII Detection",        href: "/docs/aigovernance/pii-detection" },
      { label: "Data Privacy",         href: "/docs/aigovernance/data-privacy" },
      { label: "Access Control (RBAC)", href: "/docs/aigovernance/rbac" },
      {
        label: "Compliance & Auditing",
        nested: [
          { label: "Overview",             href: "/docs/aigovernance/compliance" },
          { label: "Evidence Collection",  href: "/docs/aigovernance/compliance/evidence-collection" },
          { label: "Requests & Review",    href: "/docs/aigovernance/compliance/requests" },
          { label: "Framework Coverage",   href: "/docs/aigovernance/compliance/framework-coverage" },
          { label: "Drift Alerts",         href: "/docs/aigovernance/compliance/drift-alerts" },
          { label: "Audit & Export",       href: "/docs/aigovernance/compliance/audit-export" },
        ],
      },
      {
        label: "AI Cost",
        nested: [
          { label: "Overview",          href: "/docs/aigovernance/aicost" },
          { label: "Cost Tracking",     href: "/docs/aigovernance/aicost/cost-tracking" },
          { label: "Token Monitoring",  href: "/docs/aigovernance/aicost/token-monitoring" },
          { label: "Budget Management", href: "/docs/aigovernance/aicost/budgets" },
          { label: "ROI Analytics",     href: "/docs/aigovernance/aicost/roi-analytics" },
          { label: "Cost Optimization", href: "/docs/aigovernance/aicost/optimization" },
        ],
      },
      {
        label: "AI Resilient",
        nested: [
          { label: "Overview",                  href: "/docs/aigovernance/airesilient" },
          { label: "Distributed Tracing",       href: "/docs/aigovernance/airesilient/tracing" },
          { label: "Metrics & Monitoring",      href: "/docs/aigovernance/airesilient/metrics" },
          { label: "Alerting & Notifications",  href: "/docs/aigovernance/airesilient/alerting" },
          { label: "Incident Response",         href: "/docs/aigovernance/airesilient/incident-response" },
          { label: "Performance Optimization",  href: "/docs/aigovernance/airesilient/performance" },
        ],
      },
    ] as NavChild[],
  },
  {
    key: "shadow-ai",
    label: "Shadow AI",
    icon: "eye",
    defaultOpen: false,
    children: [
      { label: "Overview",              href: "/docs/shadow-ai" },
      { label: "Quick Start",           href: "/docs/shadow-ai/quickstart" },
      { label: "Deployment",            href: "/docs/shadow-ai/deployment" },
      { label: "Directory Integration", href: "/docs/shadow-ai/directory-integration" },
      { label: "Dashboard",             href: "/docs/shadow-ai/dashboard" },
      { label: "Registry & Policy",     href: "/docs/shadow-ai/registry-and-policy" },
      { label: "Privacy",               href: "/docs/shadow-ai/privacy" },
      { label: "Troubleshooting",       href: "/docs/shadow-ai/troubleshooting" },
    ],
  },
  {
    key: "finops",
    label: "FinOps",
    icon: "dollar",
    defaultOpen: false,
    children: [
      { label: "Overview",                  href: "/docs/finops" },
      { label: "AI Usage",                  href: "/docs/finops/ai-usage" },
      { label: "Cost & Latency Dashboards", href: "/docs/finops/cost-and-latency-dashboards" },
      { label: "Models & Pricing",          href: "/docs/finops/models-pricing" },
      { label: "AI Optimizer",              href: "/docs/finops/ai-optimizer" },
      { label: "Performance Metrics",       href: "/docs/finops/performance-metrics" },
    ],
  },
  {
    key: "integrations",
    label: "Integrations",
    icon: "plug",
    defaultOpen: false,
    children: [
      { label: "Overview", href: "/docs/integrations" },
      { group: "SDKs" },
      { label: "Python SDK",  href: "/docs/integrations/python-sdk" },
      { label: "JS/TS SDK",   href: "/docs/integrations/js-sdk" },
      { label: "Java SDK",    href: "/docs/integrations/java-sdk" },
      { group: "AI Frameworks" },
      { label: "LangChain & LangGraph", href: "/docs/integrations/langchain" },
      {
        label: "CrewAI",
        nested: [
          { label: "Overview",                     href: "/docs/integrations/crewai" },
          { label: "Native OTel (CrewAI Enterprise)", href: "/docs/integrations/crewai/otel" },
          { label: "SDK + EventListener",           href: "/docs/integrations/crewai/sdk" },
          { label: "Troubleshooting",               href: "/docs/integrations/crewai/troubleshooting" },
        ],
      },
      { group: "AI Coding Agents" },
      { label: "Trace Connectors",       href: "/docs/integrations/trace-connectors" },
      { label: "Coding Agent Telemetry", href: "/docs/integrations/coding-agent-telemetry" },
      { group: "Enterprise Tools" },
      { label: "PostHog",            href: "/docs/integrations/posthog" },
      { label: "PagerDuty",          href: "/docs/integrations/pagerduty" },
      { label: "ServiceNow",         href: "/docs/integrations/servicenow" },
      { label: "JIRA Integration",   href: "/docs/integrations/jira" },
      { label: "Slack Integration",  href: "/docs/integrations/slack" },
      { label: "Linear Integration", href: "/docs/integrations/linear" },
    ] as NavChild[],
  },
  {
    key: "dashboards",
    label: "Dashboards & Automation",
    icon: "grid",
    defaultOpen: false,
    children: [
      { label: "Overview",          href: "/docs/dashboards-automation" },
      { label: "Custom Dashboards", href: "/docs/dashboards-automation/custom-dashboards" },
      { label: "Widgets",           href: "/docs/dashboards-automation/widgets" },
      { label: "Automations",       href: "/docs/dashboards-automation/automations" },
    ],
  },
  {
    key: "llmops",
    label: "LLMOps Framework",
    icon: "graph",
    defaultOpen: false,
    children: [
      { label: "Overview",                 href: "/docs/llmops" },
      { label: "Prompts",                  href: "/docs/llmops/prompts" },
      { label: "Prompt Operations",        href: "/docs/llmops/prompt-ops" },
      { label: "Playground",               href: "/docs/llmops/playground" },
      { label: "Datasets",                 href: "/docs/llmops/datasets" },
      { label: "Annotation",               href: "/docs/llmops/annotation" },
      { label: "Evaluations",              href: "/docs/llmops/evaluations" },
      { label: "Experiments",              href: "/docs/llmops/experiments" },
      { label: "Scores",                   href: "/docs/llmops/scores" },
      { label: "Schemas & Tools",          href: "/docs/llmops/schemas-and-tools" },
      { label: "Provider Keys",            href: "/docs/llmops/provider-keys" },
      { label: "Model Lifecycle",          href: "/docs/llmops/model-lifecycle" },
      { label: "Model Governance",         href: "/docs/llmops/model-governance" },
      { label: "Model Versioning",         href: "/docs/llmops/model-versioning" },
      { label: "Performance Optimization", href: "/docs/llmops/performance-optimization" },
    ],
  },
  {
    key: "api",
    label: "API Reference",
    icon: "code",
    defaultOpen: false,
    children: [
      { label: "Overview",       href: "/docs/api-reference" },
      { label: "Authentication", href: "/docs/api-reference/authentication" },
    ],
  },
  {
    key: "guides",
    label: "Guides & Tutorials",
    icon: "compass",
    defaultOpen: false,
    children: [
      { label: "Overview",                  href: "/docs/guides" },
      { label: "Your First Agent",          href: "/docs/guides/first-agent" },
      { label: "Multi-Agent Systems",       href: "/docs/guides/multi-agent" },
      { label: "RAG System Monitoring",     href: "/docs/guides/rag-system" },
      { label: "Production Best Practices", href: "/docs/guides/production" },
      { label: "Cost Optimization",         href: "/docs/guides/cost-optimization" },
      { label: "Debugging",                 href: "/docs/guides/debugging" },
    ],
  },
  {
    key: "administration",
    label: "Administration",
    icon: "settings",
    defaultOpen: false,
    children: [
      { label: "Overview",                 href: "/docs/administration" },
      { label: "Members & Roles",          href: "/docs/administration/members-and-roles" },
      { label: "Organizations & Projects", href: "/docs/administration/organizations-projects" },
      { label: "API Keys",                 href: "/docs/administration/api-keys" },
      { label: "SSO",                      href: "/docs/administration/sso" },
      { label: "Billing & Plans",          href: "/docs/administration/billing-and-plans" },
      { label: "Audit Logs",               href: "/docs/administration/audit-logs" },
      { label: "Branding",                 href: "/docs/administration/branding" },
      { label: "Data Exports",             href: "/docs/administration/data-exports" },
    ],
  },
  {
    key: "batch",
    label: "Batch Inference",
    icon: "layers",
    defaultOpen: false,
    children: [
      { label: "AWS Bedrock Setup", href: "/docs/batch-inference/bedrock-setup" },
      { label: "Vertex AI Setup",   href: "/docs/batch-inference/vertex-ai-setup" },
      { label: "Provider Limits",   href: "/docs/batch-inference/provider-limits" },
    ],
  },
];

/* ─── Icons ─── */
function I({ children, ...p }: React.SVGProps<SVGSVGElement> & { children: React.ReactNode }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>{children}</svg>
  );
}

const ICONS: Record<string, () => JSX.Element> = {
  book:     () => <I><path d="M2 3a1 1 0 0 1 1-1h4a2 2 0 0 1 2 2v9a2 2 0 0 0-2-2H2zM14 3a1 1 0 0 0-1-1H9a2 2 0 0 0-2 2v9a2 2 0 0 1 2-2h5z"/></I>,
  rocket:   () => <I><path d="M9 7l-3 3M5 11l-3 1 1-3M11 5a4 4 0 0 0 0 6M13 3l-9 9 1 1 9-9zM10 1l3 3"/></I>,
  cube:     () => <I><path d="M8 1l6 3.5v7L8 15 2 11.5v-7zM8 1v14M2 4.5L8 8l6-3.5"/></I>,
  graph:    () => <I><path d="M2 14h12M3 11l3-4 3 2 4-6"/></I>,
  plug:     () => <I><path d="M6 1v3M10 1v3M4 4h8v3a4 4 0 0 1-8 0V4zM8 11v4"/></I>,
  shield:   () => <I><path d="M8 14s5-2.5 5-7V3l-5-2-5 2v4c0 4.5 5 7 5 7z"/></I>,
  eye:      () => <I><path d="M1.5 8s2.5-5.5 6.5-5.5S14.5 8 14.5 8s-2.5 5.5-6.5 5.5S1.5 8 1.5 8z"/><circle cx="8" cy="8" r="2"/></I>,
  code:     () => <I><path d="M5 4l-4 4 4 4M11 4l4 4-4 4M9.5 2.5l-3 11"/></I>,
  compass:  () => <I><circle cx="8" cy="8" r="6.5"/><path d="M10.5 5.5l-1 4-4 1 1-4z"/></I>,
  layers:   () => <I><path d="M8 1L1.5 4.5 8 8l6.5-3.5L8 1zM1.5 8L8 11.5 14.5 8M1.5 11.5L8 15l6.5-3.5"/></I>,
  monitor:  () => <I><rect x="1" y="2" width="14" height="10" rx="1.5"/><path d="M5 14h6M8 12v2"/></I>,
  dollar:   () => <I><path d="M8 1v14M11 4H6.5a2.5 2.5 0 0 0 0 5h3a2.5 2.5 0 0 1 0 5H5"/></I>,
  grid:     () => <I><rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/><rect x="1" y="9" width="6" height="6" rx="1"/></I>,
  settings: () => <I><circle cx="8" cy="8" r="2.5"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.1 3.1l1.4 1.4M11.5 11.5l1.4 1.4M3.1 12.9l1.4-1.4M11.5 4.5l1.4-1.4"/></I>,
};

function ChevIcon() {
  return (
    <svg className="dv2-sb-chev" width="14" height="14" viewBox="0 0 16 16" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4l4 4-4 4"/>
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg className="dv2-arr" width="14" height="14" viewBox="0 0 14 14" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7h7m0 0L7 4m3 3L7 10"/>
    </svg>
  );
}

/* ─── DocsSidebar ─── */
function childHasActive(c: NavChild, activePath?: string): boolean {
  if ("group" in c) return false;
  if ("nested" in c) return c.nested.some(n => n.href === activePath);
  return c.href === activePath;
}

export function DocsSidebar({ activePath }: { activePath?: string }) {
  const initial = DV2_NAV_TREE.reduce<Record<string, boolean>>((acc, s) => {
    const hasActive = (s.children as NavChild[]).some(c => childHasActive(c, activePath));
    acc[s.key] = s.defaultOpen || hasActive;
    return acc;
  }, {});
  const [open, setOpen] = useState(initial);

  // nested expand state keyed by "sectionKey|label"
  const initNested = DV2_NAV_TREE.reduce<Record<string, boolean>>((acc, s) => {
    (s.children as NavChild[]).forEach(c => {
      if ("nested" in c) {
        acc[`${s.key}|${c.label}`] = c.nested.some(n => n.href === activePath);
      }
    });
    return acc;
  }, {});
  const [nestedOpen, setNestedOpen] = useState(initNested);

  return (
    <aside className="dv2-sidebar">
      {DV2_NAV_TREE.map(section => {
        const isOpen = open[section.key];
        return (
          <div className="dv2-sb-section" key={section.key}>
            <button
              className="dv2-sb-head"
              aria-expanded={isOpen ? "true" : "false"}
              onClick={() => setOpen(prev => ({ ...prev, [section.key]: !prev[section.key] }))}
            >
              <span className="dv2-sb-head-l">
                {section.label}
              </span>
              <ChevIcon />
            </button>
            {isOpen && (
              <div className="dv2-sb-children">
                {(section.children as NavChild[]).map((child, idx) => {
                  if ("group" in child) {
                    return <div key={idx} className="dv2-sb-group">{child.group}</div>;
                  }
                  if ("nested" in child) {
                    const nk = `${section.key}|${child.label}`;
                    const nOpen = nestedOpen[nk] ?? false;
                    const hasActive = child.nested.some(n => n.href === activePath);
                    return (
                      <div key={idx}>
                        <button
                          className={`dv2-sb-nested-head${hasActive ? " dv2-active" : ""}`}
                          aria-expanded={nOpen ? "true" : "false"}
                          onClick={() => setNestedOpen(prev => ({ ...prev, [nk]: !prev[nk] }))}
                        >
                          {child.label}
                          <ChevIcon />
                        </button>
                        {nOpen && (
                          <div className="dv2-sb-nested-body">
                            {child.nested.map(sub => (
                              <a
                                key={sub.href}
                                href={sub.href}
                                className={`dv2-sb-link${sub.href === activePath ? " dv2-active" : ""}`}
                              >
                                {sub.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <a
                      key={child.href}
                      href={child.href}
                      className={`dv2-sb-link${child.href === activePath ? " dv2-active" : ""}`}
                    >
                      {child.label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </aside>
  );
}

/* ─── DocsToc ─── */
export function DocsToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id || "");

  useEffect(() => {
    if (!items.length) return;
    const opts = { rootMargin: "-80px 0px -70% 0px", threshold: 0 };
    const io = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting);
      if (visible.length) {
        const top = visible.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b
        );
        setActive(top.target.id);
      }
    }, opts);
    items.forEach(t => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  if (!items.length) return <aside className="dv2-toc" />;

  return (
    <aside className="dv2-toc">
      <div className="dv2-toc-label">On This Page</div>
      <ul className="dv2-toc-list">
        {items.map(t => (
          <li key={t.id} className={t.level === 3 ? "dv2-lvl3" : ""}>
            <a href={`#${t.id}`} className={active === t.id ? "dv2-active" : ""}>{t.label}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/* ─── DocsTopNav ─── */
export function DocsTopNav({ theme, onToggleTheme }: { theme: DV2Theme; onToggleTheme: () => void }) {
  return (
    <nav className="dv2-topnav">
      <div className="dv2-nav-inner">
        <a className="dv2-brand" href="/">
          <span className="dv2-brand-logo">
            <img src="/ants-cropped.png" alt="ANTS" />
          </span>
          ANTS<span className="dv2-brand-muted"> Platform</span>
        </a>
        <div className="dv2-search">
          <span className="dv2-search-ico">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor"
              strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="6" cy="6" r="4.5"/><path d="M10 10l3 3"/>
            </svg>
          </span>
          <input type="search" placeholder="Search documentation…" />
          <span className="dv2-search-kbd">⌘K</span>
        </div>
        <div className="dv2-nav-actions">
          <a href="/" className="dv2-btn-home" aria-label="Home">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"/>
              <path d="M9 21V12h6v9"/>
            </svg>
          </a>
          <a href="https://github.com/ants-platform" target="_blank" rel="noreferrer"
            className="dv2-icon-btn" aria-label="GitHub">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.92.58.1.79-.25.79-.56v-2.18c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.34.95.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.73.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56 4.56-1.53 7.85-5.84 7.85-10.92C23.5 5.65 18.35.5 12 .5z"/>
            </svg>
          </a>
          <a href="https://discord.com/channels/1409972156770685172/1417965502030155818"
            target="_blank" rel="noreferrer" className="dv2-icon-btn" aria-label="Discord">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.32 4.37A19.79 19.79 0 0 0 16.4 3l-.2.4a18.27 18.27 0 0 1 3.66 1.85 13.65 13.65 0 0 0-15.72 0A18.27 18.27 0 0 1 7.8 3.4L7.6 3a19.79 19.79 0 0 0-3.92 1.37C.74 9.31-.06 14.13.18 18.88a19.94 19.94 0 0 0 6.06 3.06l1.21-1.66a13 13 0 0 1-2.06-.99l.5-.4a14.06 14.06 0 0 0 12.22 0l.5.4c-.65.38-1.34.71-2.06.99l1.21 1.66a19.94 19.94 0 0 0 6.06-3.06c.36-5.46-.72-10.23-3.5-14.51zM8.52 16.34c-1.2 0-2.18-1.1-2.18-2.45s.96-2.45 2.18-2.45c1.21 0 2.2 1.1 2.18 2.45 0 1.35-.97 2.45-2.18 2.45zm6.96 0c-1.2 0-2.18-1.1-2.18-2.45s.96-2.45 2.18-2.45c1.21 0 2.2 1.1 2.18 2.45 0 1.35-.97 2.45-2.18 2.45z"/>
            </svg>
          </a>
          <button className="dv2-icon-btn dv2-theme-btn" onClick={onToggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.8A9 9 0 0 1 11.2 3a7 7 0 1 0 9.8 9.8z"/>
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ─── DocsFooter ─── */
export function DocsFooter() {
  return (
    <footer className="dv2-footer">
      <span>© 2026 ANTS Platform, Inc.</span>
      <span>Docs v1.0 · Last updated June 2026</span>
    </footer>
  );
}
