# AgenticAnts Platform — Documentation Plan

Status tracker for the end-to-end user documentation program (nextra docs under `pages/docs/`).
Derived from a feature inventory of the platform (`agentic-ants-lf-fork`) cross-referenced against existing docs.

## Core finding

Existing docs are mostly **conceptual / framework-level**. The platform has ~30 user-facing product
features with real UIs whose **"how to use it" docs are missing**. This program closes that gap,
section by section, matching the Shadow AI workflow (explore → write cohesive section → wire sidebar).

## Conventions

- nextra `Callout`/`Steps`/`Tabs`/`Cards`; SEO `title`+`description` frontmatter.
- Describe the **actual in-product workflow** (in-product navigation references), not invented SDK calls or screenshots — same style as the shipped Shadow AI section.
- **Additive / non-breaking.** Keep existing conceptual pages; add product how-to pages. Any moved page gets a redirect in `next.config.js`.
- Enterprise/role callouts where relevant (Owner / AI Steward / AI Developer).
- Source material: internal docs in the fork — `docs/ai governance/`, `docs/ai-command-center/`, `docs/ai policy/`, `docs/eval-pipeline/`, `docs/Guardrails_Engine/`, `llm-inventory/README.md`.

## Open questions

- **FinOps move (Phase 4):** promote FinOps to a top-level section and relocate `aigovernance/aicost/*` + `aigovernance/airesilient/*` under `finops/` (with redirects), OR leave them in AI Governance and only add product pages? — TBD with user.

## Proposed top-level sidebar (docs/_meta.json)

```
Overview
Getting Started
Core Concepts
Observability            ← NEW
LLMOps Framework         ← EXPAND
AI Governance            ← EXPAND  (Phase 1 — in progress)
FinOps                   ← NEW top-level (pending FinOps-move decision)
Shadow AI                ← done
Dashboards & Automation  ← NEW
Integrations             ← EXPAND
Administration           ← NEW
API Reference            ← EXPAND
Guides & Tutorials
Batch Inference
```

---

## Phase 1 — AI Governance suite  ✅ DONE (build verified)

`pages/docs/aigovernance/` page list:

| Page | Status | Covers | Source |
|---|---|---|---|
| index (update) | ✅ | Suite overview/map; how Command Center → Risk → Inventory → Guardrails → Violations → Compliance fit together; roles | — |
| command-center | ✅ | Agent catalog (filters), risk score 0–100, status badges, agent detail panel, cost projection | `docs/ai-command-center/` |
| risk-dashboard | ✅ | 4 risk dimensions, likelihood×impact heatmap, drift alerts, framework coverage, scoring | `docs/ai governance/` |
| ai-inventory | ✅ | Model/framework catalog, approve/unapprove, compare, capability filters | `llm-inventory/README.md` |
| guardrails (rewrite) | ✅ | Guardrail policies, detection coverage, per-agent config, thresholds, schedules, alert routing | `docs/Guardrails_Engine/` |
| violations | ✅ | 5 detection types (PII/PCI/PHI/Ethics-Bias/Safety-Jailbreak), viewing/filtering, drill-down, export, routing | `docs/ai policy/` |
| compliance/index (convert) | ✅ | Compliance program: EU AI Act, NIST AI RMF, ISO 42001; evidence model; steward vs developer roles | `docs/ai governance/` |
| compliance/evidence-collection | ✅ | Governance profiles, 8 evidence categories, evidence types | same |
| compliance/requests | ✅ | My Requests (steward review) + Available Requests (developer claim/fill/submit) | same |
| compliance/framework-coverage | ✅ | Coverage % per framework, control gaps, Pass/Monitoring/Fail | same |
| compliance/drift-alerts | ✅ | Drift types (Control/Scope/Data/Risk/Performance), severity, remediation | same |
| compliance/audit-export | ✅ | Audit reports, formats, scoping | same |

Done: converting `compliance.mdx` → `compliance/index.mdx` preserved the `/docs/aigovernance/compliance` URL (no redirect needed). Build verified — all 12 pages compile.

---

## Phase 2 — Observability core  ✅ DONE
`observability/`: index, traces, sessions, users, trace-graphs, media, ingestion. (7 pages) — build verified.

## Phase 3 — LLMOps: Prompts & Evaluation (expand)  ✅ DONE
Added: prompts, playground, evaluations (LLM-as-a-Judge), experiments, scores, schemas-and-tools, provider-keys. (7 pages; kept existing conceptual pages incl. datasets, annotation, prompt-ops). — build verified.

## Phase 4 — FinOps (new top-level)  ✅ DONE
index, ai-usage, cost-and-latency-dashboards, performance-metrics, ai-optimizer, models-pricing. (6 pages)
**Decision taken (non-breaking):** FinOps added as a new top-level section; `aicost`/`airesilient` LEFT in place under aigovernance and cross-linked (no relocation, no redirects). Revisit if a single FinOps home is preferred. — build verified.

## Phase 5 — Dashboards & Automation  ✅ DONE
index, custom-dashboards, widgets, automations. (4 pages) — build verified.

## Phase 6 — Integrations (expand) + Administration (new)  ✅ DONE
- Integrations: trace-connectors (Bedrock + Vertex), pagerduty, servicenow, posthog. (4 pages)
- Administration: index, organizations-projects, members-and-roles, api-keys, sso, billing-and-plans, data-exports, branding, audit-logs. (9 pages) — build verified.

## Phase 7 — API Reference (expand/correct)  ✅ DONE
Rewrote the inaccurate stub (it had invented endpoints, wrong auth, fake SDK names). New accurate reference grounded in the real `/api/public` routes:
index, authentication (Basic publicKey:secretKey + Bearer), ingestion (batched + OTLP), core-resources, admin-and-scim. (5 pages) — build verified.

**Done:** all 7 phases complete and build-verified. ~50 pages added across the program.
