import Head from "next/head";
import { useState, useEffect, useCallback } from "react";

type Theme = "light" | "dark";

/* ─── nav tree (real docs structure) ─── */
const NAV_TREE = [
  {
    key: "docs",
    label: "Docs",
    open: true,
    icon: "book",
    children: [
      { label: "Overview", href: "/docs" },
    ],
  },
  {
    key: "getting-started",
    label: "Getting Started",
    open: true,
    icon: "rocket",
    children: [
      { label: "Quick Start",    href: "/docs/getting-started/quick-start" },
      { label: "Installation",   href: "/docs/getting-started/installation" },
      { label: "Authentication", href: "/docs/getting-started/authentication" },
    ],
  },
  {
    key: "core-concepts",
    label: "Core Concepts",
    open: false,
    icon: "cube",
    children: [
      { label: "AI Agents",     href: "/docs/core-concepts/ai-agents" },
      { label: "Three Pillars", href: "/docs/core-concepts/three-pillars" },
      { label: "Credits",       href: "/docs/core-concepts/credits" },
      { label: "Observability", href: "/docs/core-concepts/observability" },
      { label: "Tracing",       href: "/docs/core-concepts/tracing" },
    ],
  },
  {
    key: "llmops",
    label: "LLMOps Framework",
    open: false,
    icon: "graph",
    children: [
      { label: "Overview",                href: "/docs/llmops" },
      { label: "Datasets",                href: "/docs/llmops/datasets" },
      { label: "Annotation",              href: "/docs/llmops/annotation" },
      { label: "Model Lifecycle",         href: "/docs/llmops/model-lifecycle" },
      { label: "Prompt Operations",       href: "/docs/llmops/prompt-ops" },
      { label: "Model Governance",        href: "/docs/llmops/model-governance" },
      { label: "Performance Optimization",href: "/docs/llmops/performance-optimization" },
      { label: "Model Versioning",        href: "/docs/llmops/model-versioning" },
    ],
  },
  {
    key: "integrations",
    label: "Integrations",
    open: false,
    icon: "plug",
    children: [
      { label: "Overview",          href: "/docs/integrations" },
      { label: "Python SDK",        href: "/docs/integrations/python-sdk" },
      { label: "JS / TS SDK",       href: "/docs/integrations/js-sdk" },
      { label: "Java SDK",          href: "/docs/integrations/java-sdk" },
      { label: "OpenTelemetry",     href: "/docs/integrations" },
      { label: "LangChain",         href: "/docs/integrations/langchain" },
      { label: "CrewAI",            href: "/docs/integrations/crewai" },
      { label: "JIRA",              href: "/docs/integrations/jira" },
      { label: "Slack",             href: "/docs/integrations/slack" },
      { label: "Linear",            href: "/docs/integrations/linear" },
    ],
  },
  {
    key: "governance",
    label: "AI Governance",
    open: false,
    icon: "shield",
    children: [
      { label: "Overview",            href: "/docs/aigovernance" },
      { label: "Command Center",      href: "/docs/aigovernance/command-center" },
      { label: "Risk Dashboard",      href: "/docs/aigovernance/risk-dashboard" },
      { label: "AI Inventory",        href: "/docs/aigovernance/ai-inventory" },
      { label: "Guardrails",          href: "/docs/aigovernance/guardrails" },
      { label: "Violations",          href: "/docs/aigovernance/violations" },
      { label: "Compliance",          href: "/docs/aigovernance/compliance" },
      { label: "PII Detection",       href: "/docs/aigovernance/pii-detection" },
      { label: "RBAC",                href: "/docs/aigovernance/rbac" },
      { label: "AI Cost (FinOps)",    href: "/docs/aigovernance/aicost" },
      { label: "AI Resilient (SRE)",  href: "/docs/aigovernance/airesilient" },
    ],
  },
  {
    key: "shadow-ai",
    label: "Shadow AI",
    open: false,
    icon: "eye",
    children: [
      { label: "Overview",               href: "/docs/shadow-ai" },
      { label: "Quick Start",            href: "/docs/shadow-ai/quickstart" },
      { label: "Deployment",             href: "/docs/shadow-ai/deployment" },
      { label: "Directory Integration",  href: "/docs/shadow-ai/directory-integration" },
      { label: "Dashboard",              href: "/docs/shadow-ai/dashboard" },
      { label: "Registry & Policy",      href: "/docs/shadow-ai/registry-and-policy" },
      { label: "Privacy",                href: "/docs/shadow-ai/privacy" },
      { label: "Troubleshooting",        href: "/docs/shadow-ai/troubleshooting" },
    ],
  },
  {
    key: "api",
    label: "API Reference",
    open: false,
    icon: "code",
    children: [
      { label: "REST API",     href: "/docs/api-reference" },
      { label: "Python SDK",   href: "/docs/integrations/python-sdk" },
      { label: "JS / TS SDK",  href: "/docs/integrations/js-sdk" },
    ],
  },
  {
    key: "guides",
    label: "Guides & Tutorials",
    open: false,
    icon: "compass",
    children: [
      { label: "Your First Agent",      href: "/docs/guides" },
      { label: "Multi-Agent Systems",   href: "/docs/guides" },
      { label: "RAG System Monitoring", href: "/docs/guides" },
      { label: "Production Best Practices", href: "/docs/guides" },
      { label: "Cost Optimization",     href: "/docs/guides" },
      { label: "Debugging",             href: "/docs/guides" },
    ],
  },
  {
    key: "batch",
    label: "Batch Inference",
    open: false,
    icon: "layers",
    children: [
      { label: "AWS Bedrock Setup",  href: "/docs/batch-inference/bedrock-setup" },
      { label: "Vertex AI Setup",    href: "/docs/batch-inference/vertex-ai-setup" },
      { label: "Provider Limits",    href: "/docs/batch-inference/provider-limits" },
    ],
  },
];

