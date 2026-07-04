# Docs vs Code Audit — AgenticAnts Platform

Generated from a 28-agent audit of the fork code (`agentic-ants-lf-fork`) against the website docs (`pages/docs`).

## Summary

- Features discovered: **206** (user-facing: **154**)
- Doc sections verified: **17**
- Issues: **140 high**, **61 medium**, **90 low** (total 291)
- Missing/weak docs: **7**

## Section verdicts

| Section | Pages | High | Med | Low |
|---|---|---|---|---|
| getting-started | 3 | 6 | 3 | 3 |
| core-concepts | 6 | 21 | 4 | 5 |
| observability | 7 | 0 | 0 | 3 |
| llmops-core | 10 | 24 | 1 | 5 |
| llmops-eval | 5 | 1 | 0 | 8 |
| gov-core | 9 | 8 | 4 | 5 |
| gov-aicost | 6 | 11 | 5 | 3 |
| gov-airesilient | 6 | 13 | 4 | 1 |
| gov-compliance | 6 | 5 | 8 | 2 |
| shadow-ai | 8 | 1 | 2 | 6 |
| finops | 6 | 1 | 5 | 9 |
| integrations-sdk | 11 | 4 | 4 | 12 |
| integrations-tools | 6 | 4 | 6 | 10 |
| dashboards-automation | 4 | 2 | 3 | 3 |
| administration | 9 | 2 | 4 | 8 |
| api-batch | 5 | 3 | 7 | 5 |
| guides | 7 | 34 | 1 | 2 |

## HIGH-severity issues

### getting-started

- **`quick-start`** — Option B: Full SDK > Step 5B/6B (JavaScript/TypeScript tabs)
  - Problem: The entire JS/TS Full SDK API is fabricated. The docs import AntsPlatformSpanProcessor from '@antsplatform/otel', and setAntsPlatformTracerProvider + startObservation from '@antsplatform/tracing', then use trace.startObservation(), trace.updateTrace(), generation via { asType: 'generation' }, and usageDetails. None of these package names or symbols exist. The real JS SDK is a single 'ants-platform' package exporting an AntsPlatform client class (new AntsPlatform({ publicKey, secretKey, host })) with methods startAsCurrentSpan(), createSpan(), createGeneration(), updateCurrentTrace(), and trace.end().
  - Evidence: Grep across the fork returns 0 hits for '@antsplatform/tracing', '@antsplatform/otel', 'AntsPlatformSpanProcessor', 'setAntsPlatformTracerProvider', and 'startObservation'. The real SDK shape is shown in web/src/features/public-api/components/QuickstartExamples.tsx (import { AntsPlatform } from "ants-platform"; new AntsPlatform({...})) and corroborated by the site's own pages/docs/integrations/js-sdk.mdx (client.startAsCurrentSpan, client.createSpan, client.createGeneration, client.updateCurrentTrace, trace.end()).
  - Fix: Replace the JS/TS Option B code with the real client API: import { AntsPlatform } from 'ants-platform'; const client = new AntsPlatform({ publicKey, secretKey, host }); use client.startAsCurrentSpan(), client.createSpan(), client.createGeneration(), client.updateCurrentTrace(), trace.end() — matching js-sdk.mdx.
- **`quick-start`** — Step 2 > 'Invite Team Members - Add team members by email and assign roles (Admin, Member, Viewer)'
  - Problem: The role names Admin, Member, Viewer do not exist. The platform's roles are OWNER, AI_STEWARD, AI_DEVELOPER, NONE.
  - Evidence: packages/shared/prisma/schema.prisma enum Role { OWNER AI_STEWARD AI_DEVELOPER NONE }; web/src/features/rbac/constants/orderedRoles.ts and organizationAccessRights.ts reference OWNER / AI_STEWARD / AI_DEVELOPER.
  - Fix: List the real roles: Owner, AI Steward, AI Developer (and None).
- **`authentication`** — Throughout > all TypeScript examples using 'import { AntsPlatformSpanProcessor } from "@antsplatform/otel"' / 'new AntsPlatformSpanProcessor({...})'
  - Problem: Every JS/TS auth example is built on the non-existent '@antsplatform/otel' package and AntsPlatformSpanProcessor class (env-vars usage, config files, AWS Secrets Manager, testAuth, etc.). The real JS auth path is 'import { AntsPlatform } from "ants-platform"' with new AntsPlatform({ publicKey, secretKey, baseUrl/host }).
  - Evidence: Grep across fork: 0 hits for '@antsplatform/otel' and 'AntsPlatformSpanProcessor'. Real client: web/src/features/public-api/components/QuickstartExamples.tsx and pages/docs/integrations/js-sdk.mdx (new AntsPlatform({...})).
  - Fix: Rewrite all JS/TS snippets to instantiate AntsPlatform from 'ants-platform' (Python AntsPlatform examples in this page are already correct).
- **`installation`** — Docker Installation > 'docker pull agenticants/collector:latest' with AGENTICANTS_API_KEY / AGENTICANTS_ENDPOINT
  - Problem: There is no AgenticAnts 'collector' Docker image, nor AGENTICANTS_API_KEY / AGENTICANTS_ENDPOINT env vars. Ingestion is via the hosted OTel endpoint (/api/public/otel/v1/traces) using pk-ap/sk-ap Basic auth, not a self-run collector container.
  - Evidence: Grep across fork: 0 hits for 'agenticants/collector', 'AGENTICANTS_API_KEY', 'AGENTICANTS_ENDPOINT'. Real ingestion route: web/src/pages/api/public/otel/v1/traces/index.ts; auth in web/src/features/public-api/server/apiAuth.ts (Basic).
  - Fix: Remove the Docker collector section, or replace with the real OTel exporter setup pointing at https://app.agenticants.ai/api/public/otel.
- **`installation`** — Framework Integrations > LlamaIndex / AutoGen / Haystack / Semantic Kernel
  - Problem: These integration packages are fabricated: 'pip install ants-platform[llamaindex]', '[autogen]', '[haystack]', '[semantic-kernel]', and the C# 'dotnet add package AgenticAnts.SemanticKernel'. No code backing exists. Only LangChain and CrewAI integrations are real.
  - Evidence: Grep across fork: 0 hits for llamaindex/autogen/haystack/semantic-kernel integration extras or AgenticAnts.SemanticKernel. Confirmed real: '@antsplatform/langchain' + ants_platform.langchain, and 'ants-platform[crewai]' + ants_platform.crewai (web/src/features/public-api/components/QuickstartExamples.tsx).
  - Fix: Remove LlamaIndex/AutoGen/Haystack/Semantic Kernel sections (or mark as planned). Document only LangChain and CrewAI integrations that exist.
- **`installation`** — Verify Installation (JS) and Import Errors (JS) > 'import { startObservation } from "@antsplatform/tracing"'
  - Problem: '@antsplatform/tracing' and the 'startObservation' export do not exist. Verification should import the real AntsPlatform client from 'ants-platform'.
  - Evidence: Grep across fork: 0 hits for '@antsplatform/tracing' / 'startObservation'. Real package 'ants-platform' exporting AntsPlatform (QuickstartExamples.tsx, js-sdk.mdx).
  - Fix: Use: import { AntsPlatform } from 'ants-platform'.

### core-concepts

- **`index`** — Credit System -> 'How Credits Work' table
  - Problem: The per-1000 tiered credit consumption model is fabricated. Docs claim: trace ingestion 1 credit/1000, span ingestion 0.1/1000, metric data point 0.05/1000, data storage 5 credits/GB-month, API request 0.5/1000. None of these rates exist.
  - Evidence: packages/shared/src/server/credit/creditTypes.ts (CREDIT_PLAN_CONFIG) and web/src/constants/billing.ts (CREDIT_RATES = {traces:1, observations:1, scores:1}). Real model: 1 trace=1 credit, 1 observation=1 credit, 1 score=1 credit. No storage/API/metric-datapoint credit charges and no per-1000 rates exist in code.
  - Fix: Replace the table with the actual model: traces, observations (spans/generations/events), and scores each cost 1 credit per unit. Remove storage-per-GB and API-request credit lines, which do not exist.
- **`index`** — Best Practices / Common Patterns code samples (ants.trace.create, mainTrace.span, trace.complete, trace.error)
  - Problem: The entire SDK surface shown (import not given here but used throughout) — ants.trace.create / span / complete / error — does not match the real SDK. The package, class, and method shape are fabricated.
  - Evidence: web/src/features/public-api/components/QuickstartExamples.tsx shows the real SDK is `ants-platform` (Python `from ants_platform import AntsPlatform`, JS `import { AntsPlatform } from "ants-platform"`), constructed with secret_key/public_key/host. No `@agenticants/sdk`, `AgenticAnts`, or `ants.trace.create()` exists anywhere in the fork.
  - Fix: Rewrite SDK examples using the real `ants-platform` package and AntsPlatform client, or point to /docs/integrations/{python-sdk,js-sdk}.
- **`ai-agents`** — Monitoring Agents with AgenticAnts -> 'import { AgenticAnts } from "@agenticants/sdk"' and 'from agenticants import AgenticAnts'
  - Problem: The SDK package names, class name, and constructor are fabricated. Docs use `@agenticants/sdk` / `from agenticants import AgenticAnts` with `new AgenticAnts({ apiKey })` / `AgenticAnts(api_key=...)`.
  - Evidence: web/src/features/public-api/components/QuickstartExamples.tsx: real Python package is `ants-platform` (`from ants_platform import AntsPlatform`, kwargs secret_key/public_key/host); real JS package is `ants-platform` (`import { AntsPlatform } from "ants-platform"`, opts secretKey/publicKey/baseUrl). No `@agenticants/sdk`, `agenticants` pip package, `AgenticAnts` class, or single `apiKey` option exists in the fork.
  - Fix: Use `pip install ants-platform` / `from ants_platform import AntsPlatform` and `npm install ants-platform` / `import { AntsPlatform } from "ants-platform"`; authenticate with public_key + secret_key + host.
- **`ai-agents`** — Basic Agent Monitoring / Multi-Step Agent Monitoring (ants.trace.create, trace.span, trace.complete, trace.error)
  - Problem: The trace/span method API (trace.create -> .span -> .complete/.error) is fabricated relative to the real ingestion model.
  - Evidence: Real ingestion uses event types trace-create / span-create / generation-create / observation-create (packages/shared/src/server/ingestion/types.ts). The SDK surface ants.trace.create/.complete/.error is not present anywhere in the fork.
  - Fix: Replace with real AntsPlatform SDK usage (see /docs/integrations) or framework integrations (LangChain callback, OpenAI drop-in, CrewAI listener).
- **`observability`** — Auto-Instrumentation -> 'from agenticants.integrations import langchain' / 'langchain.auto_instrument()'
  - Problem: The `agenticants.integrations.langchain` module and `langchain.auto_instrument()` function are fabricated. LangChain is integrated via the callback system, not a global auto_instrument call.
  - Evidence: web/src/features/public-api/components/QuickstartExamples.tsx (langchain tab): 'The integration uses the Langchain callback system to automatically capture detailed traces'; package is `ants-platform` (pip) / `@antsplatform/langchain` (npm). The only `auto-instrument` hits in the repo are Datadog dd-trace disables (recommendation-engine/src/index.ts, data-store-service/src/index.ts). No agenticants/ants_platform auto_instrument exists.
  - Fix: Document LangChain integration via the callback handler from ants-platform (Python) / @antsplatform/langchain (JS), not auto_instrument().
- **`observability`** — OpenTelemetry -> 'import { AgenticAntsExporter } from "@agenticants/opentelemetry"'
  - Problem: The `@agenticants/opentelemetry` package and `AgenticAntsExporter` class are fabricated. OTel ingestion is via OTLP HTTP endpoints, not a custom Node exporter package.
  - Evidence: Real OTel ingest endpoints: web/src/pages/api/public/otel/v1/{traces,metrics,logs}/index.ts (OTLP). No `@agenticants/opentelemetry` or `AgenticAntsExporter` anywhere in the fork.
  - Fix: Document configuring a standard OTLP exporter pointed at https://api.agenticants.ai/api/public/otel/v1/traces with Basic auth, instead of a fictional AgenticAntsExporter.
- **`observability`** — REST API -> 'curl https://api.agenticants.ai/v1/traces' and '.../v1/metrics' with 'Authorization: Bearer $API_KEY'
  - Problem: Wrong endpoint path and wrong/oversimplified auth. The public REST API lives under /api/public/, and full-scope access uses Basic auth with a public:secret key pair (Bearer is public-key-only limited scope).
  - Evidence: web/src/pages/api/public/traces/index.ts and metrics/index.ts (paths are /api/public/traces, /api/public/metrics). web/src/features/public-api/server/apiAuth.ts: 'Basic auth, full scope, needs secret key and public key'; Bearer is 'limited scope, only needs public key'. The metrics endpoint also takes a structured POST query (view/dimensions/metrics/filters), not GET with metric=/agent= query params.
  - Fix: Use https://api.agenticants.ai/api/public/traces with Basic auth (base64 of publicKey:secretKey); for metrics use the documented /api/public/metrics query object.
- **`observability`** — Querying Data -> Query Language (ants.traces.query) and Visualization (ants.dashboards.create) and Data Retention (ants.config.setRetention)
  - Problem: These SDK methods are fabricated. There is no ants.traces.query, ants.metrics.aggregate, ants.dashboards.create, or ants.config.setRetention in the SDK.
  - Evidence: No such methods in the fork. Dashboards are created via tRPC/UI (web/src/features/dashboard/server/dashboard-router.ts, web/src/pages/project/[projectId]/dashboards/new.tsx). Retention is set via tRPC (web/src/features/projects/server/projectsRouter.ts: `retention: z.number().int().gte(3).nullable()`) and the ConfigureRetention UI, not an SDK call.
  - Fix: Remove these SDK calls; document querying via the REST metrics/traces API and configuring dashboards/retention via the UI.
- **`observability`** — Data Retention -> hot/warm/cold tiers and per-resolution metric retention
  - Problem: Hot/warm/cold storage tiers and per-resolution metric retention (1m/1h/1d) are fabricated. Retention is a single per-project number of days.
  - Evidence: web/src/features/projects/server/projectsRouter.ts and ConfigureRetention.tsx: a single `retentionDays` value (0 = indefinite, else >= 3 days). grep for hot/warm/cold storage tiers returns nothing in the fork.
  - Fix: Describe retention as a single configurable retentionDays per project (minimum 3 days, or indefinite); remove the tiered storage and resolution-based retention examples.
- **`three-pillars`** — Pillar 1 (FinOps) -> ants.metrics.get_customer_costs, ants.budgets.create, ants.analytics.calculateROI
  - Problem: These SDK methods are fabricated. There is no budgets API, get_customer_costs method, or calculateROI method in the SDK.
  - Evidence: No such methods in the fork. Cost/FinOps is handled by backend services (trace-agent, recommendation-engine, finops-worker) and surfaced in the UI (web/src/features/finops, ai-command-center CostTab). No `ants.budgets`/`ants.analytics` SDK surface exists.
  - Fix: Remove these SDK snippets; reference the FinOps/AI Cost UI and recommendation engine instead.
- **`three-pillars`** — Pillar 2 (SRE) -> ants.metrics.get_performance, ants.alerts.create, ants.incidents.get / analyze_root_cause / find_similar
  - Problem: These SDK methods are fabricated. No alerts.create, incidents API, or analyze_root_cause/find_similar SDK exists.
  - Evidence: No such methods in the fork. grep for analyze_root_cause/find_similar/ants.incidents returns nothing. Alerting/notifications exist as features (web/src/features/notifications, automations) but not via this SDK shape.
  - Fix: Remove the fabricated SDK calls; document the real alerting/automation features and their UI/API.
