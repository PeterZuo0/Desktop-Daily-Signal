# Desktop Daily Signal MVP Design

## Status

Approved in conversation on 2026-04-16 for transition into implementation planning.

## Goal

Define the first shippable version of Desktop Daily Signal as a local desktop morning tech digest that:

- opens as a native desktop app window,
- shows a curated daily digest immediately,
- sends one fixed-time daily desktop notification,
- allows lightweight saving of interesting articles,
- and turns saved articles into a lightweight personal knowledge workspace and graph.

This document locks the MVP boundary before implementation begins.

## Product Scope

### In Scope

- Local desktop application built with React, Vite, TypeScript, and Tauri
- Digest-first homepage for daily technology news
- Interest-driven recommendation structure
- Fixed once-per-day desktop notification
- Lightweight article save action
- Saved workspace for collected articles
- Top-level Graph page
- Top-level Settings page
- Local-first storage using JSON and Markdown
- LLM entry point as UI placeholder only

### Out of Scope for MVP

- Real LLM chat or agent workflows
- Real-time or high-frequency notifications
- Complex learning models for personalization
- Multi-user support
- Cloud sync
- Database-backed persistence
- Heavy graph interaction tooling
- Full research notebook/editor workflows

## Core Product Decisions

### Digest Model

- The homepage opens into `Today`, not into a specific interest category.
- The digest is the primary product surface.
- Default digest size is `10` stories, configurable in Settings.
- Un-saved articles are short-lived and only need lightweight cache treatment.

### Interest Model

- The recommendation model is `manual interest + save feedback`.
- Users define interests through:
  - themes,
  - companies,
  - products,
  - keywords.
- Interests are organized as a tree:
  - top-level interests are broad buckets,
  - child interests are narrower subtopics.
- The default first-run interest set should stay small.
  Initial examples:
  - `Technology`
  - `Building Materials`
- Example child category:
  - `Technology -> AI`

### Save Model

- Saving an article is lightweight and non-disruptive.
- Save feedback should:
  - show a small success response,
  - update `Saved today`,
  - not navigate away from the digest.
- Save processing is asynchronous.
- Only saved articles enter long-term knowledge storage and graph generation.

### Graph Model

- Saved content generates graph data around:
  - article,
  - company,
  - product,
  - person,
  - topic.
- The full Graph page is a top-level navigation destination.
- The Graph page opens in `Interest` view first.

### Settings Model

- Settings is a dedicated page, not a modal or drawer.
- MVP settings fields:
  - interest profile,
  - daily digest size,
  - notification time.

## Information Architecture

The MVP application contains four primary screens.

### 1. Today

Purpose:

- show the daily digest immediately on app open,
- support scanning,
- support refresh,
- support save,
- show lightweight access to saved knowledge and settings.

### 2. Saved

Purpose:

- act as the knowledge workspace for saved articles,
- show saved article list,
- show article-centric reading and summary view,
- show graph preview in context.

### 3. Graph

Purpose:

- provide a dedicated graph exploration surface,
- start from interest-level organization,
- show relationships between saved articles and extracted entities.

### 4. Settings

Purpose:

- let users edit interests,
- adjust digest count,
- set daily notification time.

## Page Designs

## Today Page

### Layout

Three-column desktop-first shell:

- left: interest tree,
- center: digest canvas,
- right: utility rail.

### Left Rail

The left rail is not a hardcoded news-channel list. It is the user's interest tree.

Contents:

- top-level interests,
- expandable or nested subcategories,
- control to add a new interest later.

This rail influences recommendation context but does not replace the digest homepage.

### Center Column

The center column uses a `lead-heavy editorial` rhythm.

Order:

1. Morning header
2. Lead story
3. Ranked digest stream

Morning header includes:

- date,
- freshness state,
- digest count,
- refresh action.

Lead story card includes:

- source,
- publish time,
- interest/topic indicator,
- large headline,
- short summary,
- save action,
- open article action,
- image.

Ranked story cards include:

- small thumbnail,
- topic chip,
- headline,
- one-line summary,
- save action,
- open action.

The center column must preserve quick scanning; it is not a long reading surface.

### Right Rail

The right rail is secondary utility, not equal-priority content.

MVP widgets:

- `Today's highlights`
- `Saved today`
- `Ask Signal` placeholder card
- quick digest/notification settings shortcuts

`Ask Signal` is a placeholder entry point only. It can open a future drawer later, but MVP does not provide real LLM conversation.

## Saved Page

### Layout

