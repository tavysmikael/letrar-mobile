# Letrar — working agreement

Read this file, docs/PROJECT_STATUS.md, docs/BACKLOG.md and relevant specifications before each task.

## Product and scope

Adult literacy for Brazilian youth and adults; pt-BR, Android and iOS, offline from installation, no account, ads, analytics or backend. Respect adults; never promise literacy outcomes.
Current authorization: Phase 1 approved by the owner on 2026-12-06. Finish foundation work and its validation; do not implement lessons or start Phase 2 without approval.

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

Expo SDK 58, React Native 0.88, React 19.3, Node 24.20.0 and npm 11; use npm ci with the committed lockfile.
Development: npm start, npm run android, npm run ios.
Checks: npm run format:check, npm run lint, npm run typecheck, npm run test:coverage, npm run test:database, npm run test:tools, npm run content:validate.
Audio: npm run audio:inventory; tools/audio/README.md documents import/generation. npm run release:check must fail until all six actual recordings are licensed and approved. EAS preview/production enforce this gate; development deliberately permits missing assets with visible feedback.
Native tests remain pending; Hermes export is not a native build or device/offline verification. Jest coverage excludes Node integration executions; never report repository-wide 80% coverage based on the tiny onboarding domain.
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
