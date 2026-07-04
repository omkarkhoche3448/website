# [PROJECT_NAME] Constitution
<!-- Marketing site + Nextra docs at agenticants.ai. Mirror the principle structure already
     ratified in .specify/memory/constitution.md. Keep the concise MUST/SHOULD style. No emojis. -->

> [One-line scope. Note the canonical cross-repo constitution lives in
>  agentic-ants-lf-fork/.specify/memory/constitution.md and that this doc adapts it for a
>  static, push-to-deploy Next.js + Nextra site.]

## Core Principles

### I. Own What You Ship
<!-- Push to main auto-deploys to prod via Vercel; no review gate between merge and live. -->
[State the MUST/SHOULD rules. Suggested:
 - MUST read and understand every change before merging, including AI-generated copy/components
 - MUST verify `npm run build` passes locally before pushing
 - MUST NOT merge AI-generated marketing copy without a human checking claims, pricing, legal accuracy]

### II. Testing — Documented Exception
<!-- No unit-test suite, and that is an accepted exception for static marketing + docs content. -->
[State the gate. Suggested:
 - MUST pass `npm run build` (catches MDX errors, broken imports, type errors)
 - MUST pass `npm run lint`
 - MUST manually verify rendered output for any changed page before merge
 - SHOULD check internal links and `_meta.json` sidebar entries resolve
 - Interactive logic (forms, calculators, gated content) MUST get tests — exception covers static content only]

### III. No Dead Weight
<!-- No orphaned components, MDX pages, routes, assets, or untracked TODOs. -->
[State the rules. Suggested:
 - MUST NOT leave unused components, orphaned MDX pages, or dead routes
 - New doc pages MUST have a parent `_meta.json` entry or they are invisible
 - MUST remove unused image assets and config entries]

### IV. Respect the Plumbing
<!-- Pages Router only; CSP/image-domain discipline; analytics intact; no hardcoded creds. -->
[State the rules. Suggested:
 - Pages Router only — MUST NOT add an `app/` directory (collides with Nextra MDX routing)
 - New iframe/embed domains go in the `next.config.js` CSP; new remote `<Image>` domains go in image config
 - Vercel Analytics + Speed Insights are wired in — MUST NOT strip them
 - Contact form depends on SMTP env vars in Vercel — MUST NOT hardcode credentials]

### V. DNS and Docs Boundaries
<!-- This repo owns content, not platform DNS; docs ownership is split by audience. -->
[State the rules. Suggested:
 - Apex/www DNS managed in Wix; `app.`/`api.` subdomains managed in agentic-ants-deployment-infra —
   MUST NOT put platform DNS records in this repo
 - Customer-facing docs live here (Nextra); internal engineering docs live in the backend repo's docs/ —
   link between them, do not duplicate]

## Governance
<!-- Approval boundaries + amendment process. -->
[State governance rules. Suggested:
 - Edits, builds, lint — no approval needed
 - `git commit`/`git push` (triggers prod deploy), Vercel env-var changes — require explicit approval
 - Amendments: PR + reviewer + rationale; semantic versioning of this document]

**Version**: [CONSTITUTION_VERSION] | **Ratified**: [RATIFICATION_DATE] | **Last Amended**: [LAST_AMENDED_DATE]
<!-- Example: Version: 1.0.0 | Ratified: 2026-06-03 | Last Amended: 2026-06-03 -->
