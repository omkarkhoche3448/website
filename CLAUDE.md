# agentic-ants-website — Claude Code orientation

Marketing site at `agenticants.ai` plus the Nextra-powered docs at `agenticants.ai/docs`. Next.js 14 (Pages Router) + Tailwind + Framer Motion + Nextra. Single Vercel deploy.

## Layout

```
pages/
  index.tsx, cookies.tsx, privacy.tsx, terms.tsx   Marketing pages.
  _app.tsx, _document.tsx, _meta.json              Nextra/Next plumbing.
  sitemap.xml.tsx                                  Dynamic sitemap.
  api/contact.ts                                   Nodemailer contact form.
  docs/                                            Nextra docs (MDX).
    index.mdx, _meta.json
    aigovernance/, api-reference/, batch-inference/,
    core-concepts/, getting-started/, guides/,
    integrations/, llmops/

src/
  components/    Marketing sections (Hero, Pricing, Features, etc.) + components/ui/.
  config/, data/, hooks/, lib/, types/, index.css
theme.config.tsx Nextra theme config (logo, footer, search, etc.).
next.config.js   withNextra wrapper, CSP, image domains, static-asset caching.
```

## Commands

```sh
npm install
npm run dev      # localhost:3000
npm run build
npm run start
npm run lint
```

No tests in this repo.

## Things to know

- **Pages Router only**, no `app/` directory. Adding one will collide with Nextra's MDX routing.
- **Two surfaces in one app**: marketing (`/`, `/cookies`, etc.) is hand-rolled React; docs (`/docs/**`) is Nextra-managed via `_meta.json` files inside each docs subdir. New doc pages need an entry in their parent `_meta.json` to appear in the sidebar.
- **Contact form** (`pages/api/contact.ts`) sends through nodemailer using SMTP creds from env. If contact submissions go silent in prod, check Vercel env vars first.
- **CSP** in `next.config.js` allows iframes only from `drive.google.com` and `youtube.com`. Add new embed domains there.
- **Image domains** allowed: `drive.google.com`, `img.youtube.com`. Other remote `<Image>` sources need `next.config.js` updates.
- **Vercel Analytics + Speed Insights** are wired in; don't strip them.
- **Deploy**: pushed to main → Vercel auto-deploys. No Makefile, no Helm, no AWS in this repo.
- **DNS** for `agenticants.ai` apex/www is managed in Wix (not Route53). The `app.` and `api.` subdomains used by the platform are managed in `agentic-ants-deployment-infra`. Do not put platform DNS records in this repo.

## Approval boundaries

Edits, builds, lint — fine. `git commit / git push`, Vercel env-var changes — ask first (a push triggers a prod deploy).

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
<!-- SPECKIT END -->
