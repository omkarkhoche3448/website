# Agentic Ants Website Constitution

> The public marketing site + Nextra docs at `agenticants.ai`. The canonical cross-repo constitution lives in `agentic-ants-lf-fork/.specify/memory/constitution.md`. This document adapts the shared principles to a static, push-to-deploy Next.js + Nextra site.

## Core Principles

### I. Own What You Ship

This site is the public face of the company. Every push to `main` auto-deploys to Vercel — there is no review gate between merge and production.

- MUST read and understand every change before merging, including AI-generated copy and components
- MUST verify a production build (`npm run build`) passes locally before pushing
- MUST NOT merge AI-generated marketing copy without a human checking claims, pricing, and legal accuracy
- Rationale: a typo, broken link, or wrong price ships to customers instantly.

### II. Testing — Documented Exception

This repo has **no unit-test suite**, and that is acceptable for a static marketing + docs site. Test-First does not apply here in the unit-test sense. Instead, the quality gate is:

- MUST pass `npm run build` (catches MDX errors, broken imports, type errors)
- MUST pass `npm run lint`
- MUST manually verify rendered output for any changed page (marketing or docs) before merge
- SHOULD check internal links and `_meta.json` sidebar entries resolve
- SHOULD verify responsive layout for new marketing sections
- If interactive logic grows (forms, calculators, gated content), that logic MUST get tests — the exception covers static content, not application logic

### III. No Dead Weight

- MUST NOT leave unused components, orphaned MDX pages, or dead routes
- MUST NOT leave `// TODO` without a tracked ticket
- New doc pages MUST have a parent `_meta.json` entry or they are invisible — no orphan MDX files
- MUST remove unused image assets and config entries

### IV. Respect the Plumbing

- **Pages Router only** — MUST NOT add an `app/` directory (collides with Nextra MDX routing)
- New iframe/embed domains go in the `next.config.js` CSP; new remote `<Image>` domains go in image config — MUST NOT bypass CSP
- Vercel Analytics + Speed Insights are wired in — MUST NOT strip them
- Contact form depends on SMTP env vars in Vercel — MUST NOT hardcode credentials

### V. DNS and Docs Boundaries

- Apex/`www` DNS for `agenticants.ai` is managed in Wix; `app.`/`api.` subdomains are managed in `agentic-ants-deployment-infra`. MUST NOT put platform DNS records in this repo
- Customer-facing docs live here (Nextra). Internal engineering docs live in the backend repo's `docs/`. Link between them — do not duplicate

## Governance

- Edits, builds, lint — no approval needed
- `git commit`/`git push` (triggers prod deploy), Vercel env-var changes — require explicit approval
- Amendments: PR + reviewer + rationale. Semantic versioning of this document

**Version**: 1.0.0 | **Ratified**: 2026-06-03 | **Last Amended**: 2026-06-03
