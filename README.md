# Letrar

Learn to read. Transform your path.

An offline-first literacy app for Brazilian youth and adults, built for Android and iOS. It aims to support reading, progressively integrated writing and practical mathematics without an account, advertising or a backend.

**Status: Phase 1 foundation implemented; acceptance pending recordings and device validation.** There are no literacy lessons yet. Six local narration files are still missing; development reports this explicitly and distribution checks fail. Educational effectiveness has not been validated.

## Implemented foundation

- Expo Router navigation and a three-step onboarding with local symbol selection.
- SQLite migration, atomic profile/preferences updates and onboarding resumption.
- Accessible initial components, font scaling, large touch targets and respectful error recovery.
- Central audio management, screen-reader-aware autoplay and a licensed-recording import/provider pipeline.
- Strict TypeScript, lint/format checks, Jest/RNTL, real desktop SQLite integration tests, Git hooks and GitHub Actions configuration.

## Run locally

Use Node 24.20.0 and npm 11.

```sh
npm ci
npm start
```

Use a compatible Expo Go for development or a development build. Expo Go/Metro access does not prove offline-from-installation behavior. Local native tools are needed for simulator/emulator execution; see [setup](docs/DEVELOPMENT.md).

```sh
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run test:database
npm run test:tools
npm run content:validate
npm run audio:inventory
```

`npm run release:check` intentionally fails until actual licensed/reviewed recordings are imported. [Audio instructions](tools/audio/README.md) explain how to supply them.

## Architecture and roadmap

Expo SDK 58 / React Native 0.88 / React 19.3, strict TypeScript, Expo Router, expo-sqlite, expo-audio and Zod. A modular mobile monolith separates presentation, application, domain and infrastructure.
See [product](docs/PRODUCT.md), [architecture](docs/ARCHITECTURE.md), [pedagogy](docs/PEDAGOGY.md), [roadmap](docs/ROADMAP.md), [backlog](docs/BACKLOG.md), [current status](docs/PROJECT_STATUS.md) and [Português](README.pt-BR.md).

## Limitations and licensing

No native APK/IPA, device/offline/accessibility certification, user studies or learning outcomes are claimed. No app publication or paid service was initiated. Development is AI-assisted with recorded decisions and review.
MIT for original code is proposed, pending owner confirmation; no license grant is implied. [Third-party notices](THIRD_PARTY_NOTICES.md) distinguish dependency licenses. The provisional commercial name has not been legally cleared.