- **`three-pillars`** — Pillar 3 (Governance) -> ants.guardrails.create, ants.compliance.generate/exportData, ants.roles.create + ants.users.assign_role, ants.audit.query
  - Problem: These SDK methods are fabricated. Guardrails are REST endpoints (not an SDK create), and there is no compliance-report SDK, no role-creation SDK, and no audit-query SDK.
  - Evidence: Guardrails are REST endpoints under web/src/pages/api/public/v1/guardrails/* (ml-check, otlp-ingest, audit-ingest, trace, agent-config, validate-key), not an `ants.guardrails.create()` SDK. Audit logs exist as a feature (web/src/features/audit-logs) but no `ants.audit.query()` SDK.
  - Fix: Document guardrails via the real REST API, and compliance/audit via the UI features; remove the fabricated SDK calls.
- **`three-pillars`** — Pillar 3 -> RBAC example: ants.roles.create({name:'data-scientist', permissions:['traces.read','metrics.read','dashboards.read','projects.list']})
  - Problem: Custom role creation with arbitrary permission strings is fabricated. Roles are a fixed enum, and permission/scope strings use the 'resource:action' format, not 'traces.read'/'metrics.read'/'projects.list'.
  - Evidence: packages/shared/prisma/schema.prisma: `enum Role { OWNER AI_STEWARD AI_DEVELOPER NONE }` (fixed). web/src/features/rbac/constants/projectAccessRights.ts: scopes are 'traces:delete', 'scores:CUD', 'dashboards:read', 'project:read' (colon, resource:action). There is no 'metrics:read' or 'projects:list' scope and no API to create custom named roles.
  - Fix: Document the fixed roles (OWNER, AI_STEWARD, AI_DEVELOPER) and the resource:action scopes assigned to each; remove the custom-role-creation example.
- **`credits`** — Credit Consumption table (trace 1/1000, span 0.1/1000, metric 0.05/1000, storage 5/GB, API 0.5/1000, evaluation 2/1000)
  - Problem: The entire per-1000 tiered consumption table is fabricated. The real model charges 1 credit per trace, 1 per observation, 1 per score (plus 1 per comparison trace and 1 per trace with a detection). There are no fractional per-1000 rates, no storage credits, no API-request credits, and no separate evaluation-run rate.
  - Evidence: web/src/constants/billing.ts CREDIT_RATES = {traces:1, observations:1, scores:1}; packages/shared/src/server/credit/creditTypes.ts CreditUsageDetails {traces, observations, scores, comparisonTraces (1/comparison), detections (1/trace with violation)}.
  - Fix: Replace with: 1 trace = 1 credit, 1 observation (span/generation/event) = 1 credit, 1 score = 1 credit (plus comparison traces and detections at 1 credit each).
- **`credits`** — Credit Allocation / Volume Discounts / Purchasing Credits ($5 per 1,000; tiers $5.00/$4.50/$4.00/$3.50)
  - Problem: Additional-credit pricing of $5 per 1,000 and the volume-discount ladder (10%/20%/30%) are fabricated. Overage is a flat $0.01 per credit with no volume tiers.
  - Evidence: packages/shared/src/server/credit/creditTypes.ts & web/src/constants/billing.ts: overageRate 0.01 // $0.01 per credit (no limit). No $5/1000, no per-1000 purchase packs, and no volume-discount tiers exist in the codebase.
  - Fix: State overage is billed at $0.01 per credit (pay-as-you-go, no tiers). Remove the $5/1,000 pricing and the volume-discount table unless a real credit-pack product is added.
- **`credits`** — Pro Plan pricing -> '$49/month' / '100,000 credits included'
  - Problem: Price is inconsistent with the user-facing checkout. The Stripe checkout for the Pro plan advertises $19/month (the $49 in the config constant is not the price shown to users). 100,000 included credits and 50,000 trial credits are correct.
  - Evidence: web/src/ee/features/billing/utils/stripeProducts.ts Pro checkout: price: "$19/month", description '100,000 credits included, 50,000 Free Credits — 30-Day Full Access, + $0.01 per credit for overages'. (web/src/constants/billing.ts has price:49, but the checkout shown to users is $19/month — internally inconsistent.)
  - Fix: Verify the true Pro price with billing; the checkout shows $19/month. Reconcile the doc and the $49 constant with the live Stripe product.
- **`credits`** — 'Scale plan' references (Credit Rollover 'Unused credits do not roll over (Scale plan)'; FAQ 'Start with the Scale plan')
  - Problem: There is no 'Scale plan'. The plans are Pro and Enterprise (plus legacy Hobby/Core/Team mapped to Pro/Enterprise) and a free Hobby tier.
  - Evidence: packages/shared/src/features/entitlements/plans.ts planLabels: cloud:hobby/core/team -> Pro/Enterprise, cloud:pro -> Pro, cloud:enterprise -> Enterprise. No 'Scale' plan exists.
  - Fix: Replace 'Scale plan' with 'Pro plan' (or the free Hobby tier for getting started).
- **`credits`** — SDK examples: ants.credits.getCurrentUsage / create_alert / getTrends / getTopConsumers / projectUsage / get_weekly_report / getOptimizations, ants.budgets.create, ants.config.set_retention
  - Problem: The ants.credits.* / ants.budgets.* / ants.config.set_retention SDK surface is fabricated. Credit usage is surfaced in the billing UI (and credit alerts are an internal monitoring feature), not via these SDK methods.
  - Evidence: Credit features live in web/src/ee/features/billing (CreditUsageTracker, CreditUsageBanner, useCreditMonitoring, usageAlertService) and worker/web routers, not an SDK. No ants.credits/ants.budgets/ants.config SDK methods exist in the fork.
  - Fix: Remove these SDK snippets; document credit monitoring/alerts via the Billing UI and the (real) usage alert service.
- **`tracing`** — Creating Traces -> 'import { AgenticAnts } from "@agenticants/sdk"' / 'from agenticants import AgenticAnts'
  - Problem: Fabricated SDK package, class, and constructor (single apiKey).
  - Evidence: web/src/features/public-api/components/QuickstartExamples.tsx: real packages `ants-platform` (Python and JS), class AntsPlatform, kwargs/opts secret_key/public_key/host (Python) and secretKey/publicKey/baseUrl (JS). No @agenticants/sdk or `agenticants` pip package exists.
  - Fix: Use ants-platform / AntsPlatform with public_key + secret_key + host.
- **`tracing`** — trace.create/.complete/.error and trace.span(...).end(...) API; Python 'with trace.span(...) as span: span.set_output(...)'
  - Problem: The trace/span object API (create/complete/error, span(...).end(), span.set_output) is fabricated relative to the real ingestion event model and SDK.
  - Evidence: Real ingestion event types: trace-create / span-create / generation-create / observation-create (packages/shared/src/server/ingestion/types.ts). No ants.trace.create()/.complete()/.error() SDK surface in the fork.
  - Fix: Replace with the real AntsPlatform SDK tracing API (see /docs/integrations) and/or framework integrations.
- **`tracing`** — Trace Context -> ants.trace.fromContext(...) and Correlation -> ants.trace.create({ parentTraceId: ... })
  - Problem: trace.getContext()/trace.fromContext() and a `parentTraceId` field on trace.create are fabricated. The public trace type has no parentTraceId field.
  - Evidence: web/src/features/public-api/types/traces.ts has no parentTraceId/parent field (grep returns nothing). No fromContext/getContext SDK in the fork. Parenting is at the observation level (observation-create with parent observation), not trace.parentTraceId.
  - Fix: Remove fromContext/parentTraceId examples; document trace/session linkage and observation parenting as actually implemented.

### llmops-core

- **`llmops`** — Quick Setup code block: `import { AgenticAnts } from '@agenticants/sdk'` and `ants.llmops.initialize(...)`
  - Problem: The `@agenticants/sdk` package and the `AgenticAnts` class with an `.llmops.initialize({ models, tracking })` method do not exist. No such SDK namespace or method is in the codebase.
  - Evidence: no code found for `@agenticants/sdk` or `ants.llmops.*`; grep across whole fork returns 0 hits for `ants.llmops`, `llmops.initialize`, `llmops.trace`
  - Fix: Replace with the real SDK setup (Python `langfuse`/JS `@langfuse`-style client used elsewhere in docs) or remove the fabricated quick-start. Point to /docs/integrations/python-sdk and js-sdk.
- **`llmops`** — Basic Model Monitoring: `with ants.llmops.trace("customer-support-query"):`
  - Problem: `ants.llmops.trace()` context manager is fabricated; the product has no such tracing API. Also claims AgenticAnts 'automatically tracks accuracy/quality metrics' which the platform does not auto-derive.
  - Evidence: no code found for `llmops.trace`; tracing is done via the observability SDK, not an `llmops` namespace
  - Fix: Use the actual tracing/decorator API from the real SDK and drop the auto 'quality metrics' claim.
- **`llmops/prompt-ops`** — Registering Prompts: `ants.llmops.promptRegistry.register({...})`
  - Problem: `promptRegistry.register` / `prompt_registry.create_version` are fabricated. The real product creates prompts via the Prompts UI/API; there is no `promptRegistry` SDK object, no `category`/`metadata.performance.accuracy` fields, and prompt versions are auto-numbered integers, not semver '1.2.0'.
  - Evidence: grep returns 0 hits for `promptRegistry`/`prompt_registry`; real versioning uses auto-incremented integer versions (web/src/features/prompts/server/routers/promptRouter.ts)
  - Fix: Rewrite using the real prompt API (create/version by label) and remove semver/category/performance-metadata fields the platform doesn't store.
- **`llmops/prompt-ops`** — `ants.llmops.createPromptTestSuite(...)`, `get_prompt_performance(...)`, `createPromptOptimizer(...)`, `create_prompt_ab_test(...)`
  - Problem: Entire prompt testing/optimization/A-B-testing SDK surface is invented. None of these methods or the returned metrics (accuracy, user_satisfaction, token reduction %) exist. The real comparison mechanism is dataset-based prompt experiments, not these methods.
  - Evidence: no code found for `createPromptTestSuite`, `createPromptOptimizer`, `create_prompt_ab_test`, `optimize_prompts`; grep 0 hits. Real feature: web/src/features/experiments (promptExperiments)
  - Fix: Replace with the real Experiments feature (run a prompt version against a dataset, score with evaluators) and remove the fabricated optimizer/test-suite/AB-test APIs.
- **`llmops/prompt-ops`** — `templateManager.createTemplate/createFromTemplate`, `prompt_generator.generate`
  - Problem: Template manager and dynamic prompt generator APIs are fabricated. Reusable templates in the product are just prompts with {{variables}}; there is no template-inheritance or context-aware generation API.
  - Evidence: no code found for `templateManager`, `createFromTemplate`, `prompt_generator`
  - Fix: Describe reusable prompts via {{variable}} placeholders (the real mechanism) and drop the template-manager/generator SDK.
- **`llmops/prompt-ops`** — `securityManager.createPromptGuardrails(...)`, `audit_prompts(...)`
  - Problem: Prompt-level guardrails (content_filter/pii_detection/bias_detection) and compliance audit (gdpr/ccpa/sox) APIs attached to prompts do not exist in the prompts feature.
  - Evidence: no code found for `createPromptGuardrails` or `audit_prompts`; PII/guardrails live in separate detector services unrelated to the prompt API
  - Fix: Remove or relocate; if guardrails exist as a distinct product area, link to that feature instead of inventing a prompt-attached API.
- **`llmops/prompt-ops`** — `getPromptAnalytics(...)`, `get_prompt_insights(...)`
  - Problem: Prompt analytics/insights SDK with recommendations is fabricated. The platform links prompts to traces for usage/latency/cost, but not via these named methods or fields.
  - Evidence: no code found for `getPromptAnalytics`/`get_prompt_insights`; real linkage is prompt↔trace metrics in observability
  - Fix: Reference the real prompt-to-trace metrics view instead of invented analytics methods.
- **`llmops/model-governance`** — `ants.llmops.governance.createApprovalWorkflow(...)`, `policy_manager.create_policy(...)`
  - Problem: Model approval workflows and policy-manager APIs are fabricated. No such governance SDK or multi-stage approval/policy engine exists.
  - Evidence: no code found for `createApprovalWorkflow`, `policy_manager`, `approval_workflow` (0 grep hits across web/src, packages, worker)
  - Fix: Remove fabricated governance SDK. If governance exists as a feature, document the real web/src/features/ai-governance and rbac capabilities.
- **`llmops/model-governance`** — `ants.llmops.rbac.createRole({...})` with permissions like `model:create`, `model:approve`, `prompt:create`
  - Problem: The RBAC SDK and these permission scope names are invented. Real RBAC scopes use a different naming/format (e.g. `promptProtectedLabels:CUD`, `promptExperiments:CUD`) and roles aren't created via this SDK.
  - Evidence: grep for `model:approve`/`model:create`/`prompt:create` returns 0 hits in packages/shared/src; real scopes seen in web/src/features/prompts/server/routers/promptRouter.ts
  - Fix: Document the real RBAC feature (web/src/features/rbac) and correct scope names; remove the fabricated `ants.llmops.rbac` SDK.
- **`llmops/model-governance`** — `compliance.createComplianceMonitor(...)`, `compliance_checker.check_model(...)`, `report_generator.generate(...)` (GDPR/SOX)
  - Problem: Compliance monitoring, model compliance checking, and compliance report-generation APIs are entirely fabricated, including GDPR/SOX scoring out of 100.
  - Evidence: no code found for `createComplianceMonitor`, `compliance_checker`, `report_generator`
  - Fix: Remove; do not claim automated GDPR/SOX compliance scoring that the product does not perform.
- **`llmops/model-governance`** — `audit.createAuditTrail(...)`, `riskManager.assessModelRisk(...)`, `qualityGates.createGate(...)`, `quality_monitor.setup(...)`
  - Problem: Audit-trail builder, risk assessment, quality gates, and continuous quality monitor APIs are all fabricated. There is no model-scoped audit/risk/quality-gate SDK. (An audit-logs feature exists but is unrelated to these APIs/fields.)
  - Evidence: no code found for `assessModelRisk`, `qualityGates`, `quality_monitor`; audit-logs feature exists at web/src/features/audit-logs but exposes none of these methods
  - Fix: Remove fabricated APIs; reference the real audit-logs feature only for what it actually does.
- **`llmops/model-lifecycle`** — `ants.llmops.evaluateModels(...)`, `model_registry.register(...)`, `createTestSuite(...)`
  - Problem: Model evaluation, a model registry that registers/versions deployable models, and automated model test suites are fabricated. The real `models` feature only stores model *definitions* for cost calculation (modelName, matchPattern, prices, tokenizer) — it does not register or deploy models.
  - Evidence: no code found for `evaluateModels`, `model_registry`, `createTestSuite`; real models feature: web/src/features/models/validation.ts (UpsertModelSchema: modelName, matchPattern, prices, tokenizerId)
  - Fix: Rewrite around the real models feature (cost/price definitions). Remove the registry/evaluation/test-suite SDK.
- **`llmops/model-lifecycle`** — `ants.llmops.deploy(...)`, `getModelMetrics(...)`, `schedule_retraining(...)`, `retireModel(...)`
  - Problem: Model deployment with traffic percentage, model metrics retrieval, retraining scheduling, and model retirement APIs are fabricated. The platform does not deploy, retrain, or host models — it observes calls to external providers.
  - Evidence: grep 0 hits for `deploy_model`/`deployModel`, `schedule_retraining`, `retireModel`
  - Fix: Remove the entire deploy/retrain/retire lifecycle SDK; the product is observability/ops over externally-hosted models, not a model-serving platform.
- **`llmops/model-lifecycle`** — `createABTest(...)`, `gradual_rollout(...)`, `get_model_lineage(...)`, `getModelRegistry(...)`
  - Problem: Model A/B testing, canary/gradual rollout, model lineage, and model-registry browsing APIs are fabricated.
  - Evidence: no code found for `createABTest`, `gradual_rollout`, `get_model_lineage`, `getModelRegistry`
  - Fix: Remove. If A/B-style comparison is needed, point to the real dataset-based Experiments feature (web/src/features/experiments).
- **`llmops/model-versioning`** — `versionManager.createVersion(...)`, `version_comparator.compare/get_history(...)`
  - Problem: Model version manager and comparator APIs (semver model versions with commitHash, branch, testResults) are fabricated. The product has no model version-control system; only prompt versions exist (auto-numbered integers).
  - Evidence: no code found for `versionManager`, `version_comparator`
  - Fix: Remove; if versioning is meant for prompts, document the real integer-versioned prompt labels instead.
- **`llmops/model-versioning`** — `pipelineManager.createPipeline(...)`, `testing_pipeline.configure/run(...)`
  - Problem: CI/CD pipeline and automated testing pipeline APIs for models are fabricated.
  - Evidence: no code found for `pipelineManager`, `testing_pipeline`
  - Fix: Remove fabricated CI/CD pipeline SDK.
- **`llmops/model-versioning`** — `deploymentManager.createBlueGreenDeployment/switchTraffic`, `canary_deployment.*`, `abTestManager.createABTest(...)`
  - Problem: Blue-green/canary/A-B deployment managers with traffic splitting are fabricated; the platform does not route or split model traffic.
  - Evidence: grep 0 hits for `blueGreenDeployment`, `canary_deployment`, `deploymentManager`
  - Fix: Remove all deployment-strategy APIs.
- **`llmops/model-versioning`** — `rollback_manager.configure/test_rollback`, `manualRollback.createPlan/execute`, `environment_manager.*`, `deploymentMonitor.*`
  - Problem: Rollback managers, environment manager/sync, and deployment monitor APIs are fabricated. Note: prompt rollback is real (move the production label), but model-deployment rollback as described does not exist.
  - Evidence: no code found for `rollback_manager`, `manualRollback`, `environment_manager`, `deploymentMonitor`; real rollback is label-based prompt rollback (web/src/features/prompts)
  - Fix: Remove model rollback/deployment APIs; keep only the real prompt label-based rollback, documented on the Prompts page.
- **`llmops/performance-optimization`** — `performanceAnalyzer.analyzeLatency(...)`, `latency_optimizer.optimize_prompts/optimize_model(...)`
  - Problem: Latency analyzer and latency/prompt/model optimizer APIs are fabricated, including breakdown buckets like 'model-inference/network-overhead' and 'max_accuracy_loss'.
  - Evidence: no code found for `performanceAnalyzer`, `latency_optimizer`, `optimize_prompts`
  - Fix: Remove. Latency is observable in traces, but there is no optimizer SDK; reframe around the real observability metrics.
- **`llmops/performance-optimization`** — `throughputOptimizer.configure(...)`, `batch_processor.configure/process_batch(...)`
  - Problem: Throughput optimizer (concurrency, auto-scaling, load balancing) and request-batching processor are fabricated; the platform does not proxy/scale/batch model requests.
  - Evidence: no code found for `throughputOptimizer`, `batch_processor`
  - Fix: Remove; these imply a serving/proxy layer the product does not provide.
- **`llmops/performance-optimization`** — `tokenAnalyzer.analyze(...)`, `token_optimizer.optimize_prompts/optimize_responses(...)`
  - Problem: Token analyzer and token optimizer APIs are fabricated, including 'target_reduction: 0.3 (30% token reduction)' guarantees.
  - Evidence: no code found for `tokenAnalyzer`, `token_optimizer`
  - Fix: Remove fabricated token optimizer; token usage is tracked for cost but not auto-optimized via these methods.
- **`llmops/performance-optimization`** — `cacheManager.configure/cache(...)`, `cache_monitor.get_stats/optimize(...)` (semantic-similarity caching)
  - Problem: Intelligent/semantic-similarity response caching, cache layers, TTLs, hit-rate monitoring APIs are fabricated. No caching layer for model responses exists in the product (the only cache is internal Redis caching of prompt definitions).
  - Evidence: no code found for `cacheManager`/`cache_monitor`; the only prompt cache is Redis caching of prompt records (web/src/features/prompts/README.md), unrelated to response caching
  - Fix: Remove the response-caching feature claims entirely.
- **`llmops/performance-optimization`** — `modelSelector.configure/selectModel(...)`, `load_balancer.configure/route(...)`
  - Problem: Dynamic model selection and cross-model load balancing/routing APIs are fabricated. The only `ModelSelector` in code is an unrelated dashboard chart popover for filtering charts by model.
  - Evidence: grep `modelSelector`/`load_balancer` only matches web/src/features/dashboard/components/ModelSelector.tsx (a chart filter popover), not a runtime router
  - Fix: Remove dynamic model selection/load balancing; clarify the only model selector is a dashboard chart filter.
- **`llmops/performance-optimization`** — `performanceMonitor.configure(...)`, `performance_insights.analyze_trends/get_recommendations(...)`
  - Problem: Performance monitor configuration and performance-insights/recommendations APIs are fabricated.
  - Evidence: no code found for `performanceMonitor`, `performance_insights`
  - Fix: Remove; reference real dashboards/observability metrics instead of invented monitoring/recommendation SDK.

### llmops-eval

- **`llmops/annotation`** — Step 3: Add Items to the Queue — "Automatically — configure filters to auto-populate queues based on criteria (e.g., low confidence scores, error traces)"
  - Problem: There is no working feature to auto-populate annotation queues from trace filters/criteria. Items are added manually (per-object or via batch-selecting traces). The automation system can only trigger on the Prompt event source, and its action enum is WEBHOOK/SLACK/PAGERDUTY only — "Annotation Queue" appears in the UI as a fallback label for an action type that is not in the real ActionTypeSchema enum (effectively a "coming soon" placeholder). Users would be actively misled into expecting filter-based auto-population.
  - Evidence: Items added manually: /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/annotation-queues/components/CreateNewAnnotationQueueItem.tsx:46-59 (annotationQueueItems.createMany). Trigger source is Prompt only: /Users/pratik/Desktop/coding/agentic-ants-lf-fork/packages/shared/src/domain/automations.ts:5-14 (TriggerEventSource.Prompt; TriggerEventSourceSchema = z.enum([Prompt])). Action enum lacks annotation queue: same file line 40 (ActionTypeSchema = z.enum(["WEBHOOK","SLACK","PAGERDUTY"])). No auto-populate/filter logic found in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/annotation-queues.
  - Fix: Remove the "Automatically — configure filters to auto-populate queues" bullet, or clearly mark it as not-yet-available. Document only the supported path: add items from the traces table (single or batch-selected) and add individual traces/observations/sessions to a queue.

### gov-core

- **`aigovernance`** — All code blocks: ants.governance.createPolicy / get_compliance_status / generateComplianceReport / collect_evidences / configureDriftDetection / get_drift_events
  - Problem: The entire `ants.governance.*` SDK namespace and every method shown (createPolicy, get_compliance_status, generateComplianceReport, collect_evidences, configureDriftDetection, get_drift_events) is fabricated. No such public SDK or API exists. The real SDK is `langfuse` (public API in fern/ covers traces, scores, datasets, prompts, etc.). Governance is a tRPC-backed internal UI feature (api.aiGovernance.*), not a customer-facing `ants.governance` SDK.
  - Evidence: grep for 'secops' and 'ants.governance' returns nothing in code; package name is 'langfuse' (package.json); fern/apis/*/definition has no governance/policy/compliance endpoints; governance is internal tRPC (web/src/features/ai-governance/server/router.ts)
  - Fix: Remove the fabricated SDK code blocks or replace with the real UI workflow (AI Governance pages) and the actual `langfuse` tracing SDK. Do not present governance/policy/drift configuration as a public SDK.
- **`aigovernance`** — Sections 4-7: ants.secops.getPIIDetections / create_guardrail / create_role / assign_role / create_incident / respond_to_incident; ants.trace.create
  - Problem: The `ants.secops.*` namespace is entirely fabricated — it appears nowhere in the codebase. PII/guardrails/RBAC/incidents are real features but configured via the UI (per-agent PiiPciConfig, fixed RBAC roles, PagerDuty integration), not via these methods. `ants.trace.create` is also not the real API (tracing is the `langfuse` SDK).
  - Evidence: no code found for 'secops' anywhere in /agentic-ants-lf-fork; guardrails are per-agent UI policy (web/src/features/pii-pci/components/PolicyConfigForm.tsx); RBAC is fixed-role (web/src/features/rbac/constants/projectAccessRights.ts)
  - Fix: Replace `ants.secops.*` examples with the real UI-driven configuration, or with the actual langfuse SDK for tracing.
- **`aigovernance/guardrails`** — Configure Guardrails code block: ants.secops.create_guardrail({...}) with rules/action redact|block|warn
  - Problem: `ants.secops.create_guardrail()` is fabricated — no `secops` SDK exists. Guardrails are configured per-agent in the UI (PiiPciConfig: enable PII/PCI/PHI/Ethics/Safety, set minConfidenceScore, choose redact vs block). The per-rule 'no_pii/no_toxic_content/no_financial_advice' with action redact/block/warn shape does not exist.
  - Evidence: no code found for 'secops' or 'create_guardrail'; real config in web/src/features/pii-pci/components/PolicyConfigForm.tsx (piiEnabled/pciEnabled/phiEnabled/ethicsBiasEnabled/safetyEnabled, minConfidenceScore 0-1, redact action)
  - Fix: Replace the SDK snippet with the real per-agent UI policy: toggle the 5 detection categories, set a minimum confidence threshold, and choose redact-vs-block; high-severity routing goes to PagerDuty via integration.
- **`aigovernance/pii-detection`** — PII Configuration code block: ants.secops.configure_pii({ redaction: { method: 'hash', preserve_format: True } })
  - Problem: `ants.secops.configure_pii()` is fabricated and the redaction model is wrong. Real redaction masks detected entities with 'x' characters; there is no 'hash' method and no 'preserve_format' option. Configuration is done per-agent in the UI, not via this SDK.
  - Evidence: no code found for 'secops'/'configure_pii'/'preserve_format'/redaction 'hash'; real behavior: 'Mask detected entities with "x"' (web/src/features/pii-pci/components/PolicyConfigForm.tsx:529-530)
  - Fix: Remove the SDK block. Describe the real per-agent policy: enable PII detection, pick PII labels, set a confidence threshold, and choose redact (mask with 'x') vs block.
- **`aigovernance/pii-detection`** — Automatic PII Detection code block: ants.trace.create({...}) auto-redacting inline
  - Problem: `ants.trace.create` is not the real API (tracing is the `langfuse` SDK), and PII detection is asynchronous (scheduled scan of traces / ingestion-time), not an inline auto-redact returned from a trace-create call as implied.
  - Evidence: package 'langfuse' tracing SDK; detection runs via pii-pci-scheduler / ingestion worker over RabbitMQ fanout (.context/features/ai-policy.md Architecture)
  - Fix: Use the real `langfuse` tracing SDK for instrumentation and describe PII detection as a governance scan over traces, not an inline trace-create transform.
- **`aigovernance/data-privacy`** — Data Encryption / Data Residency / Data Retention code blocks: ants.secops.configureEncryption / configure_residency / configureRetention
  - Problem: All three `ants.secops.*` methods are fabricated. There is no API to configure encryption algorithm/key-rotation, data residency region, or per-type retention. Encryption/TLS are platform-level (not user-configurable via SDK), residency is a deploy/cloud-region choice, and retention is a single project-level `retentionDays` value set in the UI — not the per-type {traces, logs, pii} object shown.
  - Evidence: no code found for 'secops'/'configureEncryption'/'configure_residency'/'configureRetention'/'AES-256-GCM'/'no_cross_border'; real retention is single project-level value via api.projects.setRetention (web/src/features/projects/components/ConfigureRetention.tsx); region is a cloud-region switch (web/src/features/auth/components/AuthCloudRegionSwitch.tsx)
  - Fix: Remove the fabricated SDK blocks. Document encryption/TLS as platform guarantees, residency as the cloud-region selection, and retention as the single project-level retention-days setting configured in project settings.
- **`aigovernance/rbac`** — Creating Roles code block: ants.secops.create_role({ name, permissions, resources })
  - Problem: `ants.secops.create_role()` is fabricated — there is no API to create custom roles with arbitrary permission strings. RBAC uses a fixed set of roles (OWNER, AI_STEWARD, AI_DEVELOPER, NONE) with predefined scope strings; you assign one of these roles, you do not define new ones.
  - Evidence: no code found for 'secops'/'create_role'; fixed roles in web/src/features/rbac/constants/projectAccessRights.ts and organizationAccessRights.ts; role labels 'AI Steward'/'AI Developer' (web/src/features/rbac/components/RoleSelectItem.tsx); env enum OWNER/AI_STEWARD/AI_DEVELOPER/NONE (web/src/env.mjs:67)
  - Fix: Replace with the real RBAC model: assign one of the built-in roles (Owner, AI Steward, AI Developer) at org/project level; permissions are predefined scopes, not user-created.
- **`aigovernance/rbac`** — Permission Levels table: Viewer / Developer / Admin roles
  - Problem: The roles Viewer, Developer, and Admin do not exist in this product. The actual roles are Owner, AI Steward, AI Developer, and None. Presenting Viewer/Developer/Admin misrepresents the role model users will see.
  - Evidence: web/src/features/rbac/constants/orderedRoles.ts and RoleSelectItem.tsx — roles are OWNER / AI_STEWARD / AI_DEVELOPER / NONE
  - Fix: Rewrite the table around the real roles: Owner (full admin), AI Steward (governance/approvals), AI Developer (read/dev access), None.

### gov-aicost

- **`index`** — Every code block: ants.finops.getCurrentCosts / get_costs / createBudget / calculate_roi / getCostBreakdown / estimate_cost / getTrends / create_alert / enableAnomalyDetection / generate_report / createCustomReport / get_weekly_summary / getOptimizations / configure_billing / enableUsageBilling
  - Problem: The entire `ants.finops.*` SDK surface documented on this page is fabricated. There is no `finops` SDK namespace and none of these methods exist in the platform. The real FinOps feature is a UI-driven model optimizer (baseline vs comparison model evaluation producing cost/latency recommendations), implemented as tRPC procedures in web/src/features/finops/server/router.ts (counts, availableAgents, modelRecommendations, getRecommendations, getModelComparisons, getBestRecommendation, etc.) — none of which are exposed as an SDK and none match the documented names.
  - Evidence: grep across /Users/pratik/Desktop/coding/agentic-ants-lf-fork for getCurrentCosts, createBudget, calculate_roi, get_costs, getCostBreakdown, estimate_cost, getTokenUsage, enableAnomalyDetection, configure_billing, enableUsageBilling returns no code found (the only `generate_report` hits are tool names inside recommendation-engine test trace fixtures). Real API surface: /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/finops/server/router.ts
  - Fix: Remove all fabricated SDK snippets. Document the actual feature: the AI Optimizer UI (creates an optimizer for a trace-name/'agent', selects a baseline model + comparison models, runs LLM-as-judge evaluation, and surfaces cost/latency-optimized recommendations with monthlySavings/annualSavings). Reference the real tRPC procedures rather than inventing an SDK.
- **`index`** — ### 3. Budget Management and ## Best Practices > Set Budgets (ants.finops.createBudget(...))
  - Problem: Budget creation/management as a feature does not exist. There is no Budget model in the Prisma schema, no createBudget endpoint, no spending-limit/threshold storage, and no auto-throttle. Only a PagerDuty alert enum value `BUDGET_EXCEEDED` exists, which is an alert type, not a budget CRUD feature.
  - Evidence: No `Budget` model in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/packages/shared/prisma/schema.prisma; no createBudget/spendingLimit code found. Only enum usage in packages/shared/src/server/services/PagerDutyService.ts and web/src/features/pagerduty/server/router.ts ('BUDGET_EXCEEDED').
  - Fix: Remove the budget-creation API claims. If budget-style alerting is intended, document the actual PagerDuty/automation alert types (COST_ANOMALY, COST_SPIKE, BUDGET_EXCEEDED) configured via automations, not an SDK createBudget call.
- **`index`** — ### 4. ROI Analytics (ants.finops.calculate_roi) and ## Reporting (generate_report/export/email, createCustomReport)
  - Problem: No ROI calculation engine and no report generation/export/email feature exist. 'ROI' appears only as a navigation group label ('ROI & Latency') and as a Stripe product line-item string; there is no calculate_roi, payback, cost_per_conversion, PDF export, or scheduled report capability anywhere.
  - Evidence: No code found for calculate_roi/payback/roiPercent/generate_report SDK. 'ROI' label only at /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/components/layouts/routes.tsx:56 (RouteGroup label) and web/src/ee/features/billing/utils/stripeProducts.ts:62 (product description string).
  - Fix: Remove ROI-calculation and report-generation code samples. Point users to the actual Cost Dashboard, Latency Dashboard, and Cost Performance Metrics pages under the 'ROI & Latency' nav section.
- **`index`** — ### 2. Response Caching (ants.cache.enable()) and Optimization Strategies
  - Problem: `ants.cache.enable()` and the implied automatic response-caching/cost-elimination feature do not exist in the platform.
  - Evidence: No code found for `ants.cache` anywhere in /Users/pratik/Desktop/coding/agentic-ants-lf-fork.
  - Fix: Remove the caching SDK example. If prompt caching is relevant, document it only if the underlying provider/model integration actually supports it; otherwise drop the claim.
