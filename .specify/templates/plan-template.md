# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]

**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  Pre-filled with this repo's real stack. Adjust only where the feature genuinely differs;
  otherwise leave as-is. Mark anything genuinely unknown as NEEDS CLARIFICATION.
-->

**Language/Version**: TypeScript (Next.js 14, Node 18+)

**Primary Dependencies**: Next.js 14 (Pages Router only — no `app/`), Nextra (MDX docs), Tailwind CSS, Framer Motion. Contact form via Nodemailer (SMTP).

**Storage**: N/A — static marketing site + MDX docs. No database. Content lives in `pages/`, `pages/docs/**.mdx`, and `src/data/`.

**Testing**: No unit-test suite (documented exception). Gate = `npm run build` + `npm run lint` + manual render/link check. Interactive logic (forms, calculators, gated content) requires tests.

**Target Platform**: Web (modern browsers, responsive desktop/mobile). Single Vercel deploy — push to `main` auto-deploys prod.

**Project Type**: Static marketing site + Nextra docs (Pages Router single app).

**Performance Goals**: Fast LCP / good Lighthouse + Vercel Speed Insights scores; no client-side regressions.

**Constraints**: Pages Router only; CSP + image domains constrained in `next.config.js`; Vercel Analytics + Speed Insights must stay wired; no platform DNS in this repo; no hardcoded SMTP creds; no UTF-8 emojis.

**Scale/Scope**: [Pages/docs/components touched by this feature, e.g., "1 new marketing page + 3 doc pages"]

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

<!-- Derived from .specify/memory/constitution.md. Check each box or note a justified deviation in Complexity Tracking. -->

- [ ] **Own What You Ship**: Change is human-reviewed; AI-generated copy/pricing/legal claims verified; `npm run build` passes locally before any push.
- [ ] **Testing (Documented Exception)**: `npm run build` + `npm run lint` pass and changed pages were manually rendered + link-checked. If the feature adds interactive logic (forms, calculators, gated content), tests are included for that logic.
- [ ] **No Dead Weight**: No orphaned components, MDX pages, routes, or image assets; every new doc page has a parent `_meta.json` entry; no untracked TODOs.
- [ ] **Respect the Plumbing**: Pages Router only (no `app/` dir); any new iframe/embed domain added to `next.config.js` CSP and any new remote `<Image>` host to image domains; Vercel Analytics + Speed Insights intact; no hardcoded SMTP creds.
- [ ] **DNS and Docs Boundaries**: No platform DNS records added here (Wix owns apex/www; deployment-infra owns `app.`/`api.`); customer docs stay in Nextra, no duplication of internal backend docs.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)
<!--
  Actual layout of agentic-ants-website. Add the concrete files this feature touches
  under the right directory; do not invent src/models or tests/ trees — this repo has neither.
-->

```text
pages/
├── index.tsx                 # Marketing home
├── cookies.tsx, privacy.tsx, terms.tsx   # Legal / static marketing pages
├── _app.tsx, _document.tsx, _meta.json   # Next/Nextra plumbing
├── sitemap.xml.tsx           # Dynamic sitemap
├── api/
│   └── contact.ts            # Nodemailer contact form (SMTP env vars)
└── docs/                     # Nextra docs (MDX)
    ├── index.mdx, _meta.json
    └── <section>/            # aigovernance, api-reference, getting-started, guides, etc.
        ├── *.mdx
        └── _meta.json        # sidebar ordering/labels — REQUIRED for new pages

src/
├── components/               # Marketing sections (Hero, Pricing, Features, ...) + components/ui/
├── config/                   # Site/config constants
├── data/                     # Static content data
├── hooks/                    # Custom React hooks
├── lib/                      # Helpers/utilities
├── types/                    # Shared TS types
└── index.css

theme.config.tsx              # Nextra theme (logo, footer, search)
next.config.js                # withNextra wrapper, CSP, image domains, asset caching
```

**Structure Decision**: Single Pages-Router Next.js app. Marketing surface is hand-rolled React under `pages/*.tsx` + `src/components/`; docs surface is Nextra MDX under `pages/docs/**` driven by `_meta.json`. State which files this feature adds/edits.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
