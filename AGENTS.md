# Letrar — working agreement

Read this file, docs/PROJECT_STATUS.md, docs/BACKLOG.md and relevant specifications before each task.

## Product and scope
Adult literacy for Brazilian youth and adults; pt-BR, Android and iOS, offline from installation, no account, ads, analytics or backend. Respect adults; never promise literacy outcomes.
Current authorization: Phase 0 only. Ask for approval before starting each subsequent phase. Do not initialize Expo or implement lessons during Phase 0.

## Proposed stack and architecture
React Native + Expo, Expo Router, strict TypeScript, npm, expo-sqlite, expo-audio, Zod. See ADRs; resolve exact versions against official SDK documentation before installation.
Modular mobile monolith. Domain must not import React, Expo or persistence libraries. SQL belongs in infrastructure; screens coordinate through application services. SQLite is persistent source of truth. Avoid speculative abstractions and global stores.

## Conventions
English code, filenames, tests, branches and Conventional Commits. Portuguese user content. Stable content IDs, runtime schemas, versioned non-destructive migrations, parameterized queries. No indiscriminate any, suppressed diagnostics or silent exceptions.
Create modules only when used; no empty scaffolding. Centralize branding and pt-BR resources.

## Accessibility and pedagogy
Essential actions need bundled repeatable audio, clear visual feedback and accessible labels/roles. Aim for 64 logical-unit touch targets. Support font enlargement, screen readers and reduced motion. No color-only feedback or gesture-only actions.
Separate instruction, question, hint, answer and feedback audio. Never reveal answers through narration. Isolated phonemes require reviewed recordings, not generic TTS.
All initial pedagogy is preliminary until EJA review. See docs/PEDAGOGY.md. Engagement is not mastery.

## Development and acceptance
No package.json or executable app exists yet. There are currently no npm development/test commands.
Phase 1 must introduce and document start, format:check, lint, typecheck, test, test:coverage and content:validate scripts.
Before completion: inspect diff, run applicable checks, record actual results, update status/backlog, commit coherent changes. Do not claim device, audio, accessibility or teaching validation without evidence.
Feature completion requires offline behavior, persistence/error handling, accessibility, relevant tests and reviewed content where applicable. Pending human/device validation stays explicit.

## Git, safety and autonomy
Only remote authorized: https://github.com/tavysmikael/letrar-mobile.git.
Use short branches and English Conventional Commits. Commits and pushes to this remote are authorized; do not force-push or bypass protection. Preserve user files, including existing .textClipping.
No paid services, production publication, visibility/security changes, destructive operations, personal-data collection or external transmission without approval.
Code license MIT requires owner confirmation; do not add LICENSE yet. Review asset licenses independently. Never commit credentials or real learner data.

## Continuation and review
docs/ROADMAP.md gates phases; docs/PHASE_1_PLAN.md defines next work. docs/ARCHITECTURE.md and docs/adr/ capture decisions. docs/TESTING.md defines checks.
At handoff report changes, evidence, Git state, limitations and next step. Review locally before push; PR when authentication permits. Do not claim production readiness.