Three-column workspace inspired by the approved editorial workspace references:

- left: saved article list,
- center: summary-first article reading view,
- right: graph preview.

### Left Column

Saved articles list:

- recent saved items,
- searchable later if needed,
- supports selecting the active article.

### Center Column

The center column is article-first and summary-first.

Top of view:

- title,
- source,
- publish time,
- assigned interest,
- concise organized summary.

Below summary:

- article text excerpts,
- extracted metadata,
- supporting context,
- related notes or derived fields in future phases.

This area should feel like a reading workspace, not a generic feed card.

### Right Column

Graph preview does not begin as a complex interactive network.

It shows:

- company cards,
- product cards,
- person cards,
- topic cards,
- short relationship summary for the selected article.

## Graph Page

### Entry View

The Graph page opens in `Interest` view.

This means the user starts from a broad category such as:

- Technology
- Building Materials

and then drills into associated saved articles and extracted entities.

### Layout

Recommended structure:

- left: interest selector/filter rail,
- center: graph canvas or relationship overview area,
- right: selected node details and linked saved articles.

The MVP graph can stay structurally simple as long as the information model is clear.

## Settings Page

### Layout

Dedicated page with a stable settings navigation and form area.

Recommended sections:

- Interests
- Digest
- Notifications

### Fields

Interests:

- add top-level interest,
- add child interest,
- edit themes/companies/products/keywords.

Digest:

- daily story count.

Notifications:

- fixed daily notification time.

## Visual System

## Design Direction

The visual direction should strongly borrow from the approved local references rather than invent a new style family.

Primary reference mix:

- homepage: `morning_briefing` + `signal_daily_today_light_mode`
- saved workspace: `knowledge_workspace`

### Visual Principles

- light editorial first for the homepage
- serif-forward headlines
- sans-serif UI controls and metadata
- warm, paper-like light surfaces
- tonal layering instead of heavy borders
- compact utility chrome
- restrained interaction feedback

### Typography

Recommended direction:

- headline/display: Newsreader-class serif
- UI/meta/body controls: Manrope or Inter-class sans

### Tone

The product should feel like:

- a morning briefing desk,
- a personal editorial workspace,
- a calm, high-signal reading environment.

It should not feel like:

- a noisy consumer news app,
- a social feed,
- a developer admin dashboard.

### Card Discipline

Because the product is text-heavy, card sizing must stay disciplined.

- One dominant lead card
- Compact ranked cards below
- Right rail cards smaller than digest cards

This also aligns with the planned use of text measurement support later for digest cards.

## Storage Design

The MVP does not use a database.

### Storage Strategy

- JSON for structured application state, digest cache, saved metadata, graph structures
- Markdown for readable saved-article knowledge artifacts

### Rules

- un-saved articles do not enter long-term storage,
- saved articles are persisted,
- saved articles can store:
  - metadata,
  - summary,
  - extracted article text.

### Intent

This preserves a lightweight local-first system while leaving room for future LLM organization and conversation.

## Data Flow

### Digest Flow

1. Load interests and source configuration
2. Generate daily digest
3. Rank stories across interest context
4. Show digest on Today page
5. Cache digest locally

### Save Flow

1. User clicks save on a digest story
2. UI shows lightweight save confirmation
3. Article enters async save pipeline
4. Persist metadata, summary, and extracted text
5. Generate or update graph entities and relationships
6. Update Saved workspace and Graph page sources

## Error Handling

### Today Page

- stale digest must still render from cache
- refresh failures should not blank the page
- notification setup errors belong in Settings, not as blocking homepage errors

### Save Flow

- if save processing fails, show a lightweight error state and keep the user on the digest
- partial failures should not break the homepage

### Graph and Saved Views

- if graph data is incomplete, fall back to entity cards and relationship summaries
- if article text extraction is partial, retain summary and source metadata

## Testing Focus

Implementation should validate:

- Today page opens into the digest by default
- interest tree renders with a small default set
- save interaction is lightweight and does not navigate away
- saved workspace uses three-column structure
- graph page opens in interest view
- settings page exposes only approved MVP controls
- fixed daily notification settings are configurable
- cached digest renders when fresh fetches are unavailable

## Final MVP Boundary

The first implemented MVP is:

- a digest-first desktop app,
- with a clear editorial homepage,
- lightweight save-to-knowledge behavior,
- a three-column saved workspace,
- a dedicated graph page,
- and a dedicated settings page,
- while keeping LLM features visible only as future-facing placeholders.
