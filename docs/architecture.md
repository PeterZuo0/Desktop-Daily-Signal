# Planned Architecture

## Architecture Goal

Build a local-first desktop system that fetches technology news from curated sources, processes it into a digest locally, and renders the result in a fast dashboard without introducing unnecessary backend services.

## High-Level Structure

The planned system has two major layers:

- A desktop application shell built with Tauri and a React/Vite/TypeScript frontend.
- A local data pipeline that fetches, normalizes, deduplicates, ranks, and caches stories for the UI.

## Main Subsystems

### 1. Frontend Shell

Responsibilities:

- Render the dashboard UI.
- Show story cards, refresh state, and cache freshness.
- Request digest data from local application services.
- Open source links in the user's browser.

Planned shape:

- React UI for layout, cards, and interactions.
- Vite for development and build workflow.
- TypeScript for frontend data contracts and UI logic.
- Tauri bridge for desktop packaging and local integration.

### 2. Source Configuration

Responsibilities:

- Store the curated list of RSS feeds.
- Store any optional API sources and their configuration.
- Define source priority and metadata used by ranking.

Planned shape:

- Versioned configuration files in-repo for default sources.
- Clear separation between RSS definitions and API adapter settings.

### 3. RSS Ingestion

Responsibilities:

- Fetch RSS or Atom feeds from curated publishers.
- Parse feed entries into raw local records.
- Track fetch times and failures per source.

Design notes:

- RSS is the primary ingestion path and should be sufficient for the first working version.
- The ingestion layer should be resilient to feed errors and partial outages.

### 4. API Ingestion

Responsibilities:

- Pull supplementary stories from selected news APIs.
- Expand coverage when RSS does not adequately surface major stories.
- Translate provider-specific payloads into raw local records.

Design notes:

- APIs are secondary, not foundational.
- The system should remain usable even if API sources are disabled.

### 5. Normalization

Responsibilities:

- Convert raw RSS entries and API responses into a canonical story model.
- Align fields such as title, source, URL, timestamp, summary, image, and tags.
- Preserve source attribution and fetch metadata.

Canonical story model should support:

- unique local story identity,
- canonical article URL,
- source name and source type,
- published time and fetched time,
- summary text,
- image reference,
- ranking metadata,
- deduplication metadata.

### 6. Deduplication

Responsibilities:

- Detect when multiple sources are covering the same story.
- Group near-duplicate items into a single digest candidate.
- Preserve alternate source links or cluster evidence for ranking and inspection.

Planned approach:

- Start with deterministic rules: canonical URL comparison, normalized title similarity, and publish-time proximity.
- Prefer simple explainable heuristics before adding more advanced logic.

### 7. Ranking

Responsibilities:

- Produce the ordered digest shown in the dashboard.
- Balance recency, source importance, and duplicate density.
- Keep ranking rules understandable and tunable.

Planned approach:

- Use explicit local scoring signals rather than opaque models.
- Keep ranking inputs inspectable so future tuning is easy.

### 8. Caching and Local Persistence

Responsibilities:

- Store fetched raw entries, normalized stories, ranking output, and refresh metadata locally.
- Enable quick startup by loading the latest cached digest.
- Allow the app to remain useful when content sources are temporarily unavailable.

Persistence needs:

- source registry state,
- fetch history,
- normalized story records,
- dedupe cluster relationships,
- ranking snapshots,
- image references or cached media metadata.

### 9. Desktop Packaging and Runtime

Responsibilities:

- Bundle the app as a Tauri desktop application.
- Manage local startup behavior and desktop-safe file access.
- Keep runtime requirements minimal and self-contained.

## Data Flow

1. Load source configuration.
2. Fetch curated RSS feeds.
3. Fetch supplementary API sources if enabled.
4. Parse and store raw records locally.
5. Normalize all records into a canonical story model.
6. Deduplicate overlapping stories.
7. Rank resulting digest candidates.
8. Cache the ranked digest locally.
9. Render the digest in the desktop dashboard.

## Architectural Constraints

- No hosted backend services.
- No dependency on cloud-owned application state.
- No unnecessary microservices or internal API layers.
- Keep clear module boundaries between fetching, processing, persistence, and presentation.

## MVP Architecture Standard

The MVP architecture should be intentionally small. It only needs enough structure to support reliable local fetching, digest generation, and desktop presentation. Complexity should be added only when the existing boundaries prove insufficient.
