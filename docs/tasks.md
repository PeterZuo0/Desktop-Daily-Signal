# Implementation Phases

## Phase 0: Harness Foundation

Goal: define the project constraints, planning documents, and technical direction before app code begins.

Deliverables:

- `README.md`
- `docs/agent.md`
- `docs/product.md`
- `docs/architecture.md`
- `docs/design.md`
- `docs/tasks.md`
- `docs/decisions.md`

Exit criteria:

- the repository documents the product, architecture, design direction, and implementation path,
- the team can begin setup without re-deciding core scope.

## Phase 1: Repository and Desktop App Setup

Goal: bootstrap the project with the chosen stack and a minimal working desktop shell.

Work:

- initialize Vite with React and TypeScript,
- add Tauri and confirm local desktop packaging works,
- establish base folder structure for UI, data pipeline, and local persistence,
- set up linting, formatting, and basic test tooling appropriate for the stack,
- create a placeholder dashboard shell without real ingestion logic.

Exit criteria:

- the app runs locally as a Tauri desktop window,
- the project has a clean baseline structure for implementation work.

## Phase 2: Source Registry and Data Model

Goal: define the content contracts before ingestion becomes complex.

Work:

- create curated source configuration for RSS feeds,
- define optional API source configuration shape,
- define the canonical story model,
- define fetch metadata and cache metadata models,
- document ranking and deduplication input fields.

Exit criteria:

- source definitions and story contracts are stable enough for ingestion work.

## Phase 3: RSS-First Ingestion

Goal: fetch and parse curated RSS feeds locally.

Work:

- implement RSS or Atom fetching,
- parse entries into raw source records,
- handle feed-level errors and timeouts,
- persist fetch results and timestamps locally,
- expose a local service that returns collected raw entries.

Exit criteria:

- the app can pull stories from curated RSS sources and store them locally.

## Phase 4: API-Assisted Coverage

Goal: add secondary ingestion without making the product dependent on APIs.

Work:

- add one or more supplementary API adapters,
- normalize API responses into the shared raw record path,
- gate API use behind clear configuration,
- ensure RSS-only operation still works cleanly.

Exit criteria:

- the system can enrich coverage with APIs while remaining RSS-first.

## Phase 5: Normalization and Deduplication

Goal: convert incoming items into digest-ready story candidates.

Work:

- normalize all sources into the canonical story model,
- implement deterministic deduplication rules,
- group overlapping articles into digest candidates,
- preserve source attribution for duplicates.

Exit criteria:

- multiple source records can be merged into clean digest entries.

## Phase 6: Ranking and Local Cache

Goal: generate a usable digest that loads quickly on startup.

Work:

- implement ranking signals and scoring rules,
- store ranked digest snapshots locally,
- load cached digest data on app launch,
- surface freshness and stale-cache metadata to the UI.

Exit criteria:

- the app can open with a previously cached digest and update it locally.

## Phase 7: Dashboard UI

Goal: render the digest as a polished daily briefing.

Work:

- build the main dashboard layout,
- implement lead-story and story-stream presentation,
- create story cards with summary, image, source, and link,
- show loading, empty, stale, and refresh states,
- support opening articles in the browser.

Exit criteria:

- the user can open the app and meaningfully scan the daily digest.

## Phase 8: MVP Hardening

Goal: make the first version dependable for daily personal use.

Work:

- refine startup and refresh behavior,
- improve resilience around failing feeds and partial outages,
- verify desktop packaging for the target environment,
- tighten UI polish and readability,
- remove or defer any non-essential experiments.

Exit criteria:

- the app is stable enough to serve as a daily local tech digest.

## MVP Definition

MVP is complete when the desktop app can locally fetch curated technology news, normalize and deduplicate it, rank it into a digest, cache it, and present it in a clean dashboard with source links.