const TOC_ITEMS = [
  { id: "dv2-what",          label: "What is ANTS Platform?",  level: 2 },
  { id: "dv2-overview",      label: "Platform Overview",        level: 2 },
  { id: "dv2-llmops",        label: "LLMOps Framework",         level: 3 },
  { id: "dv2-observability", label: "Observability",            level: 3 },
  { id: "dv2-prompts",       label: "Prompt Management",        level: 3 },
  { id: "dv2-eval",          label: "Evaluation",               level: 3 },
  { id: "dv2-governance",    label: "AI Governance",            level: 2 },
  { id: "dv2-integrations",  label: "Popular Integrations",     level: 2 },
  { id: "dv2-support",       label: "Support & Community",      level: 2 },
  { id: "dv2-whats-next",    label: "What's Next?",             level: 2 },
];

/* ─── CSS (all scoped to #docs-v2 to avoid conflicts with Nextra) ─── */
const PAGE_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap');

  #docs-v2 {
    --dv2-bg: #ffffff; --dv2-bg-soft: #fafafa; --dv2-bg-inv: #0a0a0b;
    --dv2-fg: #0a0a0a; --dv2-fg-soft: #1f2937; --dv2-fg-muted: #6b7280;
    --dv2-fg-subtle: #9ca3af; --dv2-fg-inv: #fafafa;
    --dv2-border: #e7e7e9; --dv2-border-soft: #f0f0f2; --dv2-border-strong: #d4d4d8;
    --dv2-accent: #6366f1; --dv2-accent-strong: #4f46e5;
    --dv2-accent-soft: #eef2ff; --dv2-accent-fg: #ffffff;
    --dv2-warn: #d97706;
    --dv2-r: 10px; --dv2-r-sm: 6px; --dv2-r-lg: 16px;
    --dv2-mono: "Geist Mono","JetBrains Mono",ui-monospace,monospace;
    --dv2-sans: "Geist","Inter",system-ui,-apple-system,sans-serif;
    font-family: var(--dv2-sans);
    background: var(--dv2-bg);
    color: var(--dv2-fg);
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
  #docs-v2[data-theme="dark"] {
    --dv2-bg: #0a0a0b; --dv2-bg-soft: #111114; --dv2-bg-inv: #fafafa;
    --dv2-fg: #fafafa; --dv2-fg-soft: #e4e4e7; --dv2-fg-muted: #a1a1aa;
    --dv2-fg-subtle: #71717a; --dv2-fg-inv: #0a0a0a;
    --dv2-border: #26262b; --dv2-border-soft: #1c1c20; --dv2-border-strong: #3f3f46;
    --dv2-accent-soft: #1e1b4b;
  }
  #docs-v2 * { box-sizing: border-box; }
  #docs-v2 a { color: inherit; text-decoration: none; }
  #docs-v2 button { font-family: inherit; cursor: pointer; }

  /* ── Top nav ── */
  #docs-v2 .dv2-topnav {
    position: sticky; top: 0; z-index: 40;
    background: var(--dv2-bg);
    border-bottom: 1px solid var(--dv2-border);
    backdrop-filter: blur(12px);
  }
  #docs-v2 .dv2-nav-inner {
    display: grid;
    grid-template-columns: 264px 1fr auto;
    gap: 32px; align-items: center; height: 64px;
    max-width: 1320px; margin: 0 auto; padding: 0 24px;
  }
  #docs-v2 .dv2-brand {
    display: flex; align-items: center; gap: 10px;
    font-weight: 700; font-size: 15px; letter-spacing: -0.01em;
    color: var(--dv2-fg); text-decoration: none;
  }
  #docs-v2 .dv2-brand-logo {
    width: 28px; height: 28px; border-radius: 50%; overflow: hidden; flex: none;
    display: flex; align-items: center; justify-content: center;
  }
  #docs-v2 .dv2-brand-logo img { width: 100%; height: 100%; object-fit: cover; }
  #docs-v2 .dv2-brand-muted { font-weight: 400; color: var(--dv2-fg-subtle); margin-left: 1px; }
  #docs-v2 .dv2-search {
    position: relative; max-width: 480px; width: 100%; margin: 0 auto;
  }
  #docs-v2 .dv2-search input {
    width: 100%; height: 36px;
    background: var(--dv2-bg-soft); border: 1px solid var(--dv2-border);
    border-radius: 8px; padding: 0 80px 0 36px;
    color: var(--dv2-fg); font-family: var(--dv2-sans); font-size: 13.5px;
    outline: none; transition: border-color 120ms ease;
  }
  #docs-v2 .dv2-search input::placeholder { color: var(--dv2-fg-subtle); }
  #docs-v2 .dv2-search input:focus { border-color: var(--dv2-accent); }
  #docs-v2 .dv2-search .dv2-search-ico {
    position: absolute; left: 12px; top: 50%; transform: translateY(-50%);
    color: var(--dv2-fg-subtle); pointer-events: none;
  }
  #docs-v2 .dv2-search .dv2-search-kbd {
    position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
    font-family: var(--dv2-mono); font-size: 10px; padding: 2px 6px;
    border: 1px solid var(--dv2-border-strong); border-radius: 4px;
    color: var(--dv2-fg-subtle); background: var(--dv2-bg); letter-spacing: 0.04em;
  }
  #docs-v2 .dv2-nav-actions { display: flex; gap: 4px; align-items: center; margin-right: -4px; }
  #docs-v2 .dv2-icon-btn {
    width: 36px; height: 36px; display: inline-flex; align-items: center; justify-content: center;
    border-radius: 8px; color: var(--dv2-fg-muted); border: 1px solid transparent;
    background: transparent; transition: background 120ms ease, color 120ms ease;
  }
  #docs-v2 .dv2-icon-btn:hover { background: var(--dv2-bg-soft); color: var(--dv2-fg); }
  #docs-v2 .dv2-btn-home {
    width: 36px; height: 36px; display: inline-flex; align-items: center; justify-content: center;
    border-radius: 8px; color: var(--dv2-fg-muted); border: 1px solid transparent;
    background: transparent; transition: background 120ms ease, color 120ms ease;
  }
  #docs-v2 .dv2-btn-home:hover { background: var(--dv2-bg-soft); color: var(--dv2-fg); }

  /* ── Shell (3-col grid) ── */
  #docs-v2 .dv2-shell {
    display: grid;
    grid-template-columns: 264px minmax(0,1fr) 232px;
    gap: 48px; max-width: 1320px; margin: 0 auto;
    padding: 24px 24px 80px; align-items: start;
  }

  /* ── Sidebar ── */
  #docs-v2 .dv2-sidebar {
    position: sticky; top: 80px;
    max-height: calc(100vh - 96px); overflow-y: auto;
    padding-right: 8px; font-size: 14px;
  }
  #docs-v2 .dv2-sidebar::-webkit-scrollbar { width: 6px; }
  #docs-v2 .dv2-sidebar::-webkit-scrollbar-thumb { background: var(--dv2-border-strong); border-radius: 3px; }
  #docs-v2 .dv2-sb-section { margin-bottom: 4px; }
  #docs-v2 .dv2-sb-head {
    width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 9px 12px; background: transparent; color: var(--dv2-fg-soft);
    border: 0; border-radius: 8px; font-weight: 540; text-align: left; font-size: 13.5px;
    letter-spacing: -0.005em; cursor: pointer; transition: background 120ms ease;
  }
  #docs-v2 .dv2-sb-head:hover { background: var(--dv2-bg-soft); }
  #docs-v2 .dv2-sb-head[aria-expanded="true"] { color: var(--dv2-fg); }
  #docs-v2 .dv2-sb-head-l { display: flex; align-items: center; gap: 10px; }
  #docs-v2 .dv2-sb-ico { width: 16px; height: 16px; color: var(--dv2-fg-subtle); flex: none; }
  #docs-v2 .dv2-sb-chev {
    width: 14px; height: 14px; transition: transform 200ms ease;
    color: var(--dv2-fg-subtle); flex: none;
  }
  #docs-v2 .dv2-sb-head[aria-expanded="true"] .dv2-sb-chev { transform: rotate(90deg); }
  #docs-v2 .dv2-sb-children {
    display: grid; margin: 2px 0 8px 14px;
    padding-left: 14px; border-left: 1px solid var(--dv2-border-soft);
  }
  #docs-v2 .dv2-sb-link {
    display: block; padding: 6px 10px; border-radius: 6px;
    color: var(--dv2-fg-muted); font-size: 13.5px; letter-spacing: -0.005em;
    transition: background 120ms ease, color 120ms ease;
  }
  #docs-v2 .dv2-sb-link:hover { background: var(--dv2-bg-soft); color: var(--dv2-fg); }
  #docs-v2 .dv2-sb-link.dv2-active {
    background: var(--dv2-accent-soft); color: var(--dv2-accent); font-weight: 540;
  }

  /* ── Main content ── */
  #docs-v2 .dv2-content { min-width: 0; max-width: 760px; }
  #docs-v2 .dv2-crumbs {
    font-family: var(--dv2-mono); font-size: 12px; color: var(--dv2-fg-subtle);
    letter-spacing: 0.02em; margin-bottom: 18px;
  }
  #docs-v2 .dv2-crumbs a { color: var(--dv2-fg-muted); }
  #docs-v2 .dv2-crumbs a:hover { color: var(--dv2-fg); }
  #docs-v2 .dv2-crumbs .dv2-sep { margin: 0 8px; color: var(--dv2-fg-subtle); }
  #docs-v2 .dv2-crumbs .dv2-cur { color: var(--dv2-fg); }
  #docs-v2 .dv2-content h1 {
    font-size: clamp(32px, 4vw, 44px); letter-spacing: -0.03em; font-weight: 600;
    line-height: 1.05; margin: 0 0 16px;
  }
  #docs-v2 .dv2-lead {
    font-size: 18px; color: var(--dv2-fg-muted); line-height: 1.55;
    margin: 0 0 32px; max-width: 64ch;
  }
  #docs-v2 .dv2-content h2 {
    font-size: 26px; letter-spacing: -0.02em; font-weight: 600;
    margin: 56px 0 14px; padding-top: 16px; scroll-margin-top: 88px;
    display: flex; align-items: baseline; gap: 10px;
  }
  #docs-v2 .dv2-content h2::before {
    content: ""; width: 28px; height: 1px; background: var(--dv2-accent);
    display: inline-block; margin-right: 4px; flex: none;
    position: relative; top: -6px;
  }
  #docs-v2 .dv2-content h3 {
    font-size: 18px; letter-spacing: -0.012em; font-weight: 600;
    margin: 32px 0 10px; scroll-margin-top: 88px;
  }
  #docs-v2 .dv2-content p {
    font-size: 15.5px; line-height: 1.7; color: var(--dv2-fg-soft); margin: 0 0 16px;
  }
  #docs-v2 .dv2-content p strong { color: var(--dv2-fg); font-weight: 600; }
  #docs-v2 .dv2-content a { color: var(--dv2-accent); text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
  #docs-v2 .dv2-content a:hover { text-decoration-thickness: 2px; }
  #docs-v2 .dv2-content ul, #docs-v2 .dv2-content ol { margin: 0 0 18px; padding-left: 0; list-style: none; }
  #docs-v2 .dv2-content li {
    font-size: 15.5px; line-height: 1.65; color: var(--dv2-fg-soft);
    padding: 4px 0 4px 22px; position: relative;
  }
  #docs-v2 .dv2-content ul li::before {
    content: ""; width: 5px; height: 5px; border-radius: 50%;
    background: var(--dv2-accent); position: absolute; left: 6px; top: 14px;
  }
  #docs-v2 .dv2-content ol { counter-reset: ord; }
  #docs-v2 .dv2-content ol li { counter-increment: ord; }
  #docs-v2 .dv2-content ol li::before {
    content: counter(ord, decimal-leading-zero);
    position: absolute; left: 0; top: 4px;
    font-family: var(--dv2-mono); font-size: 12px; color: var(--dv2-accent); letter-spacing: 0.02em;
  }
  #docs-v2 .dv2-content code {
    font-family: var(--dv2-mono); font-size: 0.88em;
    background: var(--dv2-bg-soft); border: 1px solid var(--dv2-border-soft);
    border-radius: 4px; padding: 1px 6px; color: var(--dv2-fg);
  }

  /* ── Callouts ── */
  #docs-v2 .dv2-callout {
    display: grid; grid-template-columns: auto 1fr; gap: 16px;
    padding: 18px 22px; border-radius: var(--dv2-r);
    border: 1px solid var(--dv2-border); background: var(--dv2-bg-soft); margin: 24px 0 28px;
  }
  #docs-v2 .dv2-callout-ico {
    width: 30px; height: 30px; border-radius: 8px; display: inline-flex;
    align-items: center; justify-content: center;
    background: var(--dv2-accent-soft); color: var(--dv2-accent);
    border: 1px solid rgba(99,102,241,0.25); flex: none;
  }
  #docs-v2 .dv2-callout-body { font-size: 14.5px; line-height: 1.6; color: var(--dv2-fg-soft); }
  #docs-v2 .dv2-callout-body strong { color: var(--dv2-fg); }
  #docs-v2 .dv2-callout-body a { color: var(--dv2-accent); text-decoration: underline; text-underline-offset: 3px; }
  #docs-v2 .dv2-callout.dv2-tip { border-color: rgba(99,102,241,0.3); background: rgba(99,102,241,0.04); }
  #docs-v2 .dv2-callout.dv2-warn { border-color: rgba(217,119,6,0.3); background: rgba(217,119,6,0.05); }
  #docs-v2 .dv2-callout.dv2-warn .dv2-callout-ico { background: rgba(217,119,6,0.12); color: var(--dv2-warn); border-color: rgba(217,119,6,0.3); }
  #docs-v2 .dv2-callout.dv2-note { border-color: var(--dv2-border); background: var(--dv2-bg-soft); }
  #docs-v2 .dv2-callout.dv2-note .dv2-callout-ico { background: var(--dv2-bg); color: var(--dv2-fg-muted); border-color: var(--dv2-border); }

  /* ── Code block ── */
  #docs-v2 .dv2-codeblock {
    background: var(--dv2-bg-inv); color: var(--dv2-fg-inv);
    border-radius: var(--dv2-r-lg); padding: 0; margin: 8px 0 28px;
    overflow: hidden; border: 1px solid var(--dv2-border);
  }
  #docs-v2 .dv2-code-head {
    display: flex; align-items: center; justify-content: space-between;
    padding: 9px 14px; border-bottom: 1px solid rgba(250,250,250,0.1);
    font-family: var(--dv2-mono); font-size: 11px; color: rgba(250,250,250,0.5); letter-spacing: 0.04em;
  }
  #docs-v2 .dv2-code-copy { cursor: pointer; transition: color 120ms ease; }
  #docs-v2 .dv2-code-copy:hover { color: rgba(250,250,250,0.9); }
  #docs-v2 .dv2-code-body {
    font-family: var(--dv2-mono); font-size: 13px; line-height: 1.7;
    padding: 18px 20px; white-space: pre; overflow-x: auto;
  }
  #docs-v2 .dv2-code-body .tok-c  { color: #7d7d8a; }
  #docs-v2 .dv2-code-body .tok-k  { color: #c4b5fd; }
  #docs-v2 .dv2-code-body .tok-s  { color: #fcd34d; }
  #docs-v2 .dv2-code-body .tok-d  { color: #86efac; }

  /* ── Doc cards ── */
  #docs-v2 .dv2-cards {
    display: grid; grid-template-columns: repeat(2,1fr); gap: 12px; margin: 20px 0 32px;
  }
  #docs-v2 .dv2-card {
    display: block; padding: 18px 20px;
    border: 1px solid var(--dv2-border); border-radius: var(--dv2-r);
    background: var(--dv2-bg);
    transition: background 160ms ease, border-color 160ms ease, transform 160ms ease;
    text-decoration: none !important;
  }
  #docs-v2 .dv2-card:hover { background: var(--dv2-bg-soft); border-color: var(--dv2-border-strong); transform: translateY(-1px); }
  #docs-v2 .dv2-card-k {
    font-family: var(--dv2-mono); font-size: 10px; text-transform: uppercase;
    letter-spacing: 0.08em; color: var(--dv2-accent); margin-bottom: 8px; display: block;
  }
  #docs-v2 .dv2-card-h {
    display: flex; align-items: center; justify-content: space-between;
    font-weight: 600; font-size: 15px; color: var(--dv2-fg); letter-spacing: -0.01em;
  }
  #docs-v2 .dv2-card-h .dv2-arr { color: var(--dv2-fg-subtle); transition: transform 160ms ease, color 160ms ease; }
  #docs-v2 .dv2-card:hover .dv2-arr { transform: translateX(2px); color: var(--dv2-accent); }
  #docs-v2 .dv2-card-p { margin-top: 6px; color: var(--dv2-fg-muted); font-size: 13.5px; line-height: 1.5; }

  /* ── Pager ── */
  #docs-v2 .dv2-pager {
    display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
    margin-top: 64px; padding-top: 32px; border-top: 1px solid var(--dv2-border);
  }
  #docs-v2 .dv2-pager-link {
    border: 1px solid var(--dv2-border); border-radius: var(--dv2-r);
    padding: 14px 18px; display: block;
    transition: border-color 160ms ease, background 160ms ease;
  }
  #docs-v2 .dv2-pager-link:hover { border-color: var(--dv2-border-strong); background: var(--dv2-bg-soft); }
  #docs-v2 .dv2-pager-link.dv2-next { text-align: right; }
  #docs-v2 .dv2-pager-k { font-family: var(--dv2-mono); font-size: 11px; color: var(--dv2-fg-subtle); letter-spacing: 0.04em; }
  #docs-v2 .dv2-pager-v { font-weight: 600; font-size: 15px; color: var(--dv2-fg); letter-spacing: -0.01em; margin-top: 4px; }

  /* ── ToC ── */
  #docs-v2 .dv2-toc {
    position: sticky; top: 80px; max-height: calc(100vh - 96px); overflow-y: auto;
    font-size: 13px; padding-left: 16px; border-left: 1px solid var(--dv2-border-soft);
  }
  #docs-v2 .dv2-toc-label {
    font-family: var(--dv2-mono); font-size: 10px; text-transform: uppercase;
    letter-spacing: 0.1em; color: var(--dv2-fg-subtle); margin-bottom: 14px;
  }
  #docs-v2 .dv2-toc-list { list-style: none; padding: 0; margin: 0; }
  #docs-v2 .dv2-toc-list li { margin: 0; padding: 0; }
  #docs-v2 .dv2-toc-list a {
    display: block; padding: 5px 0 5px 12px; color: var(--dv2-fg-muted);
    border-left: 1.5px solid transparent; margin-left: -13.5px; line-height: 1.4;
    letter-spacing: -0.005em; transition: color 120ms ease, border-color 120ms ease;
  }
  #docs-v2 .dv2-toc-list a:hover { color: var(--dv2-fg); }
  #docs-v2 .dv2-toc-list a.dv2-active { color: var(--dv2-accent); border-left-color: var(--dv2-accent); font-weight: 600; }
  #docs-v2 .dv2-toc-list .dv2-lvl3 a { padding-left: 24px; font-size: 12.5px; }

  /* ── Footer ── */
  #docs-v2 .dv2-footer {
    padding: 24px; border-top: 1px solid var(--dv2-border);
    display: flex; justify-content: space-between; align-items: center;
    font-family: var(--dv2-mono); font-size: 12px; color: var(--dv2-fg-subtle);
    max-width: 1320px; margin: 0 auto;
  }

  /* ── Responsive ── */
  @media (max-width: 1180px) {
    #docs-v2 .dv2-shell { grid-template-columns: 240px minmax(0,1fr); }
    #docs-v2 .dv2-toc { display: none; }
  }
  @media (max-width: 880px) {
    #docs-v2 .dv2-shell { grid-template-columns: 1fr; padding: 16px; }
    #docs-v2 .dv2-sidebar {
      position: static; max-height: none;
      margin-bottom: 24px; border-bottom: 1px solid var(--dv2-border); padding-bottom: 16px;
    }
    #docs-v2 .dv2-nav-inner { grid-template-columns: auto 1fr auto; gap: 16px; }
    #docs-v2 .dv2-search { max-width: 100%; }
  }
  @media (max-width: 767px) {
    #docs-v2 .dv2-nav-inner {
      grid-template-columns: 1fr auto;
      grid-template-rows: 56px auto;
      height: auto;
      padding-bottom: 10px;
      gap: 0 16px;
    }
    #docs-v2 .dv2-search {
      grid-column: 1 / -1;
      grid-row: 2;
      max-width: 100%;
      margin: 0;
      padding-top: 8px;
    }
    #docs-v2 .dv2-icon-btn.dv2-theme-btn { display: none; }
  }
  @media (max-width: 640px) {
    #docs-v2 .dv2-cards { grid-template-columns: 1fr; }
    #docs-v2 .dv2-pager { grid-template-columns: 1fr; }
  }
