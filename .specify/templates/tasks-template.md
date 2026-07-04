---

description: "Task list template for feature implementation"
---

# Tasks: [FEATURE NAME]

**Input**: Design documents from `/specs/[###-feature-name]/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests (DOCUMENTED EXCEPTION)**: This is a static marketing + docs site with no unit-test suite. Static content (marketing pages, MDX docs) does NOT require unit tests; the quality gate is `npm run build` + `npm run lint` + manual render/link verification. Interactive logic (contact form, calculators, gated content, anything with branching behavior) MUST get tests — include those task(s) only for such logic.

**Organization**: Tasks are grouped by user story to enable independent implementation and verification of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Marketing pages**: `pages/*.tsx` (e.g., `pages/index.tsx`, `pages/privacy.tsx`)
- **Docs (Nextra MDX)**: `pages/docs/<section>/*.mdx` plus the parent `pages/docs/<section>/_meta.json` entry
- **Components**: `src/components/*.tsx` (shared primitives in `src/components/ui/`)
- **Supporting code**: `src/config/`, `src/data/`, `src/hooks/`, `src/lib/`, `src/types/`
- **Plumbing/config**: `next.config.js` (CSP, image domains), `theme.config.tsx`, `pages/api/*.ts`
- No `src/models/` or `tests/` trees exist by default; do not invent them. No `app/` directory (Pages Router only).

<!--
  ============================================================================
  IMPORTANT: The tasks below are SAMPLE TASKS for illustration purposes only.

  The /speckit-tasks command MUST replace these with actual tasks based on:
  - User stories from spec.md (with their priorities P1, P2, P3...)
  - Feature requirements from plan.md
  - Cross-cutting concerns from spec.md (SEO/sitemap, _meta.json, CSP/image domains,
    Vercel env vars, accessibility/responsive, legal-copy accuracy)

  Tasks MUST be organized by user story so each story can be:
  - Implemented independently
  - Verified independently (build + lint + manual render/link check)
  - Delivered as an incremental improvement to the live site

  DO NOT keep these sample tasks in the generated tasks.md file.
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Branch/scaffolding and shared assets

- [ ] T001 Create feature branch and confirm `npm install` + `npm run dev` run clean
- [ ] T002 [P] Add any shared content/data for this feature in `src/data/` and types in `src/types/`
- [ ] T003 [P] Add shared/reusable component scaffolding in `src/components/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared building blocks that MUST exist before any user story can be implemented

**[CRITICAL]**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your feature):

- [ ] T004 Add/extend shared layout or section wrapper in `src/components/`
- [ ] T005 [P] Add config/constants in `src/config/`
- [ ] T006 [P] Update `next.config.js` CSP / image domains if new embeds or remote images are needed
- [ ] T007 Add reusable hook(s) in `src/hooks/` or helpers in `src/lib/`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - [Title] (Priority: P1) [MVP]

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify on its own — e.g., "Run `npm run build`, open the page locally, confirm copy renders and links resolve"]

### Tests for User Story 1 (ONLY if this story adds interactive logic)

> **NOTE**: Static page/content tasks skip this. Include tests only for forms, calculators, gated content, or other branching logic.

- [ ] T010 [P] [US1] Test for [interactive logic, e.g., contact-form validation] in `src/components/[Component].test.tsx`

### Implementation for User Story 1

- [ ] T011 [P] [US1] Add marketing page in `pages/[page].tsx`
- [ ] T012 [P] [US1] Add section component in `src/components/[Section].tsx`
- [ ] T013 [US1] Wire content/data from `src/data/[file].ts` (depends on T011, T012)
- [ ] T014 [US1] Verify responsive layout (mobile + desktop) and accessibility (semantic markup, alt text)
- [ ] T015 [US1] `npm run build` + `npm run lint` clean; manual render + link check

**Checkpoint**: User Story 1 renders correctly and passes the build/lint/manual gate independently

---

## Phase 4: User Story 2 - [Title] (Priority: P2)

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify on its own]

### Implementation for User Story 2

- [ ] T016 [P] [US2] Add doc page in `pages/docs/[section]/[page].mdx`
- [ ] T017 [US2] Add the new page to `pages/docs/[section]/_meta.json` sidebar (REQUIRED or it is invisible)
- [ ] T018 [US2] Verify sidebar ordering, internal links, and MDX renders under `npm run build`

**Checkpoint**: User Stories 1 AND 2 both work independently

---

## Phase 5: User Story 3 - [Title] (Priority: P3)

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify on its own]

### Implementation for User Story 3

- [ ] T019 [P] [US3] Add component in `src/components/[Component].tsx`
- [ ] T020 [US3] Update `next.config.js` CSP / image domains for any new embed or remote image host
- [ ] T021 [US3] Verify embed renders and CSP does not block it

**Checkpoint**: All user stories independently functional

---

[Add more user story phases as needed, following the same pattern]

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] TXXX [P] Update `pages/sitemap.xml.tsx` / SEO metadata for new routes
- [ ] TXXX [P] Update customer-facing docs in `pages/docs/**` (no duplication of internal backend docs)
- [ ] TXXX Confirm Vercel Analytics + Speed Insights still wired; no new env vars left undocumented
- [ ] TXXX Verify legal-copy accuracy (pricing, claims) for any changed marketing copy
- [ ] TXXX Remove dead components, orphaned MDX, unused image assets
- [ ] TXXX Final `npm run build` + `npm run lint` + manual responsive/link pass

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 -> P2 -> P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May reuse US1 components but should be independently verifiable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May reuse US1/US2 components but should be independently verifiable

### Within Each User Story

- Tests (only for interactive logic) MUST be written and FAIL before implementing that logic
- Shared content/data and components before the page that consumes them
- New doc MDX file paired with its `_meta.json` entry
- Manual render/link check + build/lint before the story is considered done

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational completes, user stories can start in parallel (if team capacity allows)
- Components/pages in different files marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch independent file work for User Story 1 together:
Task: "Add marketing page in pages/[page].tsx"
Task: "Add section component in src/components/[Section].tsx"

# If the story has interactive logic, its test runs first:
Task: "Test for contact-form validation in src/components/[Component].test.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational ([CRITICAL] - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: `npm run build` + `npm run lint`, render the page, check links
5. Push to main (auto-deploys to prod) once verified — requires explicit approval

### Incremental Delivery

1. Complete Setup + Foundational -> Foundation ready
2. Add User Story 1 -> Verify -> Deploy (MVP)
3. Add User Story 2 -> Verify -> Deploy
4. Add User Story 3 -> Verify -> Deploy
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and verifiable via build + lint + manual render
- Tests are only required for interactive logic, not static content (documented exception)
- New doc pages are invisible without a parent `_meta.json` entry
- Pages Router only — never add an `app/` directory
- No UTF-8 emojis anywhere (use [MVP] / [CRITICAL] / [OK] / [FAIL])
- Pushing to main triggers a prod deploy — get explicit approval before pushing
- Avoid: vague tasks, same-file conflicts, cross-story dependencies that break independence