- **`index`** — ## Integration with Billing > Connect to Stripe (configure_billing pass_through/markup) and Usage-Based Pricing (enableUsageBilling pricePerToken/minimumCharge)
  - Problem: Customer-facing usage-based billing, Stripe pass-through, markup, and per-token customer billing via FinOps are fabricated. The only Stripe integration is the platform's own subscription billing (web/src/ee/features/billing), which does not expose finops.configure_billing or enableUsageBilling and does not bill an organization's end customers based on AI usage.
  - Evidence: No code found for configure_billing / enableUsageBilling / pass_through / pricePerToken. Stripe billing lives at /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/ee/features/billing (platform's own subscriptions only).
  - Fix: Remove this entire billing-integration section; it describes a product capability that does not exist.
- **`cost-tracking`** — All code blocks: ants.finops.getCurrentCosts(), ants.finops.get_costs(group_by='customer_id'), ants.finops.getTrends(...)
  - Problem: These SDK methods are fabricated. There is no getCurrentCosts (today/month/hourlyRate), no get_costs grouped by customer_id with query_count/avg_cost, and no getTrends method. Cost attribution in the real product is by trace name ('agent') and computed via ClickHouse, not via a customer_id SDK grouping.
  - Evidence: No code found for getCurrentCosts/getTrends; get_costs does not exist. Real attribution query groups by trace name in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/finops/server/router.ts (availableAgents: avgCost/totalTokens per agentName).
  - Fix: Replace with the real surfaces: the Cost Dashboard, Cost Performance Metrics page, and the AI Optimizer's per-agent avgCost/totalTokens. Remove the SDK snippets or replace with the actual public tracing/metrics API if applicable.
- **`token-monitoring`** — Code block: const usage = await ants.finops.getTokenUsage({ period:'last_24h', groupBy:'model' }) returning usage.gpt4 / usage.gpt35 / usage.totalCost
  - Problem: ants.finops.getTokenUsage is fabricated, as are the response fields (gpt4, gpt35, totalCost). The platform tracks token usage via observations.usage_details and surfaces it in dashboard widgets, not via this SDK method.
  - Evidence: No code found for getTokenUsage. Real token usage comes from usage_details['total'] in ClickHouse (e.g. /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/finops/server/router.ts) and the ModelUsageChart widget.
  - Fix: Remove the SDK snippet; document token monitoring via the Model Usage / Cost Dashboard widgets, or the real metrics/public API if one is exposed.
- **`budgets`** — ## Creating Budgets: ants.finops.createBudget({ name, amount, period, alerts:[{at, notify:['slack','email','pagerduty']}] })
  - Problem: There is no budget feature in the product. No Budget Prisma model, no createBudget endpoint, no per-threshold alert config object, and no way to attach budgets to teams. The entire page documents a non-existent capability.
  - Evidence: No `Budget` model in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/packages/shared/prisma/schema.prisma; no createBudget code found. Closest real artifact is the 'BUDGET_EXCEEDED' PagerDuty alert enum (web/src/features/pagerduty/server/router.ts), which is not a budget object.
  - Fix: Either remove this page or rewrite it to document the actual cost-alert automations (COST_ANOMALY / COST_SPIKE / BUDGET_EXCEEDED routed to Slack/Email/PagerDuty via the automations feature).
- **`budgets`** — ## Budget Alerts: 'Warning at 70%', 'Critical at 90%', 'Auto-throttle at 100% (optional)'
  - Problem: These specific thresholds and an auto-throttle/spend-blocking mechanism are fabricated. No code enforces 70/90/100% budget thresholds and there is no auto-throttle feature that stops spend at 100% of a budget.
  - Evidence: No code found for budget threshold percentages or auto-throttle/spend-blocking in web/src/features.
  - Fix: Remove the threshold/auto-throttle claims; document only alerting that actually exists.
- **`roi-analytics`** — ## Calculate ROI: roi = ants.finops.calculate_roi(costs=5000, revenue=25000, period='month') -> roi.percentage, roi.payback_days
  - Problem: calculate_roi and its return fields (percentage, payback_days, cost_per_conversion) are fabricated. The platform has no ROI computation engine. 'ROI' exists only as a nav group label ('ROI & Latency') pointing at the AI Optimizer / Cost / Latency dashboards, and as a Stripe product description string.
  - Evidence: No code found for calculate_roi/payback/cost_per_conversion. 'ROI' label at /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/components/layouts/routes.tsx:56 and stripeProducts.ts:62 only.
  - Fix: Remove the calculate_roi snippet. Reframe the page around the actual cost/latency optimization the AI Optimizer provides (cost savings %, monthly/annual savings from model switching) rather than a revenue-based ROI calculator.
- **`optimization`** — ### 2. Response Caching: ants.cache.enable() // Second identical call: $0.00 (cached)
  - Problem: ants.cache.enable() and the implied built-in response-cache that zeroes out duplicate-call cost do not exist in the platform.
  - Evidence: No code found for `ants.cache` in /Users/pratik/Desktop/coding/agentic-ants-lf-fork.
  - Fix: Remove the caching SDK example or replace with a generic note that caching is an app-side optimization, not a platform feature.

### gov-airesilient

- **`index`** — Entire page — all code samples use `ants.sre.*`, `ants.traces.get`, `ants.trace.create`
  - Problem: The whole page is built around an `ants.sre` SDK namespace (get_metrics, createAlert, get_incidents, analyze_incident, createSLO, get_slo_status, findBottlenecks, get_performance_trends, getErrors, get_error_metrics, getUptime, configure_health_check, get_health_status, createLoadTest, create_dashboard, createRunbook, create_post_mortem, integrateWith, configure_export) plus an `ants.traces.get()` client. No such SDK or client exists. The product's real SDK is the Langfuse SDK (`from langfuse import Langfuse` / `new Langfuse({...})`).
  - Evidence: grep for `ants.sre` / `ants.trace` across the fork returns nothing; real client confirmed in .context/api/examples.md (Langfuse Python/JS) and packages/shared (LangfuseNotFoundError). createAlert/findBottlenecks/createRunbook/createLoadTest/get_incidents/analyze_incident: no code found.
  - Fix: Remove the fabricated `ants.sre.*` API surface. Document the real features only: Langfuse tracing SDK, dashboards/latency charts (p50/p75/p90/p95/p99), prompt-triggered automations with Slack/PagerDuty/Webhook actions, and the PagerDuty/ServiceNow integrations.
- **`index`** — Sections '3. Automated Alerting' and 'Best Practices > Monitor Proactively / Automate Response'
  - Problem: Claims you can create condition-based SLO alerts like `condition: 'error_rate > 5%'` / `p95_latency > 3000ms` with windows/severities, and automations triggered by metric thresholds (`trigger: 'high_error_rate'`, `restart_service`). The real automation engine only triggers on `prompt` events (created/updated/deleted) with filters; it has no metric-threshold conditions and no createAlert API.
  - Evidence: packages/shared/src/domain/automations.ts (TriggerEventSource = only 'prompt'; EventActionSchema = created/updated/deleted); web/src/features/automations/server/router.ts (eventSource/eventAction/filter); ActionTypeSchema = WEBHOOK|SLACK|PAGERDUTY only.
  - Fix: Describe the actual automation model: prompt-event triggers with filters and Slack/PagerDuty/Webhook actions. Remove error_rate/latency-threshold alert creation unless that capability is actually shipped.
- **`index`** — 'Service Level Objectives (SLOs)' — createSLO / get_slo_status / error budget
  - Problem: An entire SLO/error-budget subsystem (createSLO, get_slo_status, target/percentile/window, error budget remaining, healthy/at-risk/breached) is documented. No SLO or error-budget feature exists in the product.
  - Evidence: no code found for SLO/error-budget (grep 'SLO'/'errorBudget' only hits unrelated billing/org UI strings).
  - Fix: Remove the SLO/error-budget section, or mark as roadmap/not-yet-available.
- **`index`** — 'Availability Monitoring' (getUptime, configure_health_check, get_health_status) and 'Load Testing' (createLoadTest)
  - Problem: Uptime tracking, health-check configuration, health status, and load testing (`ants.sre.createLoadTest` with rps/rampUp/regions) are presented as product features. None exist.
  - Evidence: no code found for uptime/health_check/get_health_status/createLoadTest in web/src/features (the only 'uptime'/'availability' hits are shadow-ai device telemetry and cloud-status, unrelated).
  - Fix: Remove these sections; the platform does not provide uptime/health-check/load-testing for customer agents.
- **`index`** — 'Incident Management' / 'Incident Response' — get_incidents, analyze_incident, createRunbook, create_post_mortem; affected_users, MTBF/MTTR
  - Problem: Documents a generic incidents product with root-cause analysis, automated runbooks (scale/enable circuit_breaker), post-mortem generation/PDF export, and MTBF/MTTR/affected_users metrics. None of these exist. Incidents in the product exist only inside the PagerDuty/ServiceNow integrations, not as an `ants.sre` API.
  - Evidence: no code found for get_incidents/analyze_incident/runbook/post_mortem/mtbf/mttr; circuit_breaker/auto-scale/failover are not automation actions (grep in web/src/features/automations returns nothing). 'root_cause' only appears as a UI string in ai-governance/EvidenceCollectionPage.tsx.
  - Fix: Remove the fabricated incident/runbook/post-mortem APIs. If incident handling is documented, point to the real PagerDuty (web/src/features/pagerduty) and ServiceNow integrations.
- **`index`** — 'Custom Dashboards' — create_dashboard with widget types timeseries/gauge/counter/heatmap
  - Problem: Claims dashboards are created via `ants.sre.create_dashboard()` with widget types `timeseries`, `gauge`, `counter`, `heatmap`. Dashboards are actually created via the UI/tRPC (CreateDashboardInput = projectId/name/description), and the supported widget chart types are BigNumber, Histogram, HorizontalBar, VerticalBar, LineChartTimeSeries, Pie, PivotTable — there is no gauge/counter/heatmap widget.
  - Evidence: web/src/features/dashboard/server/dashboard-router.ts (createDashboard, CreateDashboardInput); web/src/features/widgets/chart-library/ (BigNumber, HistogramChart, HorizontalBarChart, VerticalBarChart, LineChartTimeSeries, PieChart, PivotTable).
  - Fix: Document dashboard creation via the UI and the real chart types; remove the fake create_dashboard SDK and gauge/counter/heatmap widget names.
- **`index`** — 'Performance Monitoring' / 'Metrics' — throughput (req/s), error_rate, success_rate
  - Problem: Code prints `metrics.throughput` (req/s), `metrics.error_rate`, `metrics.success_rate`. The metrics data model exposes count, observationsCount, scoresCount, latency, totalTokens, totalCost — there is no throughput, error_rate, or success_rate measure.
  - Evidence: web/src/features/query/dataModel.ts measures block (count/observationsCount/scoresCount/latency/totalTokens/totalCost); no 'throughput' anywhere in web/src/features.
  - Fix: Replace with real measures (count, latency, totalTokens, totalCost) queried via the public Metrics API (GET /api/public/metrics).
- **`tracing`** — 'Creating Traces' — `ants.trace.create({...})`
  - Problem: Shows trace creation via `ants.trace.create({ name, input, metadata })`. No `ants` SDK exists; tracing is done with the Langfuse SDK (`langfuse.trace()` / observations).
  - Evidence: no code found for `ants.trace`; real SDK is Langfuse (.context/api/examples.md: `from langfuse import Langfuse`, `new Langfuse({...})`).
  - Fix: Rewrite using the actual Langfuse SDK trace/observation API, or the public trace ingestion endpoint.
- **`metrics`** — 'Key Metrics' — `ants.sre.get_metrics(...)` with metrics.throughput / metrics.error_rate
  - Problem: Uses the non-existent `ants.sre.get_metrics()` and references throughput (req/s) and error_rate, which are not real measures in the metrics model.
  - Evidence: no code found for `ants.sre`; web/src/features/query/dataModel.ts measures are count/observationsCount/scoresCount/latency/totalTokens/totalCost (no throughput/error_rate).
  - Fix: Document the real public Metrics API (GET /api/public/metrics, query with views/measures) using count, latency, totalTokens, totalCost.
- **`alerting`** — 'Creating Alerts' — `ants.sre.createAlert({ condition: 'error_rate > 5%', window, severity, channels })`
  - Problem: Presents a metric-threshold alerting API that does not exist. The real automation engine triggers on prompt events (created/updated/deleted) with filters and sends Slack/PagerDuty/Webhook actions — there is no createAlert, no error_rate condition, no window/severity alert config.
  - Evidence: no code found for createAlert/ants.sre; packages/shared/src/domain/automations.ts (TriggerEventSource = 'prompt' only; ActionType = WEBHOOK|SLACK|PAGERDUTY); web/src/features/automations/server/router.ts.
  - Fix: Document the real automation flow (prompt-event triggers + filters + Slack/PagerDuty/Webhook actions), and the PagerDuty integration for paging.
- **`performance`** — 'Identifying Bottlenecks' — `ants.sre.findBottlenecks({ agent, threshold, period })`
  - Problem: Documents a `findBottlenecks` SDK method that does not exist (nor any `ants.sre` namespace).
  - Evidence: no code found for findBottlenecks / ants.sre.
  - Fix: Remove the fabricated API; point to the real latency dashboards/charts (web/src/features/dashboard) for slow-operation analysis.
- **`incident-response`** — 'Incident Management' — `ants.sre.get_incidents(status='open')` and `ants.sre.analyze_incident(id)`
  - Problem: Documents a generic incidents API with root-cause analysis. No such API/feature exists; incidents only exist within the PagerDuty/ServiceNow integrations.
  - Evidence: no code found for get_incidents/analyze_incident/ants.sre; PagerDuty incidents live in web/src/features/pagerduty/* and ServiceNow in web/src/features/servicenow/*.
  - Fix: Replace with the real PagerDuty/ServiceNow incident integrations and how to wire them via automation actions.
- **`incident-response`** — 'Automated Response' — Auto-scaling, Circuit breakers, Failover routing
  - Problem: Claims automated responses for auto-scaling, circuit breakers, and failover routing. These are not automation actions in the product (actions are limited to Webhook/Slack/PagerDuty).
  - Evidence: packages/shared/src/domain/automations.ts (ActionTypeSchema = WEBHOOK|SLACK|PAGERDUTY); no circuit_breaker/failover/auto-scale automation actions found in web/src/features/automations.
  - Fix: Remove these as product actions; describe Webhook actions a customer could use to call their own remediation, if applicable.

### gov-compliance

- **`framework-coverage`** — Coverage status table — Pass / Monitoring / Fail
  - Problem: The 'Pass / Monitoring / Fail' per-framework coverage status is fabricated. No such status labels exist anywhere in the framework-coverage code (or the risk dashboard). The Framework Coverage UI shows a coverage percentage and a shield icon with three tooltip states (fully compliant / partially compliant / no requirements completed), plus a per-control breakdown of Completed / In Progress (partial) / Not Assessed. There is no Pass/Monitoring/Fail rollup status.
  - Evidence: web/src/features/ai-governance/components/shared/FrameworkComplianceCard.tsx (status icon states: 'Fully compliant'/'Partially compliant'/'No requirements completed'; stats: Completed/In Progress/Not Assessed); grep for 'Pass'/'Fail'/'Monitoring' status labels returns no matches in ai-governance or risk-dashboard
  - Fix: Remove the Pass/Monitoring/Fail table. Describe the actual rollup: a coverage % per framework plus completed/partial/not-assessed control counts and compliant-agent count.
- **`audit-export`** — Generating a report → Scope it — 'Choose the date range, the frameworks, and the agents to include' (and frontmatter 'scoped by date range, framework, and agent')
  - Problem: There is no date-range scoping for exports. The Export tab scopes only by Format (PDF/Excel), Frameworks, Agents, and content toggles (Evidence Details, Attestations, Drift History). The Audit Trail tab filters by search/action/user — also no date range. A DATE_RANGE_OPTIONS constant exists but is never used anywhere in the feature.
  - Evidence: web/src/features/ai-governance/components/ExportAuditPage.tsx (export options: format, frameworks, agents, include toggles; audit filters: search/actionFilter/userFilter); web/src/features/ai-governance/validation/governance-schemas.ts GenerateExportInputSchema has no date range; DATE_RANGE_OPTIONS in constants.ts has zero usages
  - Fix: Remove date-range from the export scoping description. State exports are scoped by frameworks, agents, and content sections (evidence details, attestations, drift history).
- **`drift-alerts`** — Working the queue → 'Escalate (optional) — push the alert to Slack or Jira to mobilize the team.'
  - Problem: Drift-alert escalation does NOT support Slack or Jira. The only drift notification integrations are ServiceNow and PagerDuty. (Slack/Jira/Linear are used for evidence-collection assignment requests, a different flow.) Telling users to escalate drift via Slack/Jira is actively misleading.
  - Evidence: web/src/features/ai-governance/hooks/useDriftIntegrations.ts ('Drift alerts only support ServiceNow and PagerDuty'; queries pagerDuty + serviceNow status only); web/src/features/ai-governance/components/DriftNotificationButton.tsx (ChannelType = 'servicenow' | 'pagerduty'; POST /api/ai-governance/send-drift-notification with notifyServiceNow/notifyPagerDuty)
  - Fix: Change escalation channels to ServiceNow and PagerDuty.
- **`drift-alerts`** — Anatomy of a drift alert — 'SLA deadline — when it must be resolved'
  - Problem: Drift alerts have no SLA deadline field. The DriftAlert model/columns are: type, severity, description, declaredValue, observedValue, detectionMethod, detectedAt, resolvedAt, resolvedByUserId, resolutionNotes, notificationSentAt, notificationChannel, affectedEvidenceCategory, affectedEvidenceFields. There is no due/SLA/deadline field anywhere on drift alerts.
  - Evidence: web/src/features/ai-governance/types.ts DriftAlert interface (no SLA field); drift-detection-service.ts DriftAlertRow (no SLA); DriftAlertsTable.tsx columns: Type, Agent, Metric, Severity, Declared, Observed, Detected, Status, Integrations (no SLA)
  - Fix: Remove the SLA deadline from the alert anatomy.
- **`drift-alerts`** — Anatomy of a drift alert — 'Owner — who's accountable' and Working the queue step 2 'Assign an owner — make accountability explicit.'
  - Problem: Drift alerts have no owner/assignment field or 'assign owner' action. The only user association is resolvedByUserId, set when an alert is resolved. There is no way to assign an owner to an active drift alert.
  - Evidence: web/src/features/ai-governance/types.ts DriftAlert (only resolvedByUserId, no owner/assignee); drift-detection-service.ts resolveAlert sets resolvedByUserId only; no assign-owner mutation in router.ts; grep for owner-assignment in drift returns no matches
  - Fix: Remove the 'Owner' field and the 'Assign an owner' step. The only accountable user captured is whoever resolves the alert (resolution notes + resolver).

### shadow-ai

- **`registry-and-policy`** — Internal AI tools → 'Define how it's detected' — 'Desktop / CLI tools: the bundle IDs or executable names.'
  - Problem: Fabricated capability. Internal/Custom AI tools are domain/hostname-only. The create flow accepts only name, category, and web domains — there is no input for bundle IDs or executable names, and internal apps reach clients as a 'hostname-only entry'. A user trying to add an internal desktop/CLI tool by executable name will find no such option.
  - Evidence: web/src/features/shadow-ai/server/registryRouter.ts:45 — custom-app input schema is `domains: z.array(z.string()).min(1).max(20)` (plus name + category), no bundleId/executable fields; web/src/features/shadow-ai/components/CustomAppSheet.tsx (only Primary domain / Additional domains inputs); web/src/features/shadow-ai/components/settings/InternalAppsPanel.tsx:40 ('reaches the browser extension as a hostname-only entry'), :10 ('tracked by hostname'). No code found for bundle-id/executable-name internal-tool detection.
  - Fix: Remove the 'Desktop / CLI tools: bundle IDs or executable names' option. State that Internal AI Tools are detected by web domain/hostname only (browser-extension-tracked). If desktop/CLI internal detection is roadmap, label it as such.

### finops

- **`ai-optimizer`** — Callout: "Creating optimizer jobs requires the **Owner** or **AI Steward** role; AI Developers have read-only access."
  - Problem: Incorrect access claim. The optimizer-creation page and the saveDraft mutation are gated on the scope evalJob:CUD, and the AI_DEVELOPER role DOES have evalJob:CUD. So AI Developers can create optimizer jobs, not just read. This would actively mislead admins about who can create jobs.
  - Evidence: web/src/features/finops/pages/new-optimizer.tsx (scope: "evalJob:CUD"); web/src/features/finops/server/router.ts saveDraft (scope: "evalJob:CUD"); web/src/features/rbac/constants/projectAccessRights.ts AI_DEVELOPER block includes "evalJob:CUD" (line 221).
  - Fix: State that creating optimizer jobs requires the evalJob create permission, held by Owner, AI Steward, and AI Developer. (The AI Optimizer page itself is additionally gated by the finops-recommendations entitlement.)

### integrations-sdk

- **`integrations`** — Quick Start Examples + Migration Paths: `import { AgenticAnts } from '@agenticants/sdk'`, `new AgenticAnts({ apiKey })`, `ants.wrap(new OpenAI())`
  - Problem: The entire `@agenticants/sdk` / `AgenticAnts` SDK surface is fabricated. The real SDK is `ants-platform` with class `AntsPlatform`, authenticated with a public/secret key PAIR — not a single `apiKey`. There is no `AgenticAnts` class, no `@agenticants/sdk` package, and no `ants.wrap()` method anywhere in the platform. This directly contradicts the page's own java/python examples and the real onboarding code.
  - Evidence: No code found for `@agenticants/sdk`/`AgenticAnts`/`ants.wrap` anywhere in fork. Real SDK: web/src/features/public-api/components/QuickstartExamples.tsx:99-103 (`import { AntsPlatform } from 'ants-platform'`, `new AntsPlatform({secretKey, publicKey, baseUrl})`); key pair auth in packages/shared/src/server/auth/apiKeys.ts:19-20 (pk-ap-/sk-ap-)
  - Fix: Replace all `@agenticants/sdk` / `AgenticAnts` / `apiKey` / `ants.wrap()` examples with the real `ants-platform` / `AntsPlatform` SDK using `publicKey`+`secretKey`. For the OpenAI drop-in, use `from ants_platform.openai import openai` (Python) / `import OpenAI from "@antsplatform/openai"` (JS) as shown in QuickstartExamples.tsx:166,198.
- **`integrations`** — JavaScript with LangChain / Python with AutoGen / `from agenticants.integrations import langchain` / `langchain.auto_instrument()` / `autogen.instrument(ants)`
  - Problem: Fabricated integration APIs. `@agenticants/langchain`, `AgenticAntsCallbackHandler`, `agenticants.integrations.langchain.auto_instrument()`, and `agenticants.integrations.autogen.instrument()` do not exist. The real LangChain integration is `CallbackHandler` from `ants_platform.langchain` / `@antsplatform/langchain`. AutoGen is listed only as 'Coming Soon', so a working AutoGen instrument() example is doubly misleading.
  - Evidence: Real LangChain handler: web/src/features/public-api/components/QuickstartExamples.tsx:364 (`from ants_platform.langchain import CallbackHandler`), :383 (`import { CallbackHandler } from "@antsplatform/langchain"`). No code found for `agenticants.integrations`, `auto_instrument`, or `autogen.instrument`.
  - Fix: Use `CallbackHandler` from `ants_platform.langchain` (Python) / `@antsplatform/langchain` (JS) passed via `config={"callbacks": [...]}`. Remove the AutoGen instrumentation code example or mark it clearly as not-yet-available.
- **`integrations`** — Request an Integration: `ants integrations request --tool ...` and `curl ... POST /v1/integrations/requests`
  - Problem: Both the `ants integrations request` CLI command and the `POST https://api.agenticants.ai/v1/integrations/requests` endpoint are invented. No such CLI or API endpoint exists.
  - Evidence: No code found for `ants integrations`, `integrations/requests`, or an integration-request API route anywhere in fork.
  - Fix: Remove the fabricated CLI/API block; point users to Discord/GitHub (already linked in Integration Support) for integration requests.
- **`integrations/langchain`** — Installation + every code sample: `npm install @agenticants/sdk @agenticants/langchain`, `pip install agenticants[langchain]`, `AgenticAntsCallbackHandler`, `autoInstrument(ants)`, `langchain.auto_instrument(ants)`
  - Problem: The entire integration surface is fabricated. The packages `@agenticants/sdk`/`@agenticants/langchain` and the PyPI extra `agenticants[langchain]` do not exist, and there is no `AgenticAntsCallbackHandler`, `autoInstrument`, or `langchain.auto_instrument`. The real integration is `CallbackHandler` from `ants_platform.langchain` (Python, installed via `pip install ants-platform`) and `@antsplatform/langchain` (JS), attached via `config={"callbacks": [handler]}`.
  - Evidence: Real: web/src/features/public-api/components/QuickstartExamples.tsx:219 (`pip install ants-platform`), :364 (`from ants_platform.langchain import CallbackHandler`), :243 (`npm install @antsplatform/langchain`), :383 (`import { CallbackHandler } from "@antsplatform/langchain"`). No code found for `@agenticants/*`, `AgenticAntsCallbackHandler`, `auto_instrument`, or `autoInstrument`.
  - Fix: Rewrite the whole page around `CallbackHandler` from `ants_platform.langchain` / `@antsplatform/langchain` with `AntsPlatform(public_key, secret_key, host)` init and `callbacks=[handler]` usage. Remove the auto-instrument/autoInstrument helpers entirely (no such API).

### integrations-tools

- **`integrations/servicenow`** — "What it's used for" > "Automations — create a ServiceNow ticket when an automation fires" and Connecting step 3 "Select ServiceNow as the action when configuring an automation"
  - Problem: ServiceNow is NOT a supported automation action. The automation ActionTypeSchema is exactly ["WEBHOOK","SLACK","PAGERDUTY"] and the discriminated ActionConfig union contains only Webhook/Slack/PagerDuty configs. There is no ServiceNow action config. ServiceNow ticket/risk creation happens via governance/drift workflows, not the automations engine.
  - Evidence: packages/shared/src/domain/automations.ts (ActionTypeSchema = WEBHOOK|SLACK|PAGERDUTY; no ServiceNowActionConfigSchema); ServiceNow surfaced via web/src/features/ai-governance/components/DriftNotificationButton.tsx
  - Fix: Remove the automations bullet/step for ServiceNow. Describe it as creating incidents/risk records from governance and drift-remediation workflows (and CMDB sync), which is what the code supports.
- **`integrations/slack`** — Usage > Manual Notifications: import { AgenticAnts } from '@agenticants/sdk'; ants.slack.sendMessage(...)
  - Problem: Fabricated SDK. There is no '@agenticants/sdk' package and no slack.sendMessage SDK namespace anywhere in the repo. Slack messages are sent only via tRPC routes (slack.sendTestMessage / slack.sendRecommendation) and the worker webhook/automation path.
  - Evidence: no code found for @agenticants/sdk or ants.slack.sendMessage (grep across fork returns none); web/src/features/slack/server/router.ts
  - Fix: Remove the SDK example. Document sending via the in-app recommendation/test-message UI and automation actions instead.
- **`integrations/slack`** — Components: SlackChannelSelector and SlackTestButton (with import paths)
  - Problem: Wrong component names/paths. Actual components are ChannelSelector (web/src/features/slack/components/ChannelSelector.tsx) and SlackTestMessageButton (SlackTestMessageButton.tsx). 'SlackChannelSelector' and 'SlackTestButton' do not exist, so the documented imports fail.
  - Evidence: web/src/features/slack/components/ (ChannelSelector.tsx, SlackTestMessageButton.tsx, SlackConnectionCard.tsx, SlackConnectButton.tsx, SlackDisconnectButton.tsx, SlackThreadLink.tsx, SendSlackRecommendationDialog.tsx)
  - Fix: Rename to ChannelSelector and SlackTestMessageButton with correct paths; SlackConnectionCard is correct.
- **`integrations/slack`** — Configuration > Notification Preferences JSON ({ slack: { channels: {default,errors,prompts,costs}, filters: {minSeverity,includeEvents,excludeAgents} } })
  - Problem: This config schema is fabricated. No minSeverity/includeEvents/excludeAgents/per-event-channel config exists. Slack channels are stored per agent mapping (agentProjectMapping.slackChannelId) and per automation action (SlackActionConfig: channelId/channelName/messageTemplate).
  - Evidence: no code found for minSeverity/includeEvents/excludeAgents; packages/shared/src/domain/automations.ts SlackActionConfigSchema; prisma AgentProjectMapping.slackChannelId
  - Fix: Remove the invented JSON. Describe the real per-agent channel mapping and per-automation SlackActionConfig (channelId, channelName, optional messageTemplate).

### dashboards-automation

- **`index`** — frontmatter description + body: "trigger Slack, PagerDuty, ServiceNow, or webhook actions"
  - Problem: ServiceNow is listed as a selectable automation action alongside Slack/PagerDuty/Webhook. There is no ServiceNow automation action type. The action type enum only supports WEBHOOK, SLACK, PAGERDUTY, and no ServiceNow action handler exists.
  - Evidence: packages/shared/src/domain/automations.ts:40 (ActionTypeSchema = z.enum(["WEBHOOK","SLACK","PAGERDUTY"])); web/src/features/automations/components/actions/ActionHandlerRegistry.ts registers only WEBHOOK/SLACK/PAGERDUTY; no ServiceNowActionHandler/ServiceNowActionForm exists. ServiceNow exists only as a standalone integration (web/src/features/servicenow), not as an automation action.
  - Fix: Remove ServiceNow from the list of automation actions. The real automation actions are Webhook, Slack, and PagerDuty. ServiceNow is a separate integration (used for tickets from recommendations), not an automation action.
- **`automations`** — Action types table row "**ServiceNow** | Creates a ticket." and Steps: "Pick Webhook, Slack, PagerDuty, or ServiceNow"
  - Problem: ServiceNow is documented as a fourth automation action that creates a ticket, and the creation steps tell users to pick it. No ServiceNow automation action exists; users cannot select it. Only Webhook, Slack, and PagerDuty are valid automation actions.
  - Evidence: packages/shared/src/domain/automations.ts:40 (ActionTypeSchema enum has only WEBHOOK, SLACK, PAGERDUTY) and lines 81-131 define only Webhook/Slack/PagerDuty action config schemas; web/src/features/automations/components/actions/ActionHandlerRegistry.ts registers only those three; no ServiceNow action form/handler in web/src/features/automations/components/actions/.
  - Fix: Remove ServiceNow from the action-types table and from the 'Choose an action' step. List only Webhook, Slack, and PagerDuty as automation actions.

### administration

- **`data-exports`** — Destinations — "Google Cloud Storage (GCS)"
  - Problem: GCS is listed as a first-class export destination, but the blob-storage export integration does NOT support Google Cloud Storage. The supported destination enum is S3, S3_COMPATIBLE, and AZURE_BLOB_STORAGE only. The router code explicitly hard-codes GCS off.
  - Evidence: packages/shared/prisma/schema.prisma:1241-1246 `enum BlobStorageIntegrationType { S3 S3_COMPATIBLE AZURE_BLOB_STORAGE }`; web/src/features/blobstorage-integration/blobstorage-integration-router.ts:341 `useGoogleCloudStorage: false, // Not supported in blob storage integration`
  - Fix: Replace 'Google Cloud Storage (GCS)' with 'S3-compatible storage (e.g. MinIO; GCS via its S3-compatible endpoint)'. Destinations are: Amazon S3, S3-compatible storage, and Azure Blob Storage.
- **`data-exports`** — Formats — "Parquet — columnar, ideal for warehousing/analytics"
  - Problem: Parquet is presented as a supported export file format, but Parquet is not supported anywhere in the product. The file-type enum is JSON, CSV, JSONL only. The word 'parquet' has zero occurrences in the codebase.
  - Evidence: packages/shared/prisma/schema.prisma:1233-1238 `enum BlobStorageIntegrationFileType { JSON CSV JSONL }`; grep for parquet/Parquet/PARQUET across web/src, worker/src, packages/shared/src returns no matches
  - Fix: Remove Parquet. Supported formats are JSON, CSV (the default), and JSONL (newline-delimited JSON). The doc's 'NDJSON' corresponds to JSONL.

### api-batch

- **`api-reference`** — Base URL / Authentication: https://api.agenticants.ai/v1 and 'Authorization: Bearer ants_sk_your_api_key_here'
  - Problem: Fabricated base URL, API versioning, and auth scheme. The real public API is served under unversioned '/api/public/*' on the deployment's own host (self-hosted '<your-host>'), not 'api.agenticants.ai/v1'. Auth is HTTP Basic with a public key (username) + secret key (password), not a single 'Bearer ants_sk_...' token. There is no 'ants_sk_' key format.
  - Evidence: web/src/pages/api/public/* (e.g. traces/index.ts, spans.ts); web/src/features/public-api/server/apiAuth.ts:136 (Basic auth, publicKey/secretKey) and :233 (Bearer = public key only, 'scores' scope). Only guardrails uses /api/public/v1/. No code found for 'api.agenticants.ai', '/v1/traces', or 'ants_sk_'.
  - Fix: Document base path as '<your-host>/api/public', remove the '/v1' versioning, and replace Bearer 'ants_sk_' examples with Basic auth using public+secret key (matching the authentication.mdx page).
- **`api-reference`** — Endpoints: POST /v1/traces, GET /v1/traces/{id}, PATCH /v1/traces/{id}, POST /v1/traces/{id}/spans, PATCH /v1/spans/{id}, POST /v1/metrics/query, GET /v1/agents, GET /v1/agents/{id}/metrics, POST /v1/webhooks
  - Problem: Most endpoint paths, request/response shapes, and entire resource families are fabricated. The real trace creation is 'POST /api/public/traces' returning only '{ id }', not the rich object shown. Spans are created via 'POST /api/public/spans' (legacy) / ingestion, not '/v1/traces/{id}/spans'. There is no '/agents', '/metrics/query', or '/webhooks' REST surface in the public API.
  - Evidence: web/src/features/public-api/types/traces.ts:103-105 (PostTracesV1Response = { id }); web/src/pages/api/public/spans.ts (POST /api/public/spans 'Create Span (Legacy)'). No code found for /v1/agents, /v1/metrics/query, or /v1/webhooks public endpoints (only /api/public/metrics/{index,daily}.ts exist, with different shapes).
  - Fix: Replace with the actual public API endpoints and schemas from web/src/features/public-api/types (traces, observations, scores, sessions, metrics/daily, etc.). Drop the agents/webhooks/metrics-query sections or rewrite them against real routes.
- **`api-reference`** — Rate Limits table: 'Pro 1,000 req/min Burst 100' / 'Enterprise Custom'
  - Problem: Plan names and the 'Burst' concept are fabricated, and the single global limit is wrong. Limits are per-resource and per-plan (oss/self-hosted have no limit; cloud:hobby public-api = 30 req/min, ingestion = 1000/min; cloud:core/pro differ). There is no 'Pro'/'Enterprise' plan tier here and no burst parameter anywhere in the code.
  - Evidence: web/src/features/public-api/server/RateLimitService.ts:210-296 (plan/resource-based config: cloud:hobby public-api points:30/60s, ingestion 1000/60s). grep for 'burst'/'Burst' finds only an unrelated UI theme name.
  - Fix: Document per-resource limits per the actual plans (e.g. cloud hobby: public-api 30/min, ingestion 1000/min; self-hosted: unlimited). Remove the 'Burst' column and the Pro/Enterprise tier names unless they exist in the billing config.

### guides

- **`index`** — All code samples: `ants.trace.create(...)`, `trace.complete(...)`, `trace.error(...)`, `trace.span(...)`
  - Problem: The entire fluent SDK surface is fabricated. AgenticAnts is built on Langfuse and ships the Langfuse SDK. The real API is `langfuse.trace(name=..., metadata=...)` which returns a trace; observations are added via `.generation(...)`/`.span(...)`/`.score(...)` and data is sent with `langfuse.flush()`. There is no `ants.trace.create()`, no `.complete()` and no `.error()` method anywhere.
  - Evidence: /Users/pratik/Desktop/coding/agentic-ants-lf-fork/.context/api/examples.md (langfuse.trace / .generation / .span / .score / flush); no code found for `trace.create`/`trace.complete`/`trace.error` (0 grep hits across fork)
  - Fix: Rewrite all examples to use the Langfuse SDK: `from langfuse import Langfuse`; `trace = langfuse.trace(name=...)`; `trace.span(...)`/`trace.generation(...)`; `langfuse.flush()`. Remove `.complete()`/`.error()`.
- **`index`** — LangChain Guide: `import { AgenticAntsCallbackHandler } from '@agenticants/langchain'`
  - Problem: The package `@agenticants/langchain` and class `AgenticAntsCallbackHandler` do not exist. The real LangChain integration is the `langfuse-langchain` package's `CallbackHandler`.
  - Evidence: no code found for `@agenticants/langchain`/`AgenticAntsCallbackHandler` (0 grep hits); /Users/pratik/Desktop/coding/agentic-ants-lf-fork/.context/api/examples.md line 269 `import { CallbackHandler } from 'langfuse-langchain'`; packages/shared/package.json depends on `langfuse-langchain`
  - Fix: Use `import { CallbackHandler } from 'langfuse-langchain'` and `new CallbackHandler({ publicKey, secretKey })`.
- **`index`** — AutoGen Guide: `from agenticants.integrations import autogen; autogen.auto_instrument(ants)`
  - Problem: There is no `agenticants` Python package, no `agenticants.integrations` module, and no `auto_instrument` function. AutoGen is only referenced as a known framework name in the framework registry, not as an SDK auto-instrumentation integration.
  - Evidence: no code found for `agenticants.integrations`/`auto_instrument` (0 grep hits); AutoGen appears only as a registry framework key in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/__tests__/async/framework-repository.servertest.ts
  - Fix: Remove the fabricated auto-instrument call; document the supported integration path (Langfuse SDK / OpenTelemetry ingestion) instead.
- **`index`** — Python install: `pip install agenticants` / `from agenticants import AgenticAnts` (implied throughout)
  - Problem: No `agenticants` PyPI package or `AgenticAnts` Python client exists. Installation and import are fabricated.
  - Evidence: no code found for `pip install agenticants`/`AgenticAnts`; real install is `pip install langfuse` per /Users/pratik/Desktop/coding/agentic-ants-lf-fork/.context/api/examples.md line 11
  - Fix: Document `pip install langfuse` and `from langfuse import Langfuse`.
- **`first-agent`** — Step 1/2: `pip install agenticants` / `npm install @agenticants/sdk` / `new AgenticAnts({ apiKey })` / `AgenticAnts(api_key=...)`
  - Problem: The SDK packages `agenticants` (Python) and `@agenticants/sdk` (Node) do not exist, and the `AgenticAnts` client constructed with a single `api_key`/`apiKey` is fabricated. The real SDK is `langfuse`, initialized with `public_key` + `secret_key` (+ `host`/`baseUrl`), not a single API key.
  - Evidence: no code found for `@agenticants/sdk`/`agenticants` package or `AgenticAnts(api_key=...)`; real init in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/.context/api/examples.md lines 19-23 (`public_key`, `secret_key`, `host`) and 225-229 (`publicKey`, `secretKey`, `baseUrl`)
  - Fix: Use `pip install langfuse` / `npm install langfuse` and initialize with `publicKey`/`secretKey`/`baseUrl` (pk-lf-.../sk-lf-... keys).
- **`first-agent`** — Step 3: `langchain.auto_instrument(ants)` and `from agenticants.integrations import langchain`
  - Problem: No `agenticants.integrations.langchain` module and no `auto_instrument` exist. LangChain tracing is done via `langfuse-langchain`'s `CallbackHandler` passed to `callbacks=[...]`.
  - Evidence: no code found for `auto_instrument`; real integration /Users/pratik/Desktop/coding/agentic-ants-lf-fork/.context/api/examples.md lines 269-285
  - Fix: Replace with `from langfuse.callback import CallbackHandler` (Python) / `langfuse-langchain` (JS) and pass the handler in `callbacks`.
- **`first-agent`** — Node example: `import { AgenticAntsCallbackHandler } from '@agenticants/langchain'`
  - Problem: Fabricated package and class; real handler is `CallbackHandler` from `langfuse-langchain`.
  - Evidence: no code found; /Users/pratik/Desktop/coding/agentic-ants-lf-fork/.context/api/examples.md line 269
  - Fix: Use `import { CallbackHandler } from 'langfuse-langchain'`.
- **`first-agent`** — Step 6: `ants.alerts.create({ name, condition: 'error_rate > 5%', window, channels: ['email','slack'], severity })`
  - Problem: There is no SDK `alerts.create` method or alert-rule DSL like `error_rate > 5%`/`p95_latency > 3000ms`/`daily_cost > 100`. The platform does have PagerDuty incident integration with incident types (HIGH_ERROR_RATE, HIGH_LATENCY, COST_SPIKE, BUDGET_EXCEEDED), but it is configured server-side (tRPC/UI), not via this client API.
  - Evidence: no code found for `alerts.create`; real incident types in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/pagerduty/server/router.ts (HIGH_ERROR_RATE, HIGH_LATENCY, COST_SPIKE, BUDGET_EXCEEDED, etc.)
  - Fix: Remove the fabricated `ants.alerts.create` API; document the actual alerting/PagerDuty integration configured in the dashboard.
- **`first-agent`** — Step 7: `ants.metrics.get_agent_metrics(agent_name=..., period=...)` and `ants.metrics.getTrends(...)`
  - Problem: No SDK methods `metrics.get_agent_metrics` / `metrics.getTrends` exist. Per-agent metrics (latency P50/P95/P99, error rate, success rate, cost) are computed server-side from ClickHouse and shown in the AI Command Center UI; they are not exposed as these client calls.
  - Evidence: no code found for `get_agent_metrics`/`getTrends`; AI Command Center metrics surfaced via UI in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/ai-command-center/
  - Fix: Remove these client methods or point users to the AI Command Center dashboard / public metrics API if one exists.
- **`multi-agent`** — All examples: `ants.trace.create(...)`, `workflow_trace.span(...)`, `.complete(...)`, `.error(...)`
  - Problem: Same fabricated SDK as elsewhere. Real Langfuse SDK uses `langfuse.trace(...)` + `.span(...)`/`.generation(...)` and `langfuse.flush()`; there is no `trace.create`, `.complete`, or `.error`. The `with trace.span(...) as span: span.set_metadata(...)` context-manager pattern and the JS `workflowTrace.span(name, async (span) => ...)` callback form are not part of the real SDK.
  - Evidence: /Users/pratik/Desktop/coding/agentic-ants-lf-fork/.context/api/examples.md (real span/generation usage); no code found for `trace.create`/`trace.complete`
  - Fix: Rewrite using Langfuse trace/span/generation APIs and flush().
- **`multi-agent`** — Performance Monitoring: `ants.metrics.get_agent_metrics(...)`, `ants.metrics.getWorkflowMetrics(...)`, `ants.metrics.getSlowWorkflows(...)`
  - Problem: None of these SDK metrics methods exist. Agent/workflow performance is a server-side/UI capability (AI Command Center), not these client calls.
  - Evidence: no code found for `get_agent_metrics`/`getWorkflowMetrics`/`getSlowWorkflows`
  - Fix: Remove fabricated metrics SDK; reference the dashboard.
- **`multi-agent`** — Cost Attribution: `ants.finops.get_agent_costs(...)`, `ants.finops.getAgentCosts(...)`, `ants.finops.getOptimizations(...)`
  - Problem: No `ants.finops.*` SDK exists. FinOps/LLM-Optimizer (model comparison, cost recommendations) is a platform feature (recommendation-engine + web FinOps UI), not these client methods.
  - Evidence: no code found for `get_agent_costs`/`getOptimizations`; FinOps feature lives in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/finops and /recommendation-engine
  - Fix: Remove the `ants.finops` client API and document the FinOps dashboard / recommendation engine instead.
- **`multi-agent`** — Monitor Agent Health: `ants.sre.get_agent_health(agent)`; Troubleshooting: `ants.traces.query({...})`, `ants.traces.getSpans(...)`
  - Problem: No `ants.sre` namespace, no `get_agent_health`, no `traces.query`/`traces.getSpans` SDK methods exist.
  - Evidence: no code found for `ants.sre`/`get_agent_health`/`traces.query`
  - Fix: Remove fabricated SRE/traces client APIs.
- **`rag-system`** — All RAG examples: `ants.trace.create(...)` / `self.ants.trace.create(...)` with `.span()`, `.complete()`, `.error()`, `rag_trace.duration`, `span.duration`
  - Problem: Fabricated SDK. Real Langfuse SDK has no `trace.create`, `.complete`, `.error`, and spans/traces do not expose a synchronous `.duration` attribute usable mid-flight as shown. Use `langfuse.trace(...)`, `.span(...)`, `.generation(...)`, `langfuse.flush()`.
  - Evidence: /Users/pratik/Desktop/coding/agentic-ants-lf-fork/.context/api/examples.md; no code found for `trace.create`/`.complete`/`.error`
  - Fix: Rewrite with the Langfuse SDK; measure timing with explicit timestamps where needed.
- **`rag-system`** — Cost Optimization: `ants.finops.getRAGCosts(...)`, `ants.finops.getRAGOptimizations()`
  - Problem: No `finops.getRAGCosts` / `getRAGOptimizations` SDK methods exist.
  - Evidence: no code found for `getRAGCosts`/`getRAGOptimizations`
  - Fix: Remove fabricated RAG-specific FinOps client methods.
- **`rag-system`** — Performance Monitoring: `ants.metrics.get_rag_metrics(...)`, `ants.sre.findRAGBottlenecks(...)`
  - Problem: No `metrics.get_rag_metrics` and no `ants.sre.findRAGBottlenecks` SDK exist.
  - Evidence: no code found for `get_rag_metrics`/`findRAGBottlenecks`
  - Fix: Remove fabricated RAG metrics/SRE client methods.
- **`rag-system`** — Troubleshooting: `ants.traces.query({ name: 'vector-retrieval', ... })`
  - Problem: No `traces.query` SDK method exists; the `vector_db: 'pinecone'`/`model: 'gpt-4'` etc. are just user metadata values, but the query API used to retrieve them is fabricated.
  - Evidence: no code found for `traces.query`
  - Fix: Remove the fabricated query API or replace with the real public read API if one exists.
- **`cost-optimization`** — Cost Analysis: `ants.finops.get_cost_breakdown(...)`, `get_cost_trends(...)`, `getCostAttribution(...)`, `get_efficiency_metrics(...)`, `get_inefficient_operations(...)`
  - Problem: Entire `ants.finops` client surface is fabricated. FinOps exists as a platform/UI feature, not as these SDK methods returning cost-breakdown dicts.
  - Evidence: no code found for `get_cost_breakdown`/`getCostAttribution`/`get_efficiency_metrics`; FinOps lives in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/finops
  - Fix: Remove the fabricated FinOps client API; document the FinOps dashboard and any real cost-export endpoints.
- **`cost-optimization`** — Optimization: `ants.finops.get_model_analysis()`, `compare_models(...)`, `getPromptAnalysis()`, `applyPromptOptimization(...)`, `getRequestPatterns()`, `applyRequestOptimization(...)`
  - Problem: All these model/prompt/request optimization SDK methods are fabricated. The recommendation engine provides model comparison/cost recommendations as a backend service, not via these client calls.
  - Evidence: no code found for `get_model_analysis`/`compare_models`/`applyPromptOptimization`/`getRequestPatterns`; recommendation engine at /Users/pratik/Desktop/coding/agentic-ants-lf-fork/recommendation-engine
  - Fix: Remove fabricated optimization SDK; reference the LLM Optimizer/recommendation features in the product UI.
- **`cost-optimization`** — Caching: `ants.cache.configure(...)`, `ants.cache.configure_embedding_cache(...)`, `ants.cache.get_performance_metrics()`, plus `configure_auto_caching`
  - Problem: There is no `ants.cache` namespace or semantic-similarity response caching feature in the product. Fabricated.
  - Evidence: no code found for `ants.cache`/`configure_auto_caching`/semantic response cache
  - Fix: Remove the caching SDK section entirely.
- **`cost-optimization`** — Budget Management: `ants.finops.create_budget(...)`, `get_budgets()`; Alerts: `ants.alerts.create(...)`, `ants.alerts.getCostAlerts()`
  - Problem: No `finops.create_budget`/`get_budgets` and no `ants.alerts` SDK exist. A `BUDGET_EXCEEDED`/`COST_SPIKE`/`COST_ANOMALY` concept exists only inside the PagerDuty incident integration configured server-side, not via these client methods or the alert-condition DSL shown.
  - Evidence: no code found for `create_budget`/`alerts.create`; incident types in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/pagerduty/server/router.ts
  - Fix: Remove the fabricated budget/alert SDK; document the actual PagerDuty/automations configuration.
- **`cost-optimization`** — ROI/Business Impact: `ants.finops.calculate_roi(...)`, `get_roi_trends(...)`, `getBusinessImpact()`, `getBusinessMetrics()`
  - Problem: These ROI/business-impact SDK methods are fabricated; no such capability is exposed by the platform.
  - Evidence: no code found for `calculate_roi`/`getBusinessImpact`
  - Fix: Remove fabricated ROI client API.
- **`cost-optimization`** — Continuous Optimization: `ants.finops.configure_auto_model_selection(...)`, `configure_auto_prompt_optimization(...)`, `get_optimization_recommendations()`, `apply_optimization(...)`, `getActiveOptimizations()`
  - Problem: Automated optimization configuration SDK is fabricated end-to-end.
  - Evidence: no code found for `configure_auto_model_selection`/`apply_optimization`/`getActiveOptimizations`
  - Fix: Remove; replace with documentation of real recommendation-engine behavior if applicable.
- **`debugging`** — `ants.agents.get_status(...)`, `ants.agents.restart(...)`, `ants.agents.get_configuration(...)`, `ants.agents.get_dependencies(...)`
  - Problem: There is no `ants.agents` lifecycle SDK. AgenticAnts is an observability platform built on Langfuse; it does not host/run/restart user agents, so `agents.restart` etc. are fabricated and misleading.
  - Evidence: no code found for `agents.get_status`/`agents.restart`/`agents.get_dependencies`
  - Fix: Remove agent lifecycle SDK; clarify the platform observes traces, it does not run or restart agents.
- **`debugging`** — `ants.traces.query({...})`, `ants.traces.get(trace_id)`
  - Problem: No `traces.query`/`traces.get` SDK methods with this shape exist. Trace reads are not exposed via this client API.
  - Evidence: no code found for `traces.query`/`traces.get`
  - Fix: Remove or replace with the real public API for fetching traces if one exists.
- **`debugging`** — `ants.metrics.get_agent_metrics(...)`, `getErrorMetrics(...)`, `getErrorTypes(...)`, `getErrorSummary(...)`, `getErrorBreakdown(...)`, `get_performance_trends(...)`
  - Problem: All of these metrics SDK methods are fabricated.
  - Evidence: no code found for `get_agent_metrics`/`getErrorMetrics`/`getErrorBreakdown`
  - Fix: Remove fabricated metrics client API; reference AI Command Center dashboards.
- **`debugging`** — `ants.sre.find_bottlenecks(...)`, `ants.sre.get_resource_usage(...)`
  - Problem: No `ants.sre` namespace exists; bottleneck/resource-usage SDK methods are fabricated.
  - Evidence: no code found for `find_bottlenecks`/`get_resource_usage`/`ants.sre`
  - Fix: Remove fabricated SRE SDK.
- **`debugging`** — Automated Debugging: `ants.debugging.configureRules(...)`, `ants.debugging.checkRules(...)`
  - Problem: No `ants.debugging` namespace or debugging-rules engine exists. Fabricated.
  - Evidence: no code found for `ants.debugging`/`configureRules`
  - Fix: Remove the automated-debugging SDK section.
- **`production`** — Pre-Production: `ants.health.check()`, `ants.metrics.get_system_metrics()`, `ants.alerts.list()`, `ants.backup.check_status()`
  - Problem: These client namespaces/methods (`health`, `metrics.get_system_metrics`, `alerts.list`, `backup`) do not exist in the SDK. Fabricated.
  - Evidence: no code found for `ants.health`/`ants.backup`/`alerts.list`/`get_system_metrics`
  - Fix: Remove fabricated readiness SDK; document real health/observability tooling.
- **`production`** — Security/Compliance: `ants.security.validateApiKey()`, `checkEncryption()`, `checkAccessControls()`, `configure_encryption(...)`, `ants.compliance.checkStatus()`
  - Problem: No `ants.security`/`ants.compliance` SDK namespaces or these methods exist. Fabricated.
  - Evidence: no code found for `ants.security`/`ants.compliance`/`validateApiKey`/`configure_encryption`
  - Fix: Remove fabricated security/compliance SDK.
- **`production`** — Configuration: `ants.config.set_production_mode(...)`, `set_sampling_rate(...)`, `set_data_retention(...)`, `setLoadBalancing(...)`; `ants.scaling.*`; `ants.resilience.configureCircuitBreakers(...)`
  - Problem: No `ants.config`, `ants.scaling`, or `ants.resilience` SDK namespaces exist. Sampling/retention/load-balancing/auto-scaling/circuit-breakers are not configured through such a client. Fabricated.
  - Evidence: no code found for `ants.config`/`ants.scaling`/`ants.resilience`/`set_sampling_rate`
  - Fix: Remove fabricated config/scaling SDK; document Langfuse SDK sampling/flush options and infra-level scaling (Helm/KEDA) instead.
- **`production`** — Monitoring/Health: `ants.dashboards.create(...)`, `ants.health.configureHealthChecks(...)`, `ants.metrics.get_production_metrics()`, `ants.monitoring.configure(...)`
  - Problem: No `ants.dashboards`, `ants.health`, or `ants.monitoring` SDK exist; dashboards/health checks are not created via this client. Fabricated.
  - Evidence: no code found for `ants.dashboards`/`ants.monitoring`/`configureHealthChecks`
  - Fix: Remove fabricated monitoring/dashboard SDK; reference the AI Command Center and infra health checks.
- **`production`** — Incident Response: `ants.incidents.configure_detection_rules(...)`, `get(incident_id)`, `execute_response_workflow(...)`, `configureWorkflows(...)`, `analyze_root_cause(...)`, `generate_post_incident_report(...)`
  - Problem: No `ants.incidents` SDK exists. The platform has a PagerDuty incident integration (incident types HIGH_ERROR_RATE/HIGH_LATENCY/COST_SPIKE/BUDGET_EXCEEDED, severities) configured server-side via tRPC/UI, but none of these client methods or auto-remediation workflows exist.
  - Evidence: no code found for `ants.incidents`; real PagerDuty integration in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/pagerduty/server/router.ts and worker/src/queues/pagerDutyQueue.ts
  - Fix: Remove the fabricated incidents SDK; document the actual PagerDuty integration configured in the dashboard.
- **`production`** — Production-Ready Code: `self.ants.trace.create(...)`, `.complete()`, `.error()`, `trace.duration`
  - Problem: Same fabricated tracing SDK as the other guides.
  - Evidence: /Users/pratik/Desktop/coding/agentic-ants-lf-fork/.context/api/examples.md; no code found for `trace.create`/`.complete`
  - Fix: Use the Langfuse SDK (`langfuse.trace(...)`, `.span/.generation`, `flush()`).

## MEDIUM-severity issues

### getting-started

- **`quick-start`** — Step 6B (JS) > generation span uses 'usageDetails: { input, output, total }' and trace.updateTrace(...)
  - Problem: usageDetails as a generation parameter and updateTrace() as a trace method are part of the fabricated JS API. The documented JS SDK uses createGeneration({ inputTokens, outputTokens }) and updateCurrentTrace().
  - Evidence: pages/docs/integrations/js-sdk.mdx uses client.createGeneration({ inputTokens, outputTokens }) and client.updateCurrentTrace(); no 'usageDetails'/'updateTrace' trace-method appears in the product SDK surface.
  - Fix: Use createGeneration with inputTokens/outputTokens and updateCurrentTrace, consistent with the integrations docs.
- **`installation`** — Environment Setup > ANTS_PLATFORM_TIMEOUT / ANTS_PLATFORM_BATCH_SIZE / ANTS_PLATFORM_FLUSH_INTERVAL (and config-file batch/sampling/features blocks)
  - Problem: These env vars and the batch/sampling/features config keys have no backing in the product SDK config, which only reads ANTS_PLATFORM_PUBLIC_KEY / ANTS_PLATFORM_SECRET_KEY / ANTS_PLATFORM_HOST.
  - Evidence: QuickstartExamples.tsx emits only the three ANTS_PLATFORM_* vars; grep finds no ANTS_PLATFORM_TIMEOUT/BATCH_SIZE/FLUSH_INTERVAL/ENVIRONMENT in the fork.
  - Fix: Remove the unverified env vars / config keys, or document only those the SDK actually supports.
- **`installation`** — Install Specific Version > 'npm install ants-platform@1.0.11' and 'pip install ants-platform==3.3.8'
  - Problem: Specific pinned versions are presented as real. The platform's real version is 0.1.x (VERSION file ~0.1.63), and these SDK version numbers cannot be verified; 1.0.11 / 3.3.8 appear invented.
  - Evidence: fork VERSION ~0.1.x (CLAUDE.md notes real version in VERSION, currently 0.1.63); no evidence of ants-platform 1.0.11 / 3.3.8 anywhere in fork.
  - Fix: Use a placeholder like ants-platform@<version> or confirm published package versions before pinning.

### core-concepts

- **`index`** — Observability Model -> Query Layer (GraphQL API)
  - Problem: Claims a GraphQL API as a query layer output. No public AgenticAnts GraphQL API exists; the only GraphQL usage is calling Linear's third-party API.
  - Evidence: grep for graphql across web/src returns only web/src/features/linear/server/oauth-handlers.ts (calling Linear's GraphQL). Public API is REST under /api/public/ (web/src/pages/api/public/).
  - Fix: Remove GraphQL API from the query layer list; the public interfaces are the Dashboard UI and the REST public API.
- **`three-pillars`** — Pillar 3 -> 'Automatically detects PII ... Automatically redacted in storage' on trace.create
  - Problem: Implies automatic PII detection/redaction triggered simply by creating a trace via SDK. PII/PCI scanning is a separate guardrails/policy feature gated to Enterprise, not an automatic trace-create behavior.
  - Evidence: PII/PCI is an Enterprise feature (web/src/features/pii-pci; guardrails ml-check at web/src/pages/api/public/v1/guardrails/ml-check.ts; entitlements gate it). Stripe Enterprise plan lists 'PII / PCI / HIPAA scanning' (web/src/ee/features/billing/utils/stripeProducts.ts). Not automatic on every trace.create.
  - Fix: Clarify PII detection/redaction is an Enterprise guardrails/policy feature that must be configured, not automatic on trace creation.
- **`credits`** — Sampling config examples (new AgenticAnts({ sampling: { rate, strategy: 'head-based'/'tail-based', rules } }))
  - Problem: Client-side sampling config with head/tail strategy and per-condition rules is fabricated as an SDK option. The wrong SDK/class is also used (AgenticAnts).
  - Evidence: Ingestion sampling is server-side (packages/shared/src/server/ingestion/sampling.ts keyed on trace id); there is no client SDK 'sampling' option with head/tail rules. Real SDK is AntsPlatform (QuickstartExamples.tsx).
  - Fix: Remove the fabricated client sampling config or document the actual sampling mechanism.
- **`tracing`** — Sampling Strategies -> new AgenticAnts({ sampling: { strategy: 'head-based'/'tail-based', rate, rules } })
  - Problem: Client SDK sampling config (head/tail strategies, per-condition rules) is fabricated, and uses the wrong SDK class.
  - Evidence: Sampling is server-side keyed on trace id (packages/shared/src/server/ingestion/sampling.ts). No client SDK sampling option with these strategies/rules. Real SDK is AntsPlatform.
  - Fix: Remove or replace with the real sampling mechanism.

### llmops-core

- **`llmops`** — three critical pillars: AI Cost (FinOps), AI Resilient (SRE), AI Governance
  - Problem: Framed as a defined product capability; while finops/ai-governance features exist as modules, the 'three pillars' SDK-driven framing overstates an integrated 'LLMOps framework'. Borderline marketing but tied to fabricated APIs below.
  - Evidence: web/src/features/finops and web/src/features/ai-governance exist, but no unified 'llmops' framework/SDK
  - Fix: Keep conceptual pillars as prose but remove implication of a unified SDK; link to the real FinOps and AI Governance feature docs.

### gov-core

- **`aigovernance`** — Section 2 heading and frontmatter: 'California AI regulations' / 'CA_AI_ACT' / 'CA AI Act' (also in lifecycle table)
  - Problem: The product supports exactly three compliance frameworks: EU AI Act, NIST AI RMF, ISO 42001. There is no 'CA AI Act' / California framework in the system, so reports/evidence cannot be generated for it.
  - Evidence: web/src/features/ai-governance/constants.ts COMPLIANCE_FRAMEWORKS = {EU_AI_ACT, ISO_42001, NIST_AI_RMF}; risk-dashboard FRAMEWORK_FILTER_OPTIONS has the same three only
  - Fix: Remove CA_AI_ACT / 'California AI regulations' from the framework lists. List only EU AI Act, NIST AI RMF, ISO 42001 (GDPR/HIPAA/SOC2 may be mentioned as alignment context but are not selectable frameworks).
- **`aigovernance`** — Section 2: generateComplianceReport({...}) 'Compliance BOM (Bill of Materials) report'; openCVEs/transactionVolumes options; section 3 auto_quarantine/kill_switch
  - Problem: Compliance 'BOM / Bill of Materials' report, openCVEs/transactionVolumes evidence options, and drift response controls (auto_quarantine, auto_rollback, kill_switch) have no backing in code — they are invented parameters/features.
  - Evidence: no code found for 'Bill of Materials', 'BOM report', 'kill_switch', 'auto_quarantine', 'openCVEs', 'collect_evidences'
  - Fix: Drop these invented report types/options, or describe only what the AI Governance feature actually produces (drift alerts, framework coverage, evidence categories, report export).
- **`aigovernance/risk-dashboard`** — Drift alerts: 'Each alert carries a severity, the declared vs. observed values, the framework(s) it impacts, an SLA deadline, and an owner. From an alert you can escalate (Slack / Jira), assign an owner, and mark it resolved.'
  - Problem: Drift alerts do NOT have an 'SLA deadline' or an 'owner' field, and the available actions are not 'escalate (Slack/Jira), assign an owner'. The actual alert shows severity, drift type, agent, framework badges, declared/observed, detected time, and offers only 'View Risk' and 'View Profile' actions plus a resolve dialog (resolutionNotes only). SLA/owner/assign-owner/escalate-from-alert are fabricated.
  - Evidence: DriftAlert type (web/src/features/ai-governance/types.ts) has no slaDeadline/owner; ResolveDriftAlertInputSchema only takes resolutionNotes (web/src/features/ai-governance/validation/governance-schemas.ts:473); DriftAlertsPanel.tsx actions are 'View Risk'/'View Profile' only — no SLA/owner/escalate; grep for slaDeadline/assignOwner/escalate returns nothing in ai-governance
  - Fix: Remove 'an SLA deadline, and an owner' and the 'escalate (Slack / Jira), assign an owner' actions. State that an alert records severity, drift type, declared vs. observed, impacted framework(s), and detection time, and can be resolved with resolution notes (and that detections elsewhere route to Slack/Jira/PagerDuty via integrations).
- **`aigovernance/pii-detection`** — Supported PII Types list: 'IP addresses'
  - Problem: 'IP addresses' is not a supported PII detection label. The default PII labels are person, email, phone number, SSN, date of birth, address, driver license, passport number, medical record, health insurance id (credit card is a PCI label). IP address is absent.
  - Evidence: DEFAULT_PII_LABELS (web/src/features/pii-pci/server/router.ts:20-31) — no IP address; DEFAULT_PCI_LABELS for credit card
  - Fix: Remove 'IP addresses' (and note credit card is detected under PCI). Align the list with the actual default labels.

### gov-aicost

- **`index`** — ### 1. Model Selection (gpt-4 $0.03/1K vs gpt-3.5-turbo $0.002/1K, 'Savings: 93%')
  - Problem: Stated per-1K prices are presented as platform-returned values from estimate_cost, but estimate_cost does not exist. The numbers are also only loosely correct: gpt-4 input is $0.03/1K (output $0.06/1K) and gpt-3.5-turbo is $0.0005/1K input / $0.0015/1K output, not a flat $0.002.
  - Evidence: /Users/pratik/Desktop/coding/agentic-ants-lf-fork/worker/src/constants/default-model-prices.json (gpt-4 input 3e-05, output 6e-05; gpt-3.5-turbo input 5e-07, output 1.5e-06). No estimate_cost API found.
  - Fix: Drop the fictional estimate_cost call. If illustrating pricing, cite the actual prices table values and clarify input vs output pricing, and prefer current default models.
- **`cost-tracking`** — ## Cost Breakdown table (LLM API Calls 70-80%, Embeddings 10-15%, Storage 5-10%, Infrastructure 5-10%)
  - Problem: These cost-category percentages are invented illustrative figures with no backing breakdown in the product; the platform tracks LLM token cost via observations.total_cost and does not categorize spend into embeddings/storage/infrastructure buckets.
  - Evidence: No cost-category breakdown feature found; cost is summed from observations total_cost (e.g., /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web/src/features/finops/server/router.ts trace_costs SUM(total_cost)). No code found for embeddings/storage/infra cost categorization.
  - Fix: Mark the table as a generic industry illustration or remove it; the product does not produce this category breakdown.
- **`token-monitoring`** — ## Usage by Model table (GPT-4 $0.03, GPT-3.5 Turbo $0.002, Claude 3 $0.015 per 1K tokens)
  - Problem: Per-1K prices are stale/approximate and conflate input vs output. GPT-3.5 Turbo is $0.0005/1K input (not $0.002); 'Claude 3' is ambiguous (Opus input $0.015/1K, Sonnet $0.003/1K, Haiku $0.00025/1K). Presenting a single flat per-1K number is misleading.
  - Evidence: /Users/pratik/Desktop/coding/agentic-ants-lf-fork/worker/src/constants/default-model-prices.json: gpt-4 input 3e-05/output 6e-05; gpt-3.5-turbo input 5e-07/output 1.5e-06; claude-3-opus 1.5e-05 in; claude-3-sonnet 3e-06 in; claude-3-haiku 2.5e-07 in.
  - Fix: Use current model names and split input/output prices, or link to the live model-prices table instead of hardcoding approximate flat rates.
- **`roi-analytics`** — ## Business Metrics: 'Cost per conversion', 'Revenue per AI interaction', 'Customer lifetime value', 'Payback period'
  - Problem: None of these business/revenue metrics are tracked or computed by the platform; the product measures cost, token usage, latency, and eval scores, not revenue or CLV.
  - Evidence: No code found for cost_per_conversion / revenue per interaction / lifetime value / payback in /Users/pratik/Desktop/coding/agentic-ants-lf-fork web/src or packages.
  - Fix: Replace with the metrics the product actually surfaces: avgCost, monthly/annual savings, p95 latency, eval/quality scores from the optimizer (FinOpsModelComparison).
- **`optimization`** — ### 4. Smart Sampling: ants.trace.create(...) gated by should_trace(request)
  - Problem: The `ants.trace.create` SDK call shown is not verifiable against this codebase (no `ants.trace.create` reference found). Sampling does exist at ingestion level but is configured server-side (isTraceIdInSample), not via this client snippet.
  - Evidence: No code found for ants.trace.create here; ingestion sampling lives at /Users/pratik/Desktop/coding/agentic-ants-lf-fork/packages/shared/src/server/ingestion/sampling.ts (isTraceIdInSample).
  - Fix: Reference the actual ingestion sampling configuration rather than an unverified client-side trace.create gating example, or clearly mark it as generic SDK pseudocode.

### gov-airesilient

- **`index`** — 'Integration with Tools' — PagerDuty (integrateWith) and Grafana/Prometheus (configure_export)
  - Problem: PagerDuty is shown configured via `ants.sre.integrateWith('pagerduty', {apiKey, serviceId, escalationPolicy})` — wrong mechanism (it is connected via Settings UI / OAuth+API key and used as an automation action). Grafana/Prometheus metric export via `ants.sre.configure_export` is fabricated; Prometheus/Grafana appear only in internal infra/self-monitoring docs, not as a customer metrics-export feature.
  - Evidence: PagerDuty real: web/src/features/pagerduty/* and packages/shared/src/server/services/PagerDutyService.ts. configure_export / customer Grafana export: no code found (grafana/prometheus hits are infra docs under docs/K8_EKS_Doc, observability-architecture, etc.).
  - Fix: Document PagerDuty connection via Settings + PagerDuty automation action. Remove the Grafana/Prometheus export SDK unless a real export endpoint exists.
- **`index`** — '1. End-to-End Tracing' — `ants.traces.get('trace_abc123')` returning .duration/.spans
  - Problem: Trace retrieval is shown via a non-existent `ants.traces.get()` client. Traces are fetched via the public API GET /api/public/traces/{traceId} or the Langfuse SDK.
  - Evidence: web/src/pages/api/public/traces/[traceId].ts (real endpoint); no `ants.traces` client found.
  - Fix: Use the real trace fetch: GET /api/public/traces/{traceId} or the Langfuse SDK get-trace method.
- **`metrics`** — 'Performance Tracking' — Throughput, Error rates, Success rates listed as monitored metrics
  - Problem: Lists Throughput, Error rates, and Success rates as available metrics. Only latency percentiles, counts, token/cost are actually available; there is no throughput or error/success-rate metric.
  - Evidence: web/src/features/query/dataModel.ts (measures); web/src/features/dashboard/components/LatencyTables.tsx (p50/p90/p95/p99).
  - Fix: Limit the list to real metrics: latency percentiles (p50/p75/p90/p95/p99), trace/observation counts, token usage, and cost.
- **`alerting`** — 'Alert Types' — Performance/Error rate/Budget/Security alerts
  - Problem: Lists performance (latency/throughput), error-rate, budget, and security alert types as if metric-threshold alerting exists. None of these alert types are backed by the automation engine.
  - Evidence: packages/shared/src/domain/automations.ts; no throughput/error_rate measures in web/src/features/query/dataModel.ts.
  - Fix: Remove or rescope to the actual notification channels and prompt-event automations that the platform supports.

### gov-compliance

- **`index`** — Forms of evidence table — 'Runtime-Derived | Automatically computed from your trace data (e.g. latency-SLA adherence)'
  - Problem: The 'latency-SLA adherence' example of a runtime-derived field is fabricated. The runtime-derived/auto-computed metrics are PII detection, PCI processing, output filtering, abuse monitoring, safety detection (prompt injection/jailbreak), bias monitoring, and error rate. There is no latency-SLA runtime-derived computation. Latency exists only as a selectable declarative performance-metric option in the evidence form, not as an auto-computed field.
  - Evidence: web/src/features/ai-governance/server/services/runtime-validation-service.ts (buildMetrics: pii, pci, output-filter, abuse, safety, bias, error-rate — no latency); latency only appears in web/src/features/ai-governance/components/EvidenceCollectionPage.tsx PERFORMANCE_METRICS dropdown
  - Fix: Replace the example with a real runtime-derived field, e.g. 'PII detection rate vs. declared' or 'output-filtering violation rate', or just say 'detection rates computed from trace data'.
- **`evidence-collection`** — Forms of evidence table — 'Runtime-Derived | Fields computed automatically from your trace data (e.g. latency-SLA adherence)'
  - Problem: Same fabricated 'latency-SLA adherence' runtime-derived example as the index page. Runtime-derived fields are the detection metrics (PII/PCI/output-filtering/abuse/safety/bias/error-rate), not latency-SLA adherence.
  - Evidence: web/src/features/ai-governance/server/services/runtime-validation-service.ts buildMetrics (no latency metric)
  - Fix: Use a real runtime-derived example such as 'observed PII detection rate vs. declared'.
- **`requests`** — Available Requests (Developer) — 'Each request shows the agent, the frameworks required, the deadline, and current coverage.'
  - Problem: Two of these columns do not exist. The Available Requests table columns are: Agent Name, Status, Requested By, Notification (method), Created, Actions. There is no 'frameworks required', no 'deadline/due date', and no 'current coverage' shown. No dueDate/deadline field exists on the request at all (the dueDate field on the EvidenceAssignmentRequest TS interface is dead/unused — not in the create schema or repository).
  - Evidence: web/src/features/ai-governance/components/AvailableRequestsPage.tsx (TableHead: Agent Name, Status, Requested By, Notification, Created, Actions); getAvailableRequests return shape in workflow-request-service.ts has no frameworks/deadline/coverage; grep dueDate/deadline in validation schemas returns no matches
  - Fix: Describe the real columns: agent, status (New/Changes Requested/Accepted), requested-by, notification method, and created time. Remove 'frameworks required', 'deadline', and 'current coverage'.
- **`requests`** — My Requests (Steward) — 'Each entry shows the submitter, submission date, coverage %, and per-framework status.'
  - Problem: The My Requests table does not show coverage % or per-framework status. Its columns are: Agent Name, Developer, Request Method, Evidence Status, Date, Actions.
  - Evidence: web/src/features/ai-governance/components/MyRequestsPage.tsx TableHead columns: Agent Name, Developer, Request Method, Evidence Status, Date, Actions
  - Fix: List the real columns (agent, developer, request method, evidence status, date). Remove the coverage % and per-framework status claims.
- **`audit-export`** — Pick the report and format — 'Select the report type (evidence snapshot, framework coverage, or audit trail)'
  - Problem: There is no 'report type' selector with three choices. A single unified compliance report is generated; its contents are controlled by independent toggles (Evidence Details, Attestations, Drift History) — framework coverage and the executive/risk summary are always included. The 'audit trail' is a separate on-screen tab (paginated activity log), not an exportable report type/format you select.
  - Evidence: web/src/features/ai-governance/components/ExportAuditPage.tsx (single Export Report button; content toggles includeEvidence/includeAttestations/includeDriftHistory; Audit Trail is a separate Tab, not an export type); web/src/features/ai-governance/server/services/compliance-report-generator.ts always emits summary + framework overview + agent sections
  - Fix: Describe it as one compliance report with selectable content sections (evidence details, attestations, drift history) plus always-included framework coverage; describe the Audit Trail as a separate viewable tab.
- **`audit-export`** — What you can export → Audit trail — '...drift detected and resolved...'
  - Problem: The governance Audit Trail does not include drift events. The audit log is filtered to resourceTypes governanceProfile, governanceEvidence, governanceRequest only — driftAlert is excluded. Tracked actions are profile created/updated/deleted, risk level changed, evidence updated, attestation created/deleted, request created/updated, and report exported. Drift detection/resolution does not surface in this audit trail.
  - Evidence: web/src/features/ai-governance/server/services/governance-profile-service.ts GOVERNANCE_RESOURCE_TYPES = ['governanceProfile','governanceEvidence','governanceRequest'] (no driftAlert); mapAuditToActivityType handles only those three resource types; ExportAuditPage action filter list has no drift entries
  - Fix: Remove 'drift detected and resolved' from the audit-trail contents (or note drift history is captured separately and only via the optional Drift History export toggle).
- **`drift-alerts`** — Anatomy of a drift alert — 'Framework(s) impacted — which of EU AI Act / NIST AI RMF / ISO 42001 this affects'
  - Problem: Drift alerts do not record an impacted-framework(s) field. The alert links to an affected evidence category (affectedEvidenceCategory) and fields, but not to specific compliance frameworks. No framework mapping is stored or displayed on drift alerts.
  - Evidence: web/src/features/ai-governance/types.ts DriftAlert (affectedEvidenceCategory / affectedEvidenceFields; no framework field); drift-detection-service.ts METRIC_EVIDENCE_CATEGORY maps metrics to evidence categories, not frameworks
  - Fix: Replace 'Framework(s) impacted' with 'Affected evidence category' (and affected fields), which is what the alert actually records.
- **`drift-alerts`** — Working the queue — 'filtering and sorting by type, severity, and SLA'
  - Problem: There is no SLA filter/sort (no SLA exists). The Drift Alerts page filters by status (Active/Resolved/All), agent, severity, and drift type. Table columns are not user-sortable (enableSorting:false on all columns).
  - Evidence: web/src/features/ai-governance/components/DriftAlertsPage.tsx (filters: status tabs, agent dropdown, severity dropdown, type dropdown; no SLA); DriftAlertsTable.tsx all columns enableSorting:false
  - Fix: State that alerts can be filtered by status, agent, severity, and drift type. Remove the 'SLA' and 'sorting' claims (or clarify default ordering is newest-detected first).

### shadow-ai

- **`quickstart`** — Step 'Get your project keys' — 'public key (`pk-…`) and ... secret key (`sk-…`)'
  - Problem: The documented key prefixes are wrong. The platform issues keys with the `pk-ap-` / `sk-ap-` prefix, not `pk-` / `sk-`.
  - Evidence: packages/shared/src/server/auth/apiKeys.ts:19-20 — `pk: \`pk-ap-${randomUUID()}\``, `sk: \`sk-ap-${randomUUID()}\``; corroborated by docs/shadow-ai/api-reference.md:15 ('pk-ap-…' / 'sk-ap-…').
  - Fix: Change to `pk-ap-…` and `sk-ap-…` to match the actual key format users will see.
- **`deployment`** — Project keys — 'a public key (`pk-…`) and a secret key (`sk-…`)'
  - Problem: Wrong key prefixes. Real keys are `pk-ap-…` / `sk-ap-…`.
  - Evidence: packages/shared/src/server/auth/apiKeys.ts:19-20; docs/shadow-ai/api-reference.md:15.
  - Fix: Use `pk-ap-…` / `sk-ap-…` everywhere the key format is shown.

### finops

- **`ai-usage`** — Callout: "Open it from **FinOps → AI Usage**."
  - Problem: The navigation path is wrong. "AI Usage" is not under a "FinOps" menu; in the sidebar it sits in the group labeled "Guardian AI" (RouteGroup.Governance) and points to a prebuilt dashboard. There is no "FinOps" menu in the product.
  - Evidence: web/src/components/layouts/routes.tsx lines 263-271 (title: "AI Usage", group: RouteGroup.Governance = "Guardian AI", pathname dashboards/cmawln8k700xqad07000k1q8b).
  - Fix: Change to "Open it from the "Guardian AI" section → AI Usage" (or the correct current group name).
- **`ai-optimizer`** — Callout: "Open it from **FinOps → AI Optimizer**."
  - Problem: Navigation path wrong. "AI Optimizer" is the route at /project/[projectId]/finops, but in the sidebar it sits under the group labeled "ROI & Latency", not "FinOps". The product header for the page is "AI Optimizer" but there is no "FinOps" menu.
  - Evidence: web/src/components/layouts/routes.tsx lines 273-280 (title: "AI Optimizer", group: RouteGroup.CostAndLatency = "ROI & Latency"); web/src/pages/project/[projectId]/finops.tsx (page title "AI Optimizer").
  - Fix: Change to "Open it from the ROI & Latency section → AI Optimizer".
- **`performance-metrics`** — "Latency & Analytics → Latency tables — p50 / p95 / p99 by model and user."
  - Problem: The latency percentile tables are broken down by trace name, generation name, and span name (3 tables) — not "by model and user". The p50/p95/p99 metrics are correct, but the stated grouping dimensions (model, user) are wrong.
  - Evidence: web/src/features/dashboard/components/LatencyTables.tsx (three tables titled "Trace latency percentiles", "Generation latency percentiles", "Span latency percentiles", all with dimensions: [{ field: "name" }]).
  - Fix: Change to "Latency tables — p50 / p95 / p99 for traces, generations, and spans."
- **`performance-metrics`** — Callout: "Open them from **FinOps → Cost Performance Metrics** and **FinOps → Latency & Analytics**."
  - Problem: Page labels "Cost Performance Metrics" and "Latency & Analytics" are correct, but they are not under a "FinOps" menu — they sit in the "ROI & Latency" sidebar group.
  - Evidence: web/src/components/layouts/routes.tsx lines 295-308 (titles "Cost Performance Metrics" and "Latency & Analytics", group RouteGroup.CostAndLatency = "ROI & Latency").
  - Fix: Refer to the "ROI & Latency" section instead of "FinOps".
- **`cost-and-latency-dashboards`** — Callout: "Open them from **FinOps → Cost Dashboard** and **FinOps → Latency Dashboard**."
  - Problem: The page labels "Cost Dashboard" and "Latency Dashboard" exist, but they are not under a "FinOps" menu — they live in the "ROI & Latency" sidebar group. The "FinOps" parent menu does not exist.
  - Evidence: web/src/components/layouts/routes.tsx lines 281-294 (titles "Cost Dashboard" and "Latency Dashboard", group RouteGroup.CostAndLatency = "ROI & Latency", pathnames point to prebuilt dashboards by ID).
  - Fix: Refer to the "ROI & Latency" section instead of "FinOps".

### integrations-sdk

- **`integrations`** — From LangSmith to AgenticAnts: '(drop-in replacement)' / 'Same API, better insights!'
  - Problem: Implies the AgenticAnts SDK is a drop-in API-compatible replacement for LangSmith's `Client`, which is not the case; combined with the fabricated `agenticants` package this is misleading.
  - Evidence: No code found for a LangSmith-compatible client; real SDK is `ants-platform` with a different API.
  - Fix: Drop the 'drop-in replacement / same API' framing; describe the real migration using the `ants-platform` LangChain CallbackHandler.
- **`integrations/js-sdk`** — Quick Start / Configuration: `new AntsPlatform({ ... host: process.env.ANTS_PLATFORM_HOST ... })`
  - Problem: The JS client config key is `baseUrl`, not `host`. The official onboarding initializes the JS SDK with `baseUrl`. A user copying the documented `host:` key would have it ignored and traces would default to the wrong/cloud endpoint.
  - Evidence: web/src/features/public-api/components/QuickstartExamples.tsx:102 — `new AntsPlatform({ secretKey, publicKey, baseUrl })`; the JS LangChain handler also uses `baseUrl` (:389). Python SDK correctly uses `host`.
  - Fix: Change the JS `AntsPlatform` config option from `host` to `baseUrl` throughout js-sdk.mdx (Quick Start, Configuration, Advanced Configuration).
- **`integrations/java-sdk`** — Best Practices #4 and Troubleshooting: 'Batch sizes are limited to 3.5 MB in total' / 'Check batch size is under 3.5 MB limit'
  - Problem: Wrong numeric value. The ingestion endpoint's body size limit is 4.5mb, not 3.5 MB.
  - Evidence: web/src/pages/api/public/ingestion.ts:30 — `sizeLimit: "4.5mb"`.
  - Fix: Change 3.5 MB to 4.5 MB (or state the documented server limit and recommend smaller batches).
- **`integrations/langchain`** — Constructor usage `new AgenticAnts({ apiKey: process.env.AGENTICANTS_API_KEY })` / `AgenticAnts(api_key=...)`
  - Problem: Single `apiKey`/`AGENTICANTS_API_KEY` auth is wrong; the platform uses a public+secret key pair (`ANTS_PLATFORM_PUBLIC_KEY` / `ANTS_PLATFORM_SECRET_KEY`).
  - Evidence: packages/shared/src/server/auth/apiKeys.ts:19-20 (pk-ap-/sk-ap- pair); env var names in QuickstartExamples.tsx:162 (`ANTS_PLATFORM_SECRET_KEY`/`ANTS_PLATFORM_PUBLIC_KEY`).
  - Fix: Use public/secret key pair and the `ANTS_PLATFORM_*` env var names throughout.

### integrations-tools

- **`integrations/pagerduty`** — Callout: "Enterprise feature."
  - Problem: No entitlement/enterprise gating exists for PagerDuty. The settings IntegrationCard for PagerDuty passes only hasAccess (RBAC integrations:CRUD) and has no hasEntitlement prop, unlike Blob Storage which is genuinely entitlement-gated. Calling it an 'Enterprise feature' is not backed by code.
  - Evidence: web/src/pages/project/[projectId]/settings/index.tsx (PagerDuty IntegrationCard has no hasEntitlement; only Blob Storage uses hasEntitlement); no PagerDuty references in web/src/features/entitlements
  - Fix: Remove the 'Enterprise feature' claim or replace with the actual gate (requires automations:CUD / integrations:CRUD permission), unless an entitlement is added in code.
- **`integrations/servicenow`** — Callout: "Enterprise feature."
  - Problem: No entitlement/enterprise gating exists for ServiceNow. The ServiceNow IntegrationCard passes only hasAccess and has no hasEntitlement prop. The 'Enterprise feature' claim is not backed by code.
  - Evidence: web/src/pages/project/[projectId]/settings/index.tsx (ServiceNow IntegrationCard, no hasEntitlement); no ServiceNow entries in web/src/features/entitlements
  - Fix: Remove 'Enterprise feature' or replace with the real access gate (integrations:CRUD / automations permissions).
- **`integrations/jira`** — API Reference > GET /api/public/jira/oauth (Query Parameters: code, state; Response integration_id)
  - Problem: Fabricated OAuth semantics. This endpoint is NOT an OAuth-code callback. The handler (handleCallback) reads projectId, jiraHost, jiraEmail, jiraApiToken (manual API-token flow), validates credentials, stores the integration, and on POST returns { success, redirectUrl } (or 302-redirects on GET). It never accepts code/state nor returns integration_id.
  - Evidence: web/src/features/jira/server/oauth-handlers.ts handleCallback; web/src/pages/api/public/jira/oauth/index.ts
  - Fix: Document the real params (projectId, jiraHost, jiraEmail, jiraApiToken) and response ({ success, redirectUrl }); note it's a manual API-token connect, not Atlassian OAuth.
- **`integrations/jira`** — API Reference > GET /api/public/jira/install (Response { success:true, redirect_url:"/settings/integrations" })
  - Problem: Wrong response. handleInstallPath performs a 302 redirect to /project/{projectId}/settings/integrations/jira?install=true and requires a projectId query param; it does not return that JSON body or that path.
  - Evidence: web/src/features/jira/server/oauth-handlers.ts handleInstallPath; web/src/pages/api/public/jira/install/index.ts
  - Fix: State it redirects (302) to the Jira integration settings page and requires ?projectId=...
- **`integrations/slack`** — Overview / Features: notifications for Critical Errors, Anomalies, Cost Alerts, Performance Issues with dedicated templates
  - Problem: Overstated. The only automation Slack event with a rich Block Kit template is prompt-version (created/updated/deleted); all other event types fall back to a generic message via SlackMessageBuilder.buildFallbackMessage. There are no error/anomaly/cost/performance Slack template builders. The 'Error Alert Template' and example error/cost notifications imply built-in features that don't exist.
  - Evidence: worker/src/features/slack/slackMessageBuilder.ts (only buildPromptVersionMessage; default -> buildFallbackMessage); no error/cost/anomaly builders found
  - Fix: Scope claims to prompt-version notifications (and on-demand FinOps recommendation sends). Remove the error/cost template sections or mark them as illustrative custom Block Kit, not product features.
- **`integrations/slack`** — Creating a Slack App > app manifest scopes (chat:write, chat:write.public, channels:read, groups:read, im:read, mpim:read)
  - Problem: Manifest scopes are wrong. The real app_manifest.json bot scopes are channels:read, channels:history, channels:join, chat:write, chat:write.public. The doc invents groups:read/im:read/mpim:read and omits channels:history and channels:join (the latter two are required for the message-verification flow).
  - Evidence: web/src/features/slack/app_manifest.json
  - Fix: Replace with the actual scope list; also note the real manifest app name is 'ANTS Platform' (background #8b5cf6).

### dashboards-automation

- **`widgets`** — Chart types table: "**Score aggregate** | Aggregated quality scores (mean, distribution)"
  - Problem: "Score aggregate" is presented as a widget chart type, but it is not one. Scores are a data source (view), not a chart type. The actual chart types are Big Number, Line Chart, Vertical Bar Chart, Horizontal Bar Chart, Histogram, Pie Chart, Pivot Table. Score data is visualized by selecting the scores-numeric/scores-categorical view and then any standard chart type.
  - Evidence: web/src/features/widgets/components/WidgetForm.tsx:76-133 lists chartTypes: NUMBER, LINE_TIME_SERIES, BAR_TIME_SERIES, HORIZONTAL_BAR, VERTICAL_BAR, HISTOGRAM, PIE, PIVOT_TABLE — none named 'score aggregate'. Score views are in web/src/features/query/types.ts:51-55 ("scores-numeric","scores-categorical").
  - Fix: Remove 'Score aggregate' as a chart type. Instead note that scores (numeric/categorical) are a selectable data source that can be charted with the standard chart types (e.g., histogram for distribution, line for mean over time).
- **`custom-dashboards`** — Callout: "Open them from **Dashboards** in the left nav."
  - Problem: The left-nav routing config for this product does not include a generic 'Dashboards' nav item. The sidebar surfaces specific named dashboards (Risk Dashboard, AI Usage, Cost Dashboard, Latency Dashboard) via hard-coded dashboard IDs, not a 'Dashboards' list entry. A dashboards list page exists (titled 'Dashboards') but is not wired into routes.tsx.
  - Evidence: web/src/components/layouts/routes.tsx has no title:"Dashboards" entry (only 'Risk Dashboard', 'AI Usage', 'Cost Dashboard', 'Latency Dashboard' pointing to /dashboards/<id>). The list page web/src/pages/project/[projectId]/dashboards/index.tsx exists (headerProps title 'Dashboards') but no nav/href links to it.
  - Fix: Update the navigation guidance to match the actual product nav (e.g., the specific dashboard entries), or confirm/add a 'Dashboards' nav entry before stating it. Avoid asserting a left-nav location that the routing config does not surface.
- **`automations`** — Callout: "Open them from **Automations** in the left nav."
  - Problem: There is no 'Automations' entry in the left-nav routing config. The automations page exists at /project/[projectId]/automations (title 'Automations') but is reached via integration settings (e.g., the Slack integration settings page mounts an AutomationButton), not from a left-nav 'Automations' item.
  - Evidence: web/src/components/layouts/routes.tsx contains no title:"Automations" entry; web/src/pages/project/[projectId]/automations.tsx exists but is not referenced by any nav route; web/src/pages/project/[projectId]/settings/integrations/slack.tsx imports/mounts AutomationButton.
  - Fix: Correct the location: automations are accessed via Integrations/Settings (e.g., from an integration settings page), not a dedicated 'Automations' left-nav item — or add such a nav entry before documenting it.

### administration

- **`sso`** — What's supported — "OAuth / OIDC / SAML identity providers" and Setup step 1 "(or SAML metadata)"
  - Problem: SAML is listed as a supported per-org SSO identity provider type, but there is no SAML implementation. The multi-tenant SSO config schema only supports OAuth/OIDC providers (google, github, github-enterprise, gitlab, auth0, okta, azure-ad, cognito, keycloak, and a generic 'custom' OIDC provider keyed on issuer/idToken). The only occurrence of the word 'saml' in the SSO code path is a Command-K search keyword string, not a provider.
  - Evidence: web/src/ee/features/multi-tenant-sso/types.ts (discriminated union has NO saml variant; 'custom' provider uses OIDC fields issuer/idToken/scope); no saml/boxyhq/saml-jackson dependency in web/package.json or packages/shared/package.json; only match is web/src/pages/organization/[organizationId]/settings/index.tsx:152 cmdKKeywords "saml"
  - Fix: Remove 'SAML' from the supported-providers list and the 'or SAML metadata' setup wording. State that SSO is OAuth/OIDC-based (Google, GitHub, GitLab, Okta, Auth0, Azure AD/EntraID, Cognito, Keycloak, or a generic OIDC provider).
- **`data-exports`** — Formats — "JSON / NDJSON" (omits CSV)
  - Problem: The doc names JSON and NDJSON but omits CSV, which is actually the default export format in the schema. 'NDJSON' is the same thing the product calls JSONL.
  - Evidence: packages/shared/prisma/schema.prisma:1223 `fileType BlobStorageIntegrationFileType @default(CSV)`; web/src/features/blobstorage-integration/types.ts:26-27 default JSONL
  - Fix: List formats as JSON, CSV, and JSONL (newline-delimited JSON, a.k.a. NDJSON). Note CSV is the default.
- **`branding`** — Setting it up — "Branding and theming are configured in your organization's settings (UI customization)"
  - Problem: Implies branding/theming is configured via a UI panel in Organization Settings. In reality, UI customization is driven entirely by environment variables (LANGFUSE_UI_LOGO_LIGHT_MODE_HREF, LANGFUSE_UI_LOGO_DARK_MODE_HREF, LANGFUSE_UI_DOCUMENTATION_HREF, LANGFUSE_UI_VISIBLE_PRODUCT_MODULES, etc.), is gated on the self-hosted instance plan, and there is NO 'Branding'/'Theming'/'UI Customization' entry in the org settings menu (menu = General, API Keys, Members, Billing, SSO, Projects). No org-level branding/theme/logo columns exist in the schema.
  - Evidence: web/src/ee/features/ui-customization/uiCustomizationRouter.ts (reads only env.LANGFUSE_UI_* vars; gated on selfHostedInstancePlan + 'self-host-ui-customization' entitlement); web/src/pages/organization/[organizationId]/settings/index.tsx (no branding menu entry); grep for branding/primaryColor/customCss/whiteLabel in schema.prisma returns no org-level fields
  - Fix: State that UI customization is configured via deployment environment variables (LANGFUSE_UI_* logo/docs/support/module-visibility settings), not an in-app org settings panel.
- **`branding`** — Intro/Callout — "Enterprise customers can white-label … configured per organization"
  - Problem: The doc frames white-label as a generic enterprise feature 'per organization' and says availability 'varies by plan and deployment.' In code, the UI-customization entitlement (`self-host-ui-customization`) is granted ONLY to self-hosted:enterprise; no cloud plan (hobby/core/pro/team/enterprise) receives it. So white-labeling is a self-hosted-enterprise-only capability, not available on AgenticAnts cloud.
  - Evidence: web/src/features/entitlements/constants/entitlements.ts (`self-host-ui-customization` appears only under 'self-hosted:enterprise'; absent from all cloud:* plans)
  - Fix: Clarify that white-label/UI customization is available on self-hosted Enterprise deployments only and is set via environment variables; it is not a cloud feature.

### api-batch

- **`api-reference`** — Rate limit headers: 'X-RateLimit-Reset: 1635724800' (Unix timestamp)
  - Problem: X-RateLimit-Limit/Remaining/Reset headers do exist, but X-RateLimit-Reset is emitted as a JS Date string (new Date(...).toString()), not a Unix epoch integer as the example implies. The example value misrepresents the format.
  - Evidence: web/src/features/public-api/server/RateLimitService.ts:189-196 ('X-RateLimit-Reset': new Date(Date.now()+res.msBeforeNext).toString()).
  - Fix: Show X-RateLimit-Reset as an HTTP date string, or update the code if a Unix timestamp is intended. Also note 'Retry-After' is emitted but undocumented.
- **`api-reference`** — Common Headers: 'X-Request-ID: <unique_id>' as request/response header
  - Problem: No evidence the public API reads or emits an X-Request-ID header.
  - Evidence: no code found for X-Request-ID / x-request-id in web/src.
  - Fix: Remove X-Request-ID from the documented headers, or implement it.
- **`api-reference`** — List Traces response: 'pagination': { total, limit, offset, hasMore }
  - Problem: The real list-traces response wraps pagination under a 'meta' object (paginationMetaResponseZod), not a 'pagination' key with these exact fields. Query params 'status'/'agent' are also not real trace filters.
  - Evidence: web/src/features/public-api/types/traces.ts:96-101 (GetTracesV1Response = { data, meta }) and :64-95 (real query params: userId, name, tags, environment, sessionId, version, release, fromTimestamp, toTimestamp, orderBy, fields — no status/agent).
  - Fix: Align the response wrapper to 'meta' and document real filter params (userId, tags, fromTimestamp/toTimestamp, etc.).
- **`api-reference`** — SDKs: 'npm install @agenticants/sdk' / 'pip install agenticants' with new AgenticAnts({ apiKey })
  - Problem: Unverifiable SDK package names and a single 'apiKey' init that contradicts the dual public/secret key auth model. The authentication.mdx page itself says SDKs take a public AND secret key.
  - Evidence: no code found for '@agenticants/sdk' or 'agenticants' pip package in the fork; apiAuth.ts requires publicKey+secretKey for Basic auth.
  - Fix: Use the real SDK package names and the publicKey+secretKey initialization, consistent with authentication.mdx.
- **`batch-inference/vertex-ai-setup`** — Step 5 'Configure in ANTS Platform': lists 'Google Cloud Project ID' as a separate field to enter
  - Problem: The Vertex AI connection form has no separate 'Google Cloud Project ID' input. Project ID comes from the pasted service-account JSON key ('project_id'). The form fields are the API Key (service account JSON), and Location (under Advanced settings), plus the batch checkbox.
  - Evidence: web/src/features/public-api/components/CreateLLMApiKeyForm.tsx:786-806 (VertexAI: paste GCP service account JSON, which includes project_id) and :910-931 (vertexAILocation field). No projectId form field exists.
  - Fix: Remove the standalone 'Google Cloud Project ID' field from the steps; clarify that the project is taken from the service account JSON. Note the Location and batch-inference checkbox live under 'Show advanced settings'.
- **`batch-inference/provider-limits`** — Provider Comparison table — OpenAI 'Max Requests: 50,000'
  - Problem: Likely wrong value. The internal spec states OpenAI allows 100,000 requests per batch; '50,000' is the separate 'max 50,000 batches per organization' figure, so the doc conflates per-org batch count with per-batch request count.
  - Evidence: docs/bedrock-batch-inference/BATCH_INFERENCE_API_PROVIDERS_GUIDE.md:232 ('Max 100,000 requests per batch'), :234 ('Max 50,000 batches per organization'), and matrix line 58 ('Max Batch Size: OpenAI 100K requests').
  - Fix: Change OpenAI Max Requests to 100,000 per batch; optionally add a note that there is a separate 50,000-batches-per-organization cap.
- **`batch-inference/provider-limits`** — Provider Comparison table — AWS Bedrock 'Max Input Size: 1 GB/file, 5 GB total'
  - Problem: The '5 GB total' cumulative figure is unsupported. Internal spec lists Bedrock max file size as 1 GB and overall batch size as 'Unlimited* (subject to service quotas)'; no 5 GB cumulative limit is documented.
  - Evidence: docs/bedrock-batch-inference/BATCH_INFERENCE_API_PROVIDERS_GUIDE.md:60 (Bedrock Max File Size: 1 GB), matrix 'Unlimited* subject to service quotas'. No code/spec found for a 5 GB total Bedrock limit.
  - Fix: Drop the '5 GB total' figure (or cite a source); state Bedrock is bounded by AWS Service Quotas with a 1 GB/file limit.

### guides

- **`first-agent`** — Step 4: dashboard URLs `dashboard.agenticants.ai` and sign-up `agenticants.ai`
  - Problem: App and dashboard hostnames are unverified against the product. The codebase distinguishes appHost vs apiHost and uses agenticants.ai/.com domains, but the `dashboard.agenticants.ai` subdomain is not confirmed.
  - Evidence: agenticants.ai/.com referenced in /Users/pratik/Desktop/coding/agentic-ants-lf-fork/web (branding, support email) but no `dashboard.agenticants.ai` host found
  - Fix: Confirm and use the actual dashboard URL.

## Missing / weak docs (gap analysis)

> I reconciled the code feature inventory against the live docs under /Users/pratik/Desktop/coding/agentic-ants-website/pages/docs. Most areas are well covered (observability, SDKs, LLMOps prompts/playground/evals/datasets, FinOps optimizer, Shadow AI, integrations, administration). The biggest under-served areas are (1) the AI Governance guardrails/PII surface — guardrails.mdx and pii-detection.mdx are stale stubs built on fabricated SDK calls (ants.secops.create_guardrail / configure_pii) that do NOT document the real per-agent AI Policy Detection config or the real-time ALLOW/ENFORCE blocking-and-redaction enforcement layer; (2) several real but entirely undocumented features: Remote (webhook-triggered) Experiments, the AI Command Center compliance/detection notification dispatch to Slack/Jira/Linear/ServiceNow/PagerDuty, the Prompts Public REST API + Redis caching, and project-level Data Retention configuration (only mentioned in passing under Billing). FinOps Evaluation-Recommendation mode (credit-gated baseline-vs-comparison evaluator) is also not surfaced. The standalone guardrail ML microservices (GLiNER/Presidio/Llama Guard/DuoGuard) are internal infra and not genuine user-facing doc gaps. Recommended slugs map to the existing taxonomy (aigovernance, llmops, administration, api-reference, integrations, finops).

### [high] AI Policy Detection configuration (per-agent PII/PCI/PHI/Ethics/Safety scanning)
- Recommended page: `aigovernance/pii-detection`
- Why users need it: The real, shipped way users turn on detection is a per-agent policy page (enable categories, pick detection labels/entities, set a minimum confidence score, set a scan schedule, and wire PagerDuty alerting). The current pii-detection.mdx is a stale stub that teaches a fabricated SDK call (ants.secops.configure_pii) that does not exist, so users cannot actually configure detection from the docs. This is an Enterprise governance feature that customers buy ANTS for.
- Suggested outline:
  - What gets scanned (PII / PCI / PHI / Ethics & Bias / Safety categories)
  - Configuring a policy per agent (enable categories, pick detection labels)
  - Confidence threshold and scan schedule
  - Routing detections to PagerDuty / notifications
  - Where results appear (AI Violations, Risk Dashboard, governance evidence)

### [high] Guardrail Enforcement (real-time ALLOW vs ENFORCE blocking & redaction)
- Recommended page: `aigovernance/guardrails`
- Why users need it: guardrails.mdx is a stub describing a non-existent 'ants.secops.create_guardrail' API. It omits the real enforcement layer entirely: per-agent ALLOW (detect only) vs ENFORCE (block) mode, optional redaction, a custom blocked message, and the choice between Ants-hosted and self-hosted/VPC enforcement. Users evaluating or deploying inline guardrails have no accurate documentation of how blocking/redaction actually works or how to deploy it.
- Suggested outline:
  - Detection-only vs enforcement (ALLOW vs ENFORCE)
  - Block, redact, and the custom blocked-message
  - Ants-hosted vs self-hosted / VPC enforcement deployment
  - Configuring enforcement per agent
  - Latency, fail-open behavior, and testing the guardrail

### [medium] Remote Experiments (webhook-triggered dataset runs)
- Recommended page: `llmops/experiments`
- Why users need it: Users can configure an external HTTP endpoint and a default JSON payload on a dataset to trigger their own remote experiment pipeline from the UI. This is a distinct feature from the documented native/prompt experiments, and it is completely undocumented — experiments.mdx only covers in-platform prompt+model runs, so customers running their own eval pipelines have no guidance on the webhook contract or payload.
- Suggested outline:
  - When to use a remote run vs a native run
  - Configuring the webhook endpoint and default JSON payload on a dataset
  - The trigger request contract (what ANTS sends)
  - Posting run results back as a dataset run
  - Viewing and comparing remote runs

### [medium] AI Command Center compliance & detection notifications
- Recommended page: `aigovernance/command-center`
- Why users need it: From the AI Command Center, stewards can one-click send compliance-violation (unapproved-LLM) summaries and AI-policy detection summaries (PII/PCI/PHI/ethics/safety counts for an agent) to Slack, Jira, Linear, ServiceNow, or PagerDuty. The command-center doc's 'Act' section only links to other views and never explains this notification dispatch, so a core remediation workflow is invisible in the docs.
- Suggested outline:
  - Sending a compliance-violation notification for an agent
  - Sending an AI-policy detection summary
  - Choosing the destination (Slack / Jira / Linear / ServiceNow / PagerDuty)
  - Prerequisite: connecting and mapping the integration to the agent
  - What the notification payload contains

### [medium] Prompts Public REST API + Redis caching
- Recommended page: `api-reference`
- Why users need it: Prompts are fetched at runtime by name + version/label and the docs say to 'use the SDK', but the underlying public REST endpoints (fetch by name with version or label, list, create, update versions) and the Redis-backed low-latency caching that makes runtime fetch viable in production are undocumented. Users building non-SDK clients, or reasoning about latency and cache freshness when moving the production label, have no reference.
- Suggested outline:
  - Fetch a prompt by name (with version or label)
  - List / create / update prompt versions via REST
  - Caching behavior and TTL / cache invalidation on label moves
  - Auth and rate limits for prompt endpoints
  - Examples (curl + SDK equivalence)

### [medium] Project data retention configuration
- Recommended page: `administration/data-retention`
- Why users need it: Project admins can set how many days of trace data to retain (or keep indefinitely), gated behind the data-retention entitlement. This is a real, dedicated settings control, but the docs only mention retention in passing under Billing & Plans; there is no administration page explaining how to configure it, the minimum (3 days), the indefinite option, or the entitlement requirement.
- Suggested outline:
  - What data retention controls (trace/observation lifetime)
  - Configuring retention days vs keeping data indefinitely
  - Minimums and the data-retention entitlement gate
  - Interaction with billing/lookback windows
  - Exporting data before it ages out

### [low] FinOps Evaluation-Recommendation mode (credit-gated model recommendation)
- Recommended page: `finops/ai-optimizer`
- Why users need it: Evaluator creation can run in a FinOps 'recommendation' mode that benchmarks a baseline model against comparison models over sampled traces to recommend a cheaper/better model, gated by an organization credit balance. The AI Optimizer doc describes the optimizer flow but does not surface the credit-balance gating or the recommendation-mode evaluator path, so users may hit credit limits or not realize the evaluator is what powers the recommendation.
- Suggested outline:
  - How recommendation-mode evaluators sample traces
  - Credit-balance gating and what consumes credits
  - Baseline vs comparison-model scoring
  - Reading the recommended swap and projected savings

## Appendix — user-facing feature inventory (from code)

### admin

- **Organization Management (create / rename / delete)** — Lets users create organizations (the top-level tenant), rename them, and delete them. Org creation provisions a 14-day Pro trial with credits, and deletion is blocked until all projects are removed.  `web/src/features/organizations/server/organizationRouter.ts`
- **Project Management (create / rename / delete / transfer)** — Lets users create, rename, soft-delete, and transfer projects between organizations. Projects are the workspace scope that owns API keys, traces, and settings.  `web/src/features/projects/server/projectsRouter.ts`
- **Project Data Retention Configuration** — Lets project admins set how many days of trace data to retain (or keep indefinitely). Gated behind the data-retention entitlement.  `web/src/features/projects/components/ConfigureRetention.tsx`
- **Email/Password Signup with Email Verification** — Self-service account creation with email/password, requiring email verification before the account is created. SSO-enforced domains and disabled-signup instances are blocked.  `web/src/features/auth-credentials/server/signupApiHandler.ts`
- **Password Reset** — Lets signed-in users with a verified email set a new password.  `web/src/features/auth-credentials/server/credentialsRouter.ts`
- **Authentication & Sign-in Providers (NextAuth)** — Core authentication layer (NextAuth) supporting email/password plus social/SSO providers, and gating who may create organizations.  `web/src/server/auth.ts`
- **Cloud Region Switcher & Privacy Notice** — On cloud, shows a region selector (US/EU/STAGING/DEV/HIPAA) on the auth screens and a cloud privacy notice.  `web/src/features/auth/components/AuthCloudRegionSwitch.tsx`
- **RBAC Roles & Access Rights** — Role-based access control with organization-level and project-level scopes. Defines what OWNER, AI_DEVELOPER, AI_STEWARD, and NONE roles can do.  `web/src/features/rbac/constants/projectAccessRights.ts`
- **Organization & Project Membership / Invitations** — Lets admins invite users by email to an organization (and optionally a project role), manage members and their roles, and send invitation emails.  `web/src/features/rbac/server/membersRouter.ts`
- **Project API Keys (public-key/secret-key pairs)** — Lets project members create, list, note, and delete project-scoped API key pairs used to authenticate the SDK/public REST API.  `web/src/features/public-api/server/projectApiKeyRouter.ts`
- **Organization API Keys** — Lets org owners create org-scoped API keys used for organization-level admin operations (e.g. provisioning).  `web/src/features/public-api/server/organizationApiKeyRouter.ts`
- **Public REST API Authentication & Authed Route Wrapper** — Authenticates inbound public REST API requests via Basic Auth (public key as username, secret key as password) and exposes a route factory that all public endpoints use.  `web/src/features/public-api/server/createAuthedProjectAPIRoute.ts`
- **API Rate Limiting** — Applies per-organization, per-resource rate limits to public API requests based on the org plan, returning HTTP 429 when exceeded. Disabled for self-hosters.  `web/src/features/public-api/server/RateLimitService.ts`
- **LLM Provider API Keys (BYO model credentials)** — Lets project members add and manage their own LLM provider credentials (OpenAI, Anthropic, Azure, Bedrock, VertexAI, etc.) for playground/evals, with a connection test.  `web/src/features/llm-api-key/server/router.ts`
- **Batch / Scheduled Data Exports** — Lets users export filtered table data (traces, etc.) to CSV/JSON/JSONL files via a background job, with download links that expire after 1 hour.  `web/src/features/batch-exports/server/batchExport.ts`
- **Entitlements & Plan Gating** — Maps each billing plan to a set of feature entitlements and numeric resource limits, controlling which features (SSO, audit logs, RBAC, admin API, governance, etc.) are available to an org.  `web/src/features/entitlements/constants/entitlements.ts`
- **Enterprise Feature Gate & Showcase** — When an org lacks the enterprise-governance entitlement, shows a locked preview/upsell of enterprise features (AI Command Center, LLM Inventory, Shadow AI, compliance/governance) instead of the real page.  `web/src/features/entitlements/components/EnterpriseFeatureGate.tsx`
- **Multi-Tenant SSO (Enterprise SSO)** — Allows enterprise customers to authenticate via their own identity provider (Okta, Azure AD/EntraID, Auth0, Google, GitHub, GitLab, Cognito, Keycloak, custom OIDC) configured per email domain.  `web/src/ee/features/multi-tenant-sso/utils.ts`
- **SSO Settings Page** — Org settings page explaining SSO and directing customers to contact platform support to set up or change SSO; shows an upgrade notice if the plan lacks the entitlement.  `web/src/ee/features/sso-settings/components/SSOSettings.tsx`
- **Audit Log Viewer** — Enterprise feature letting project admins view a table of who changed what and when across project settings and data.  `web/src/ee/features/audit-log-viewer/AuditLogsSettingsPage.tsx`
- **Self-Hosted UI Customization** — Lets self-hosted enterprise instances override branding/links (logos, docs/support/feedback URLs, default model base URLs) and hide/show product modules via environment variables.  `web/src/ee/features/ui-customization/uiCustomizationRouter.ts`
- **Product Branding / White-labeling** — Provides product/company branding (name, description, logos, colors, support email, company URL) used across the UI, defaulting to 'ANTS Platform' and overridable via NEXT_PUBLIC_* env vars.  `web/src/features/branding/BrandingProvider.tsx`
- **Theming (light/dark mode)** — Provides app-wide light/dark theme support and a toggle for end users.  `web/src/features/theming/ThemeProvider.tsx`
- **Setup / Onboarding Wizard** — Multi-step first-run flow guiding new users to create an organization, invite members, create a project, get an API key, and set up tracing.  `web/src/features/setup/components/SetupPage.tsx`
- **Onboarding Survey** — Short post-signup survey asking the user's role, reason for signing up, and referral source.  `web/src/features/onboarding/lib/questions.ts`
- **Transactional Email System (dual-sender SES)** — Sends transactional emails (verification, invitations, password reset, billing alerts, export-ready) via Amazon SES using a dual-sender (admin vs sales) architecture.  `docs/Email_Doc/EMAIL_SYSTEM_DOCUMENTATION.md`

### collab

- **Agent-to-Integration Mappings (Project Mappings)** — Lets project admins map discovered AI agents to external collaboration destinations (Slack channels, Jira projects/boards, Linear teams/projects) so agent activity and notifications route to the right place.  `web/src/features/agent-mappings/server/router.ts`
- **Agent Team Mappings (legacy)** — Legacy variant of agent mappings that maps agents to a free-text team name plus Slack/Jira destinations; superseded by project mappings but still callable.  `web/src/features/agent-mappings/server/router.ts`
- **Agent Display Name Editing** — Allows renaming an agent's human-friendly display name from the AI Command Center detail panel.  `web/src/features/agent-mappings/server/router.ts`
- **Comments on objects (traces, observations, sessions, prompts)** — Lets team members leave markdown comments on traces, observations, sessions, and prompts, with author avatars, relative timestamps, and author-only deletion.  `web/src/server/api/routers/comments.ts`
- **Feature Request submission (Feedback)** — In-app form for users to submit feature requests with optional screenshots; stored in DB and emailed to the ANTS admin inbox.  `web/src/server/api/routers/feedback.ts`
- **Bug Report submission** — In-app form (shares the feedback UI) for users to report bugs with reproduction steps and optional screenshots; stored in DB and emailed to admins.  `web/src/server/api/routers/bugReport.ts`
- **Tags on traces and prompts** — Lets users add, create, and remove tags on traces and prompts for filtering and organization, with optimistic UI updates and an autocomplete of existing tags.  `web/src/features/tag/components/TagTracePopver.tsx`
- **Plain.com support chat widget** — Embeds the Plain.com live support chat widget (cloud only) with branded styling, a 'Contact Support' button, and unread-message helpers.  `web/src/features/support-chat/PlainChat.tsx`
- **Feature flags (experimental feature gating)** — Per-user/admin gating mechanism that hides or shows experimental features; controls visibility of UI surfaces for whitelisted users, admins, or when experimental features are enabled.  `web/src/features/feature-flags/hooks/useIsFeatureEnabled.ts`
- **Datasets (test data management)** — Lets users create and manage datasets of input/expected-output items, run experiments against them, compare runs with aggregated scores/cost/latency, and import items from CSV or existing traces/observations.  `web/src/features/datasets/server/dataset-router.ts`

### dashboards

- **Custom Dashboards (CRUD & Clone)** — Lets users create, rename, edit the layout/definition of, clone, and delete their own dashboards within a project, plus browse a paginated list of all dashboards.  `web/src/features/dashboard/server/dashboard-router.ts`
- **Dashboard List Table (manage/clone/edit/delete UI)** — The table UI on the dashboards page where users see all dashboards with owner badges and can clone, edit metadata, or delete each one.  `web/src/features/dashboard/components/DashboardTable.tsx`
- **Prebuilt Analytics Charts (legacy home dashboard)** — A suite of ready-made analytics cards (traces over time, model cost/usage tables, latency tables and percentile charts, user activity, score charts) rendered on the default project dashboard.  `web/src/features/dashboard/components/TracesTimeSeriesChart.tsx`
- **Custom Query Execution Engine** — Powers user-defined dashboard widgets by executing arbitrary metric/dimension/filter queries against traces, observations and scores views and returning chart-ready data.  `web/src/features/dashboard/server/dashboard-router.ts`
- **Score Analytics** — Dedicated analytics section for evaluation scores: lets users pick score keys and view numeric time-series, numeric histograms, and categorical distribution charts.  `web/src/features/dashboard/components/score-analytics/ScoreAnalytics.tsx`
- **Widget Builder (WidgetForm)** — The form where users build/edit a dashboard widget by choosing a data view, metric+aggregation, breakdown dimension, filters, chart type and chart-specific options, with a live preview.  `web/src/features/widgets/components/WidgetForm.tsx`
- **Pivot Table Widget** — A widget chart type that renders query results as a nested pivot table with multiple dimensions/metrics, subtotals, grand totals and sortable columns.  `web/src/features/widgets/utils/pivot-table-utils.ts`
- **Chart Renderer (chart-library)** — The shared chart-rendering layer that maps a widget's chartType to the concrete chart component and guards against rendering oversized datasets.  `web/src/features/widgets/chart-library/Chart.tsx`
- **Widget CSV Download** — Lets users export the underlying data of a chart/widget as a CSV file directly from the chart UI.  `web/src/features/widgets/chart-library/DownloadButton.tsx`
- **Dashboard Widget Persistence & Library** — Server CRUD plus the widget-library table UI for saving, listing, editing, copying and deleting reusable widgets across projects.  `web/src/server/api/routers/dashboardWidgets.ts`
- **Dashboard Grid Layout** — The draggable/resizable grid where widgets are placed on a dashboard; persists widget positions and sizes when the user rearranges them.  `web/src/features/widgets/components/DashboardGrid.tsx`
- **Automations (Trigger + Action engine)** — Lets users create automations that fire an action (Webhook, Slack, or PagerDuty) when prompt events occur, with optional filters; supports full CRUD and execution history.  `web/src/features/automations/server/router.ts`
- **Webhook Action** — An automation action that sends a signed HTTPS POST to a user-supplied URL when the trigger fires, with custom headers, secret headers, and a signing secret.  `web/src/features/automations/components/actions/WebhookActionForm.tsx`
- **Slack Action** — An automation action that posts a message to a selected Slack channel when the trigger fires, with an optional message template and a test-message button.  `web/src/features/automations/components/actions/SlackActionForm.tsx`
- **PagerDuty Action** — An automation action that opens a PagerDuty incident on an agent's PagerDuty service when the trigger fires, with configurable severity, incident type, message and auto-resolve.  `web/src/features/automations/components/actions/PagerDutyActionForm.tsx`
- **Automation Execution History** — A table showing each run of an automation with status, start time, duration, input/output payloads and errors, for debugging triggered actions.  `web/src/features/automations/components/AutomationExecutionsTable.tsx`
- **Automation Auto-Disable Failure Banner** — Warns users (and surfaces the failure count) when an automation has been automatically disabled because its webhook kept failing.  `web/src/features/automations/components/AutomationFailureBanner.tsx`
- **Toast Notifications (success/error/warning)** — The app-wide toast system used to confirm actions and surface errors/warnings, including success links and contextual integration-setup links.  `web/src/features/notifications/showErrorToast.tsx`
- **Product Update / New-Version Notifications** — In-app notifications that announce platform changelog entries and prompt users to refresh when a new version of the app is released.  `web/src/features/notifications/showVersionUpdateToast.tsx`

### finops

- **AI/FinOps Optimizer (landing + onboarding)** — The main FinOps product surface ('AI Optimizer') where users land to see cost-optimization recommendations for their LLM agents, with onboarding shown when no agents have enough activity. Tabbed into Recommendations, Analytics, and Execution History.  `web/src/pages/project/[projectId]/finops.tsx`
- **New Optimizer wizard (3-step setup)** — A 3-step wizard letting users create an LLM cost/latency optimizer for an agent: pick the agent, pick baseline + comparison models (with optional batch inference), then hand off to LLM-as-judge evaluator creation.  `web/src/features/finops/pages/new-optimizer.tsx`
- **FinOps tRPC router (finops.* API)** — The backend API powering all FinOps UI: lists optimizable agents, computes baseline model usage/cost, validates batch inference, tracks job/model progress, and returns cost/latency recommendations with savings.  `web/src/features/finops/server/router.ts`
- **FinOps recommendations table (with savings)** — The primary recommendations view listing each optimizer job's baseline vs comparison models with projected cost savings, latency reductions, and per-model results, including live progress while jobs run.  `web/src/features/finops/components/FinOpsRecommendationsWithSavings.tsx`
- **FinOps Analytics dashboard** — An analytics tab aggregating completed optimizer recommendations into total monthly/annual projected savings, charts, and improvement breakdowns over a selectable timeframe (7d/30d/90d).  `web/src/features/finops/components/FinOpsAnalyticsDashboard.tsx`
- **FinOps Execution History** — A paginated history of past optimizer runs/recommendations within a timeframe, letting users drill into individual jobs and recommendation details.  `web/src/features/finops/components/FinOpsExecutionHistory.tsx`
- **FinOps job & agent detail pages** — Detail pages for a single optimizer job (its evaluators, per-model progress, recommendation) and for an agent (its optimizer configurations), with edit/delete of evaluators.  `web/src/pages/project/[projectId]/finops/job/[jobId].tsx`
- **Per-model progress & status indicators** — UI components that show granular optimizer progress: an overall phase stepper, per-model progress cards/list, and job status badges, so users can watch trace-generation, evaluation, and recommendation phases complete.  `web/src/features/finops/components/ProcessingPhaseIndicator.tsx`
- **Batch inference model support (validation + catalog)** — Lets users opt into cheaper batch inference when comparing models and validates that the chosen comparison models actually support batch inference for their provider/adapter, warning when they don't.  `web/src/features/finops/utils/batch-inference-validation.ts`
- **Model Definitions management (pricing & tokenizers)** — Project settings area where users define LLM models with match patterns, tokenizers, and per-usage-type prices so the platform can attribute token counts and costs to generations — the price data that FinOps cost calculations and comparisons rely on.  `web/src/features/models/components/ModelSettings.tsx`
- **Dashboard model cost & usage widgets** — Dashboard widgets that break down total cost and token usage by model over a filtered time range, giving users visibility into per-model spend.  `web/src/features/dashboard/components/ModelCostTable.tsx`

### governance

- **AI Command Center (Real-Time Agent Dashboard)** — A real-time analytics dashboard that lets users monitor every AI agent across a project — performance (P50/P95/P99 latency), cost, token usage, error/success rates, and unapproved-LLM compliance violations — with sub-5ms queries served from ClickHouse refreshable materialized views.  `web/src/pages/project/[projectId]/ai-command-center/index.tsx`
- **Agent Compliance Monitoring (Unapproved LLM Detection)** — Automatically detects when agents use LLM models not approved for the organization and surfaces violations as badges/counts in the AI Command Center, letting stewards one-click notify via Slack/Jira/Linear/ServiceNow/PagerDuty.  `web/src/pages/api/ai-command-center/send-compliance-notification.ts`
- **AI Policy Detection Notifications (PII/PCI/PHI/Ethics/Safety)** — Lets users send AI-policy detection summaries (PII/PCI/PHI/ethics-bias/jailbreak counts for an agent) to configured channels from the AI Command Center.  `web/src/pages/api/ai-command-center/send-detection-notification.ts`
- **AI Governance Profiles & Evidence Workflow** — Core governance module: create per-agent governance profiles, collect compliance evidence across 8 categories, run an approval workflow between AI Stewards and AI Developers, and export audit-ready compliance reports.  `web/src/features/ai-governance/server/router.ts`
- **Framework Compliance Mapping (EU AI Act / ISO 42001 / NIST AI RMF)** — Maps an agent's collected evidence to regulatory framework requirements and shows per-framework compliance coverage and gaps.  `web/src/features/ai-governance/server/router.ts`
- **Compliance Report Export (PDF/Excel)** — Generates downloadable, audit-ready compliance reports (PDF or Excel) summarizing governance profiles, evidence, attestations, and framework requirements for selected agents.  `web/src/features/ai-governance/server/services/compliance-report-generator.ts`
- **Runtime Validation (Declared vs Observed)** — Compares what an agent declared in its governance evidence (e.g. PII handling, jailbreak prevention) against what's actually observed in traces, flagging mismatches as drift.  `web/src/features/ai-governance/server/services/runtime-validation-service.ts`
- **Drift Detection & Alerts** — Detects governance drift (declared != observed) per agent, maintains a single unresolved alert per metric, and lets users review, filter, resolve, and notify on drift alerts.  `web/src/features/ai-governance/server/services/drift-detection-service.ts`
- **Risk Dashboard** — A project-wide AI risk command view that scores every agent on likelihood and business impact, renders a risk heatmap and per-agent diamond chart, and aggregates compliance status and drift alerts.  `web/src/features/risk-dashboard/server/router.ts`
- **LLM Inventory & Approval** — A central catalog of 571+ LLM models with detailed specs that AI Stewards browse, filter, compare, and approve/unapprove at the organization level to control which models agents may use.  `web/src/features/llm-inventory/server/llm-inventory-router.ts`
- **Framework Inventory & Approval** — A catalog of agent/orchestration frameworks (12+) that stewards filter and approve/unapprove per organization, shown via a dual-tab toggle alongside the LLM inventory.  `web/src/features/llm-inventory/server/framework-inventory-router.ts`
- **AI Policy Detection Config (PII/PCI/PHI/Ethics/Safety)** — Per-agent policy configuration page where users enable scanning of traces for PII, PCI, PHI, ethics/bias, and safety (jailbreak/prompt-injection) violations, pick detection labels, set confidence and schedule, and configure PagerDuty alerting.  `web/src/features/pii-pci/server/router.ts`
- **Guardrail Enforcement (SDK real-time blocking/redaction)** — Optional real-time enforcement layer of the AI policy config: agents can ALLOW or ENFORCE (block) on detection, optionally redact, with a custom blocked message, deployed Ants-hosted or self-hosted.  `web/src/features/pii-pci/server/router.ts`
- **RBAC: Roles & Access Scopes** — Role-based access control defining the platform's governance personas (OWNER, AI_STEWARD, AI_DEVELOPER) and the project/organization scopes each can perform, including governance-specific scopes.  `web/src/features/rbac/constants/projectAccessRights.ts`
- **RBAC: Members & Invitations Management** — Lets owners/stewards invite users, assign org and project roles, list members and pending invites, and update or remove memberships.  `web/src/features/rbac/server/membersRouter.ts`
- **Audit Logging** — Records an immutable audit trail of governance and platform mutations (who did what, before/after) for compliance and accountability; viewable by owners.  `web/src/features/audit-logs/auditLog.ts`
- **AI Command Center Theme Switcher** — UI personalization within the AI Command Center allowing users to switch visual themes for the dashboard.  `web/src/features/ai-command-center/contexts/ThemeContext.tsx`

### guardrails

- **Guardrail ML Service (unified scanner API)** — An internal FastAPI service that bundles all four guardrail ML models (GLiNER, spaCy, Llama Guard, DuoGuard) behind HTTP scan endpoints used by the platform to detect PII/PCI/PHI, ethics/bias, and DuoGuard safety violations in trace text.  `guardrail-ml-service/main.py`
- **Entity scan endpoint (PII/PCI/PHI ensemble)** — POST /api/v1/scan/entities detects PII/PCI/PHI entities in submitted text using a GLiNER (primary) + spaCy (gap-filling) ensemble, returning detected entities with category, score, and character spans.  `guardrail-ml-service/routes/scan.py`
- **Content-safety scan endpoint (Llama Guard ethics/bias)** — POST /api/v1/scan/content-safety classifies text for ethics, bias, and content-safety violations using Llama Guard 3, returning safe/unsafe plus violated S-category codes.  `guardrail-ml-service/models/llama_guard.py`
- **DuoGuard scan endpoint (toxicity/jailbreak)** — POST /api/v1/scan/duoguard classifies text across 12 safety categories (toxicity C1-C11 and jailbreak C12) using DuoGuard-0.5B, returning safe/unsafe and per-category violations.  `guardrail-ml-service/models/duoguard.py`
- **Self-hosted guardrail-check (real-time enforcement)** — In self-hosted/VPC mode, POST /api/v1/guardrail-check runs all five ML scanners against the customer's configured agent policy and returns a PASS/BLOCKED/SANITIZED decision with redacted text and risk scoring for in-line enforcement.  `guardrail-ml-service/routes/guardrail_check.py`
- **DuoGuard safety detector microservice** — Standalone post-hoc DuoGuard detector that consumes traces from RabbitMQ, classifies them for toxicity (C1-C11) and jailbreak (C12) with text chunking and batching, and writes per-trace safety results to ClickHouse for the governance dashboard.  `duoguard-detector/src/detector.py`
- **Ethics & Bias detector microservice (Llama Guard 3 8B-INT8)** — Standalone post-hoc detector that scans trace input/output with Llama Guard 3 (8B-INT8 default, 1B supported) for 14 safety S-categories plus 8 custom bias categories, attaching compliance framework mappings (GDPR/NIST/EU AI Act) to each violation.  `ethics-bias-detector-llama-8b/src/detector.py`
- **Compliance framework taxonomy (GDPR/NIST/EU AI Act mapping)** — Defines the ethics/bias category catalog (14 Llama Guard safety + 8 bias categories) with severity levels and mappings to GDPR articles, NIST AI RMF functions, and EU AI Act articles, so detected violations are reported against named regulatory frameworks.  `ethics-bias-detector-llama-8b/src/compliance/categories.py`
- **PII/PCI/PHI detector microservice (GLiNER, default)** — Standalone post-hoc PII/PCI/PHI detector using GLiNER zero-shot NER; consumes traces from RabbitMQ, detects only the entity labels configured per agent/project, and writes has_pii/has_pci/has_phi plus entity details to ClickHouse.  `pii-pci-detector/src/detector.py`
- **PII/PCI detector variant — Presidio engine** — Alternative PII/PCI detector backed by Microsoft Presidio (spaCy en_core_web_lg + regex recognizers), offering a regex/NLP-based detection engine as a selectable alternative to GLiNER.  `pii-pci-detector-presidio/src/detector.py`
- **PII/PCI detector variant — GLiNER + spaCy sentence segmentation** — PII/PCI/PHI detector that uses spaCy to segment text into sentences before running GLiNER per sentence (with offset adjustment), improving detection on long multi-sentence trace text.  `pii-pci-detector-gliner-spacy/src/detector.py`
- **PII/PCI detector variant — NVIDIA/NuMind GLiNER** — PII/PCI detector variant using the NuMind NuNER GLiNER model as the NER backend; consumes traces and detects configured PII/PCI labels (PHI not categorized in this variant).  `pii-pci-detector-nvidia-gliner/src/detector.py`

### integrations

- **AI Studio Connectors (Bedrock & Vertex trace import)** — Lets project admins connect AWS Bedrock and Google Vertex AI to automatically pull LLM traces from their cloud agents into the project. Configured via a settings page that lists supported platforms, shows connection status, sync history, and an active/paused toggle.  `web/src/features/connectors/server/router.ts`
- **Connector Create/Edit/Delete UI dialogs** — The in-app forms a user fills out to add or manage a Bedrock/Vertex connector, including credential entry, resource selection (Agent vs Flow), collection-source checkboxes, and sync-frequency dropdown.  `web/src/features/connectors/components/ConnectorCreateDialog.tsx`
- **Jira integration** — Connects a project to Atlassian Jira so users can create and track Jira issues from agent recommendations, including assignee/label selection and live status sync.  `web/src/features/jira/server/router.ts`
- **Linear integration** — Connects a project to Linear (via API key) so users can create and track Linear issues from agent recommendations, with team/project/member/label pickers and live status sync.  `web/src/features/linear/server/router.ts`
- **Slack integration** — OAuth-based Slack workspace connection that lets users pick channels, send a test message, and post FinOps/recommendation cards to Slack with deep links back to ANTS.  `web/src/features/slack/server/router.ts`
- **PagerDuty integration** — Connects a project to PagerDuty via API key to auto-create one PagerDuty service per agent, route incident/test events, manage escalation policies and urgency, and view incidents in-app.  `web/src/features/pagerduty/server/router.ts`
- **ServiceNow integration** — Connects a project to a ServiceNow instance (OAuth, Basic Auth, or API Key) to sync agents into the CMDB, create incidents and GRC risk records, and view them in-app.  `web/src/features/servicenow/server/router.ts`
- **PostHog integration (trace export)** — Lets a project forward its analytics/metrics into the customer's own PostHog instance by storing an encrypted PostHog project API key and host.  `web/src/features/posthog-integration/posthog-integration-router.ts`
- **OTel/OTLP trace ingestion with vendor auto-parsing** — Public OpenTelemetry ingestion endpoints that accept OTLP traces and logs and automatically parse them into ANTS traces/observations, with dedicated parsers for CrewAI, Claude Code, GitHub Copilot, and OpenAI Codex plus generic GenAI semantic-convention support.  `web/src/features/otel/server/OtelIngestionProcessor.ts`

### llmops

- **Prompt Management (CRUD + versioning)** — Lets users create, version, organize, search, duplicate and delete reusable text and chat prompts, including composing prompts from other prompts via a prompt graph.  `web/src/features/prompts/server/routers/promptRouter.ts`
- **Prompt Labels & Protected Labels** — Users assign labels (e.g. production) to specific prompt versions to control which version is served, and can mark labels as protected so they require elevated permissions to move.  `web/src/features/prompts/server/routers/promptRouter.ts`
- **Prompts Public API + Redis Caching** — Public REST endpoints to fetch prompts by name (with version or label), list, create and update prompt versions from SDKs, backed by a Redis cache for low-latency retrieval.  `web/src/features/prompts/server/handlers/promptNameHandler.ts`
- **Prompt Tags** — Users tag prompts for organization and filtering across the prompt list.  `web/src/features/prompts/server/utils/updatePromptTags.ts`
- **Datasets & Dataset Items** — Users build and manage datasets of input/expected-output/metadata items used as test sets for experiments and evaluations.  `web/src/features/datasets/server/dataset-router.ts`
- **Dataset CSV Import** — Users upload CSV files to bulk-create dataset items, with column mapping to input/expected-output/metadata and a live preview before import.  `web/src/features/datasets/components/UploadDatasetCsv.tsx`
- **Dataset Runs & Run Comparison** — Users view dataset run results with aggregated latency, cost and score metrics, and compare multiple runs side-by-side.  `web/src/features/datasets/server/service.ts`
- **Remote Experiments (webhook-triggered runs)** — Users configure an external HTTP endpoint and default JSON payload on a dataset so they can trigger their own remote experiment pipeline against that dataset from the UI.  `web/src/features/datasets/server/dataset-router.ts`
- **Prompt Experiments (native dataset runs over prompts)** — Users run a selected prompt + model config over a dataset to produce a dataset run entirely inside the platform, validating that dataset item variables match the prompt's placeholders before running.  `web/src/features/experiments/server/router.ts`
- **LLM-as-a-Judge Evaluators (job configs)** — Users configure automated evaluators that run an LLM-as-judge over live traces or dataset runs, mapping trace fields to template variables and writing back scores.  `web/src/features/evals/server/router.ts`
- **Eval Templates (managed + custom)** — Users pick from built-in managed evaluator templates (Hallucination, Toxicity, RAGAS, etc.) or author and version their own prompt-based evaluation templates, validated with a live test model call.  `web/src/features/evals/server/router.ts`
- **Default Evaluation Model** — Users set a project-wide default LLM (provider/model/params) used by evaluators when no explicit model is chosen.  `web/src/features/evals/server/defaultEvalModelRouter.ts`
- **Batch Inference for LLM-as-Judge (fork-specific)** — When enabled, evaluator LLM calls are batched and sent through the provider's Batch API for ~50% cost savings (currently Anthropic).  `web/src/features/evals/server/router.ts`
- **FinOps Evaluation Recommendations (fork-specific)** — Evaluator creation can run in a FinOps 'recommendation' mode that evaluates a baseline model against comparison models over sampled traces to recommend a cheaper/better model, gated by an organization credit balance.  `web/src/features/evals/server/router.ts`
- **LLM Playground** — Interactive scratchpad where users compose chat/text prompts with variables, pick a model and params, attach tools and structured-output schemas, and stream completions.  `web/src/features/playground/server/chatCompletionHandler.ts`
- **Multi-Window Playground** — Users open multiple playground panes side-by-side to compare models/prompts, with window IDs persisted across refreshes and coordinated execution.  `web/src/features/playground/page/components/MultiWindowPlayground.tsx`
- **Playground <-> Prompt round-trip** — Users can jump from a saved prompt into the playground and save playground state back as a new prompt or new version.  `web/src/features/playground/page/components/SaveToPromptButton.tsx`
- **Scores & Manual Annotation** — Users manually annotate traces/observations/sessions with scores (numeric, categorical, boolean) plus comments via an annotation drawer.  `web/src/features/scores/components/AnnotateDrawer.tsx`
- **Score Configs** — Users define reusable score configurations (name, data type, numeric range or categorical buckets) that constrain manual annotation and queues.  `web/src/server/api/routers/scoreConfigs.ts`
- **Score Charts & Analytics** — Renders score distributions over time as numeric histograms or categorical timeseries charts.  `web/src/features/scores/components/TimeseriesChart.tsx`
- **Annotation Queues** — Users create queues of traces/observations/sessions to be human-annotated against a fixed set of score configs, then work through items one at a time.  `web/src/features/annotation-queues/server/annotationQueues.ts`
- **Annotation Queue Items & Completion** — Manage the items inside an annotation queue: bulk add, list with pending/unseen counts, complete, and delete.  `web/src/features/annotation-queues/server/annotationQueueItems.ts`
- **Annotation Queue Assignments** — Assign specific users to annotation queues so work can be distributed across a team.  `web/src/features/annotation-queues/server/annotationQueueAssignments.ts`
- **LLM Schemas (structured output)** — Users define reusable JSON schemas that constrain LLM structured output in the playground and evaluators.  `web/src/features/llm-schemas/server/router.ts`
- **LLM Tools (function/tool definitions)** — Users define reusable tool/function definitions (name, description, parameter JSON schema) to attach to playground and prompt model calls for tool calling.  `web/src/features/llm-tools/server/router.ts`
- **Model Definitions & Pricing** — Users define custom model entries (match pattern, tokenizer, per-usage-type prices) so the platform can match models and compute token usage and cost.  `web/src/server/api/routers/models.ts`
- **LLM API Keys / Provider Connections** — Users connect LLM providers (OpenAI, Anthropic, Azure, Bedrock, Vertex AI, Google AI Studio) by storing encrypted credentials, optional base URL, custom models and extra headers, and can test the connection before saving.  `web/src/features/llm-api-key/server/router.ts`

### observability

- **OpenTelemetry trace ingestion (OTLP /v1/traces)** — Public OTLP endpoint that accepts OpenTelemetry trace spans (JSON or protobuf, optionally gzip-compressed) from any instrumented app/SDK and converts them into AgenticAnts traces, observations (spans/generations/events), usage and cost data.  `web/src/pages/api/public/otel/v1/traces/index.ts`
- **OpenTelemetry log ingestion (OTLP /v1/logs)** — Public OTLP logs endpoint that ingests OTel log records (used by coding-agent CLIs like Claude Code and Codex that emit logs rather than spans) and turns each log into a trace + observation.  `web/src/pages/api/public/otel/v1/logs/index.ts`
- **Claude Code monitoring integration** — Translates Anthropic Claude Code OTel logs (api_request, tool_result, user_prompt, mcp/auth/hook/skill events, etc.) into traces and observations so users can monitor Claude Code usage, cost, and tool activity.  `web/src/features/otel/server/vendors/claudecode.ts`
- **OpenAI Codex CLI monitoring integration** — Ingests OpenAI Codex CLI OTLP logs (logs-only, event name carried in log body) and emits generations/spans/events so users can trace Codex API requests, tool results, and decisions.  `web/src/features/otel/server/vendors/codex.ts`
- **GitHub Copilot monitoring integration** — Detects and enriches GitHub Copilot telemetry (VS Code Copilot Chat, Copilot CLI, @github/copilot-sdk) from both gen_ai spans and copilot_chat.* logs, adding framework tags, agent name, and edit-feedback/survival metadata.  `web/src/features/otel/server/vendors/copilot.ts`
- **CrewAI Enterprise tracing integration** — Detects CrewAI Enterprise OTel batches and enriches traces/observations with crew/task/agent/LLM-call structure, canonical crew name, usage metrics, and a framework:crewai tag and agent registration.  `web/src/features/otel/server/vendors/crewai.ts`
- **Agent identity mapping & validation (agent_id)** — Extracts agent identity (ants_platform.agent.id/name/display_name) from spans, validates the agent_id format, and upserts an agent mapping to Postgres so traces and observations are attributable to named agents in the UI.  `web/src/features/otel/server/OtelIngestionProcessor.ts`
- **Agent graph / LangGraph trace view** — Renders an interactive node-edge graph of an agent's execution (e.g. LangGraph) inside a trace, letting users click nodes to jump to the corresponding observation.  `web/src/features/trace-graph-view/components/TraceGraphView.tsx`
- **Multimodal media attachments (upload/fetch)** — Lets users attach and retrieve media (images, audio, video, documents) referenced in trace/observation input, output, or metadata, via presigned S3 upload/download URLs.  `web/src/features/media/validation.ts`
- **Custom metrics query API (analytics dataModel)** — Declarative query layer over traces, observations, and scores that powers dashboards/metrics: users pick a view, dimensions, measures, aggregations, filters, and time granularity, compiled to ClickHouse SQL.  `web/src/features/query/dataModel.ts`

### shadow-ai

- **Shadow AI · AI Adoption dashboard** — The landing dashboard for the Shadow AI section: tracks org-wide AI adoption with KPI cards (active users, adoption rate, interactions, tools detected, unsanctioned tools, uploads, tokens), daily-active trend, sanctioned-vs-unsanctioned split, top apps, top departments, and per-tool/per-user/persona/activity-graph tabs.  `web/src/features/shadow-ai/server/adoptionRouter.ts`
- **AI Apps inventory (Web / Desktop / CLI tabs)** — Inventory of every AI application/destination discovered across the org, split into Web AI Tools, Desktop Apps, and CLI Tools tabs, each row showing users/interactions/uploads/sessions/devices, vendor, category, risk level, sanction status, and a per-app drill-down detail sheet.  `web/src/features/shadow-ai/server/router.ts`
- **App & CLI-tool sanctions (governance policy)** — Lets OWNER/AI_STEWARD classify each detected AI tool as SANCTIONED, TOLERATED, or UNSANCTIONED with an optional risk-level override and note; the org-wide decision flows into inventory rows, risk badges, and adoption sanction splits.  `web/src/features/shadow-ai/server/router.ts`
- **Internal Apps / custom-app registration** — Lets stewards register the org's own internal AI tools (matched by hostname/domain) so the browser extension and agent track them like public providers; supports custom icon upload and intercept/upload/websocket URL patterns.  `web/src/features/shadow-ai/server/router.ts`
- **Users discovery (Users table + User Detail)** — Lists every person observed using AI tools with their apps, interaction/upload counts, sessions, and last-active time, and a per-user detail page with identity, sanction posture, device list, network activity, daily activity heatmap, and paginated per-surface (app/browser/CLI) activity.  `web/src/features/shadow-ai/server/router.ts`
- **Devices & client-install fleet view** — Shows one row per physical device (merging a macOS agent with its sibling browser extensions) with hostname, OS, agent version, platform, owner, IP, last check-in, and health; a detail sheet exposes per-install capabilities, MDM/ES/NE extension state, permissions, directory attrs, network activity, and check-in history.  `web/src/features/shadow-ai/server/router.ts`
- **File-upload / data-exfiltration events drill-down** — Lets stewards see exactly which files were attached to which AI tool, by whom, through which surface (browser input, drag-drop, desktop picker, CLI read), with full file and process provenance.  `web/src/features/shadow-ai/server/router.ts`
- **Provider/tool registry & nomination workflow** — The catalog of detectable AI tools: org admins browse global built-ins, nominate new providers for review, track/cancel their nominations; ANTS registry admins review, configure intercept patterns, approve (promoting org rows to global), or reject across all orgs.  `web/src/features/shadow-ai/server/registryRouter.ts`
- **Public AI-tool registry distribution endpoints** — Read-only JSON endpoints the macOS agent and browser extensions fetch to learn which AI tools to detect (detection patterns, bundle IDs, intercept rules); the extension config additionally merges the org's internal apps and reporting/health/storage settings.  `web/src/pages/api/public/shadow-ai/registry/extension-config.json.ts`
- **Self-serve enrollment & project key management** — Lets admins issue short-lived enrollment tokens for the agent/extension and reveal, rotate, or revoke the project's Shadow AI API key pair from the Deployment & Keys settings; agents redeem tokens at a public endpoint to receive credentials.  `web/src/features/shadow-ai/server/enrollmentRouter.ts`
- **Enrollment script & client-artifact downloads** — Session-gated downloads that give admins a ready-to-run per-platform enroll/unenroll script (with credentials, hosts, and extension IDs pre-substituted) and presigned URLs to the macOS/Windows/Chrome/Edge/Firefox client installers.  `web/src/pages/api/shadow-ai/releases/enroll-script.ts`
- **Directory (IdP) integration — Okta / Entra ID** — Lets admins connect Okta or Azure AD (Entra) to enrich discovered users with department, job title, manager, and group data; supports test-connection, mapping preview, scheduled and on-demand sync, pause/resume, and disconnect.  `web/src/features/shadow-ai/server/directoryRouter.ts`
- **Shadow AI Settings / Configure (coverage overview & policy)** — The Configure section giving stewards a one-glance coverage answer (client counts, online status, MDM enrollment, extension/permission health, alerts) plus the policy lens over sanctions and internal tools, organized into Overview, Registry, Deployment & Keys, and Directory Integration sub-pages.  `web/src/pages/project/[projectId]/shadow-ai/settings/index.tsx`