`;

/* ─── Inline SVG icons ─── */
const I = ({ children, ...p }: React.SVGProps<SVGSVGElement> & { children: React.ReactNode }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>{children}</svg>
);

const icons: Record<string, () => JSX.Element> = {
  book:    () => <I><path d="M2 3a1 1 0 0 1 1-1h4a2 2 0 0 1 2 2v9a2 2 0 0 0-2-2H2zM14 3a1 1 0 0 0-1-1H9a2 2 0 0 0-2 2v9a2 2 0 0 1 2-2h5z"/></I>,
  rocket:  () => <I><path d="M9 7l-3 3M5 11l-3 1 1-3M11 5a4 4 0 0 0 0 6M13 3l-9 9 1 1 9-9zM10 1l3 3"/></I>,
  cube:    () => <I><path d="M8 1l6 3.5v7L8 15 2 11.5v-7zM8 1v14M2 4.5L8 8l6-3.5"/></I>,
  graph:   () => <I><path d="M2 14h12M3 11l3-4 3 2 4-6"/></I>,
  plug:    () => <I><path d="M6 1v3M10 1v3M4 4h8v3a4 4 0 0 1-8 0V4zM8 11v4"/></I>,
  shield:  () => <I><path d="M8 14s5-2.5 5-7V3l-5-2-5 2v4c0 4.5 5 7 5 7z"/></I>,
  eye:     () => <I><path d="M1.5 8s2.5-5.5 6.5-5.5S14.5 8 14.5 8s-2.5 5.5-6.5 5.5S1.5 8 1.5 8z"/><circle cx="8" cy="8" r="2"/></I>,
  code:    () => <I><path d="M5 4l-4 4 4 4M11 4l4 4-4 4M9.5 2.5l-3 11"/></I>,
  compass: () => <I><circle cx="8" cy="8" r="6.5"/><path d="M10.5 5.5l-1 4-4 1 1-4z"/></I>,
  layers:  () => <I><path d="M8 1L1.5 4.5 8 8l6.5-3.5L8 1zM1.5 8L8 11.5 14.5 8M1.5 11.5L8 15l6.5-3.5"/></I>,
};

function ChevIcon() {
  return (
    <svg className="dv2-sb-chev" width="14" height="14" viewBox="0 0 16 16" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4l4 4-4 4"/>
    </svg>
  );
}
function ArrowIcon() {
  return (
    <svg className="dv2-arr" width="14" height="14" viewBox="0 0 14 14" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7h7m0 0L7 4m3 3L7 10"/>
    </svg>
  );
}
function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.92.58.1.79-.25.79-.56v-2.18c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.34.95.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.73.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56 4.56-1.53 7.85-5.84 7.85-10.92C23.5 5.65 18.35.5 12 .5z"/>
    </svg>
  );
}
function DiscordIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.32 4.37A19.79 19.79 0 0 0 16.4 3l-.2.4a18.27 18.27 0 0 1 3.66 1.85 13.65 13.65 0 0 0-15.72 0A18.27 18.27 0 0 1 7.8 3.4L7.6 3a19.79 19.79 0 0 0-3.92 1.37C.74 9.31-.06 14.13.18 18.88a19.94 19.94 0 0 0 6.06 3.06l1.21-1.66a13 13 0 0 1-2.06-.99l.5-.4a14.06 14.06 0 0 0 12.22 0l.5.4c-.65.38-1.34.71-2.06.99l1.21 1.66a19.94 19.94 0 0 0 6.06-3.06c.36-5.46-.72-10.23-3.5-14.51zM8.52 16.34c-1.2 0-2.18-1.1-2.18-2.45s.96-2.45 2.18-2.45c1.21 0 2.2 1.1 2.18 2.45 0 1.35-.97 2.45-2.18 2.45zm6.96 0c-1.2 0-2.18-1.1-2.18-2.45s.96-2.45 2.18-2.45c1.21 0 2.2 1.1 2.18 2.45 0 1.35-.97 2.45-2.18 2.45z"/>
    </svg>
  );
}
function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.8A9 9 0 0 1 11.2 3a7 7 0 1 0 9.8 9.8z"/>
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="4.5"/><path d="M10 10l3 3"/>
    </svg>
  );
}

/* ─── Sidebar ─── */
function DocsSidebar() {
  const initial = NAV_TREE.reduce<Record<string, boolean>>((acc, s) => {
    acc[s.key] = s.open;
    return acc;
  }, {});
  const [open, setOpen] = useState(initial);

  return (
    <aside className="dv2-sidebar">
      {NAV_TREE.map(section => {
        const IconComp = icons[section.icon];
        const isOpen = open[section.key];
        return (
          <div className="dv2-sb-section" key={section.key}>
            <button
              className="dv2-sb-head"
              aria-expanded={isOpen ? "true" : "false"}
              onClick={() => setOpen(prev => ({ ...prev, [section.key]: !prev[section.key] }))}
            >
              <span className="dv2-sb-head-l">
                <span className="dv2-sb-ico">{IconComp && <IconComp />}</span>
                {section.label}
              </span>
              <ChevIcon />
            </button>
            {isOpen && (
              <div className="dv2-sb-children">
                {section.children.map(child => (
                  <a
                    key={child.label}
                    href={child.href}
                    className={`dv2-sb-link${(child as {label:string;href:string;active?:boolean}).active ? " dv2-active" : ""}`}
                  >
                    {child.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </aside>
  );
}

/* ─── ToC ─── */
function DocsToc() {
  const [active, setActive] = useState(TOC_ITEMS[0].id);

  useEffect(() => {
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
    TOC_ITEMS.forEach(t => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <aside className="dv2-toc">
      <div className="dv2-toc-label">On This Page</div>
      <ul className="dv2-toc-list">
        {TOC_ITEMS.map(t => (
          <li key={t.id} className={t.level === 3 ? "dv2-lvl3" : ""}>
            <a href={`#${t.id}`} className={active === t.id ? "dv2-active" : ""}>
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/* ─── Code block ─── */
function highlight(src: string, lang: string) {
  let out = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  if (lang === "bash" || lang === "shell") {
    out = out.replace(/(#.*$)/gm, '<span class="tok-c">$1</span>')
             .replace(/(^|\s)(npm|pnpm|yarn|pip|uv|curl|export)(\s)/g, '$1<span class="tok-k">$2</span>$3');
  } else {
    out = out.replace(/(#[^\n]*)/g, '<span class="tok-c">$1</span>')
             .replace(/(\/\/[^\n]*)/g, '<span class="tok-c">$1</span>')
             .replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, '<span class="tok-s">$1</span>')
             .replace(/\b(from|import|def|return|async|await|export|const|let|var|if|else|for|class|with|as)\b/g, '<span class="tok-k">$1</span>')
             .replace(/(@\w+)/g, '<span class="tok-d">$1</span>');
  }
  return out;
}

function CodeBlock({ lang, title, code }: { lang: string; title?: string; code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <pre className="dv2-codeblock">
      <div className="dv2-code-head">
        <span>{title || lang}</span>
        <span className="dv2-code-copy" onClick={copy}>{copied ? "copied!" : "copy"}</span>
      </div>
      <div className="dv2-code-body" dangerouslySetInnerHTML={{ __html: highlight(code, lang) }} />
    </pre>
  );
}

/* ─── Main content ─── */
function DocsContent() {
  return (
    <main className="dv2-content">
      <div className="dv2-crumbs">
        <a href="/docs">Docs</a>
        <span className="dv2-sep">›</span>
        <span className="dv2-cur">Overview</span>
      </div>

      <h1>ANTS Platform Documentation</h1>
      <p className="dv2-lead">
        Your guide to building, governing, and scaling AI agents in the enterprise —
        from first SDK call to your auditor&apos;s signature.
      </p>

      <div className="dv2-callout dv2-tip">
        <div className="dv2-callout-ico">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="8" r="6.5"/><path d="M8 5v3.5M8 11v.01"/>
          </svg>
        </div>
        <div className="dv2-callout-body">
          <strong>New here?</strong> Start with{" "}
          <a href="/docs/getting-started/quick-start">Quick Start</a> to ship your first
          traced agent in under five minutes. Already integrated? Jump to{" "}
          <a href="/docs/aigovernance">AI Governance</a>.
        </div>
      </div>

      {/* ── What is ANTS ── */}
      <h2 id="dv2-what">What is ANTS Platform?</h2>
      <p>
        ANTS is a comprehensive <strong>AI Governance Platform (AIGP)</strong> that pairs
        agentic observability with built-in security and regulatory compliance. It&apos;s the
        control plane for the AI workforce running across your enterprise — whether you
        sanctioned it or not.
      </p>
      <p>
        A built-in <strong>Discovery &amp; Visibility</strong> layer inventories every agent,
        model, tool, and data lineage running in your org. <strong>LLMOps</strong> serves as
        the foundation — powering AI Governance with integrated cost intelligence and resilient
        runtime controls.
      </p>

      <div className="dv2-cards">
        <a className="dv2-card" href="/docs/getting-started/quick-start">
          <span className="dv2-card-k">Start here</span>
          <span className="dv2-card-h">Getting Started <ArrowIcon /></span>
          <p className="dv2-card-p">Install the SDK, trace your first agent.</p>
        </a>
        <a className="dv2-card" href="/docs/llmops">
          <span className="dv2-card-k">Foundation</span>
          <span className="dv2-card-h">LLMOps Framework <ArrowIcon /></span>
          <p className="dv2-card-p">Tracing, prompts, evals — end to end.</p>
        </a>
        <a className="dv2-card" href="/docs/integrations">
          <span className="dv2-card-k">Plug in</span>
          <span className="dv2-card-h">Integrations <ArrowIcon /></span>
          <p className="dv2-card-p">OpenAI, Anthropic, LangChain &amp; 18+ more.</p>
        </a>
        <a className="dv2-card" href="/docs/api-reference">
          <span className="dv2-card-k">Reference</span>
          <span className="dv2-card-h">API Reference <ArrowIcon /></span>
          <p className="dv2-card-p">REST + SDK reference, every endpoint.</p>
        </a>
      </div>

      {/* ── Platform Overview ── */}
      <h2 id="dv2-overview">Platform Overview</h2>
      <p>
        ANTS is organized into three concentric layers. Each layer is independent — you can
        adopt them in any order — but they&apos;re designed to compose into a single audit-ready
        control plane.
      </p>

      <h3 id="dv2-llmops">LLMOps Framework</h3>
      <p>
        The operational core. Captures every agent, prompt, model, and decision in real time,
        with the same primitives you&apos;d expect from a mature APM stack — but native to
        non-deterministic systems. Supports OpenAI, Anthropic, AWS Bedrock, Azure, Google
        Vertex, Gemini, Cohere, Mistral, Groq, LangChain, and LlamaIndex out of the box.
      </p>

      <h3 id="dv2-observability">Observability in LLM Applications</h3>
      <p>
        OpenTelemetry-native distributed tracing for chains, agents, retrievals, and tool
        calls. Replay any run, attach any artifact, diff any prompt — across providers.
        Two integration paths: auto-instrumentation (~10 lines, zero changes to existing
        code) or the full SDK for custom spans and metadata.
      </p>
      <CodeBlock lang="python" title="quickstart.py" code={
`from ants_sdk import AntsPlatformSpanProcessor
from opentelemetry.sdk.trace import TracerProvider

# Initialize ANTS in two lines
provider = TracerProvider()
provider.add_span_processor(AntsPlatformSpanProcessor(
    public_key="pk-ap-...",
    secret_key="sk-ap-..."
))

@trace(project="support-agent")
def answer(question: str) -> str:
    # Every LLM call inside is automatically traced
    return llm.complete(prompt=PROMPTS.support_v7, q=question)`
      }/>

      <h3 id="dv2-prompts">Prompt Management</h3>
      <p>
        Version, A/B-test, and roll back prompts without redeploying. Compare cost, latency,
        and quality between candidates in one view. Prompts are first-class objects with full
        audit trails — every change, every author, every downstream impact tracked.
      </p>

      <h3 id="dv2-eval">Evaluation</h3>
      <p>
        Run <code>LLM-as-judge</code>, classifiers, and your own rubrics on production
        traffic. Batch over datasets to gate every release in CI — ANTS returns a structured
        pass/fail report your pipeline can act on. Credit consumption: 2 credits per 1,000
        evaluation runs.
      </p>

      {/* ── AI Governance ── */}
      <h2 id="dv2-governance">AI Governance</h2>
      <p>
        The control layer. Runtime policies enforce what&apos;s allowed, evidence packs satisfy
        your auditors, and Shadow AI discovery surfaces the agents nobody told you about.
      </p>
      <ul>
        <li>
          <strong>Shadow AI discovery</strong> — every unsanctioned model, agent, and tool,
          scored by risk. Browser extension + desktop agent; supports ChatGPT, Claude,
          Copilot, Gemini, GitHub Copilot, Cursor.
        </li>
        <li>
          <strong>Runtime policy engine</strong> — PII, PHI, PCI, jailbreak, and unsafe-tool
          blocking at the edge of every model call. Policies checked in &lt;8ms.
        </li>
        <li>
          <strong>Evidence &amp; audit trail</strong> — exportable artifacts for SOC 2,
          ISO 42001, EU AI Act, and NIST AI RMF. RBAC with Owner, AI Steward, and
          AI Developer roles.
        </li>
      </ul>

      <div className="dv2-callout dv2-warn">
        <div className="dv2-callout-ico">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 2l6 11H2z"/><path d="M8 6v3M8 11.5v.01"/>
          </svg>
        </div>
        <div className="dv2-callout-body">
          <strong>Policies are bi-modal.</strong> Every policy ships in <code>shadow</code> and{" "}
          <code>enforce</code> modes — run as a flag for two weeks, watch the dashboard, then
          promote with one click. No redeploy required.
        </div>
      </div>

      {/* ── Integrations ── */}
      <h2 id="dv2-integrations">Popular Integrations</h2>
      <p>
        Auto-instrumentation for every major LLM provider, framework, and ops tool — or write
        five lines of SDK and you're done. Browse the full{" "}
        <a href="/docs/integrations">integrations catalog</a>.
      </p>
      <div className="dv2-cards">
        <a className="dv2-card" href="/docs/integrations/python-sdk">
          <span className="dv2-card-k">SDK</span>
          <span className="dv2-card-h">Python SDK <ArrowIcon /></span>
          <p className="dv2-card-p">pip install ants-sdk — full tracing in two lines.</p>
        </a>
        <a className="dv2-card" href="/docs/integrations/js-sdk">
          <span className="dv2-card-k">SDK</span>
          <span className="dv2-card-h">JS / TS SDK <ArrowIcon /></span>
          <p className="dv2-card-p">Node.js, Deno, edge runtimes supported.</p>
        </a>
        <a className="dv2-card" href="/docs/integrations/langchain">
          <span className="dv2-card-k">Framework</span>
          <span className="dv2-card-h">LangChain <ArrowIcon /></span>
          <p className="dv2-card-p">Full chain trees, agent loops, retriever traces.</p>
        </a>
        <a className="dv2-card" href="/docs/integrations/crewai">
          <span className="dv2-card-k">Framework</span>
          <span className="dv2-card-h">CrewAI <ArrowIcon /></span>
          <p className="dv2-card-p">Multi-agent crew orchestration with full telemetry.</p>
        </a>
      </div>

      {/* ── Support ── */}
      <h2 id="dv2-support">Support &amp; Community</h2>
      <p>
        Engineering questions go to GitHub Discussions; operational questions go to your
        dedicated Slack channel (Team and Enterprise); architecture and compliance questions
        go to your named solutions engineer.
      </p>
      <div className="dv2-cards">
        <a className="dv2-card" href="https://github.com/ants-platform" target="_blank" rel="noreferrer">
          <span className="dv2-card-k">Open source</span>
          <span className="dv2-card-h">GitHub <ArrowIcon /></span>
          <p className="dv2-card-p">SDKs, examples, and community discussions.</p>
        </a>
        <a className="dv2-card" href="https://discord.com/channels/1409972156770685172/1417965502030155818" target="_blank" rel="noreferrer">
          <span className="dv2-card-k">Community</span>
          <span className="dv2-card-h">Discord <ArrowIcon /></span>
          <p className="dv2-card-p">Real-time help from the ANTS community.</p>
        </a>
      </div>

      <div className="dv2-callout dv2-note">
        <div className="dv2-callout-ico">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="8" r="6.5"/><path d="M8 10.5V8M8 5.5v.01"/>
          </svg>
        </div>
        <div className="dv2-callout-body">
          Enterprise customers can reach their named solutions engineer 24/7.
          SLA: P1 acknowledged within 15 minutes. Contact{" "}
          <a href="mailto:administrator@agenticants.ai">administrator@agenticants.ai</a>.
        </div>
      </div>

      {/* ── What's Next ── */}
      <h2 id="dv2-whats-next">What&apos;s Next?</h2>
      <ol>
        <li>Install the SDK and trace your first agent — five minutes.</li>
        <li>Wire your CI to run dataset evaluations on every PR.</li>
        <li>Turn on Shadow AI discovery to see what&apos;s actually running in your org.</li>
        <li>Promote a guardrail from <code>shadow</code> to <code>enforce</code> mode.</li>
        <li>Export your first SOC 2 evidence pack — send it to your auditor.</li>
      </ol>

      <div className="dv2-pager">
        <a className="dv2-pager-link" href="/docs">
          <div className="dv2-pager-k">← Previous</div>
          <div className="dv2-pager-v">Introduction</div>
        </a>
        <a className="dv2-pager-link dv2-next" href="/docs/getting-started/quick-start">
          <div className="dv2-pager-k">Next →</div>
          <div className="dv2-pager-v">Quick Start</div>
        </a>
      </div>
    </main>
  );
}

/* ─── Top nav ─── */
function DocsTopNav({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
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
          <span className="dv2-search-ico"><SearchIcon /></span>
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
            <GithubIcon />
          </a>
          <a href="https://discord.com/channels/1409972156770685172/1417965502030155818"
            target="_blank" rel="noreferrer" className="dv2-icon-btn" aria-label="Discord">
            <DiscordIcon />
          </a>
          <button className="dv2-icon-btn dv2-theme-btn" onClick={onToggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ─── Page export ─── */
export default function DocsV2() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = localStorage.getItem("ants-docs-v2-theme") as Theme | null;
    if (stored === "dark" || stored === "light") setTheme(stored);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("ants-docs-v2-theme", next);
      return next;
    });
  }, []);

  return (
    <>
      <Head>
        <title>ANTS Platform Documentation</title>
        <link rel="icon" href="/ants-cropped.png" type="image/png" />
        <meta name="description" content="Official documentation for the ANTS Platform — AI Native Tracking & Safeguards. Observability, governance, and compliance for enterprise AI agents." />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      </Head>

      <div id="docs-v2" data-theme={theme}>
        <DocsTopNav theme={theme} onToggleTheme={toggleTheme} />

        <div className="dv2-shell">
          <DocsSidebar />
          <DocsContent />
          <DocsToc />
        </div>

        <footer className="dv2-footer">
          <span>© 2026 ANTS Platform, Inc.</span>
          <span>Docs v1.0 · Last updated June 2026</span>
        </footer>
      </div>
    </>
  );
}
