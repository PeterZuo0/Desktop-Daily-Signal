# Agent Guide

## Purpose

This document defines how implementation agents should work in this repository before and during application development.

## Fixed Project Constraints

- Build a local desktop application for personal daily use.
- Keep the tech stack fixed: React, Vite, TypeScript, and Tauri.
- Use curated RSS feeds as the primary content source.
- Use supplementary news APIs only as fallback or coverage expansion.
- Perform normalization, deduplication, ranking, and caching locally.
- Package and run the product as a desktop app; do not plan for cloud deployment.
- Prefer simple architecture over service-heavy designs.

## Non-Negotiable Rules

- Do not replace or expand the chosen stack without an explicit decision entry.
- Do not introduce a hosted backend, remote database, or user account system.
- Do not turn the product into a general-purpose news platform or social app.
- Do not add implementation boilerplate that is not needed for the current phase.
- Do not optimize for scale beyond a single-user local desktop workload.

## Product Non-Goals

- Multi-user collaboration
- Cloud sync
- Push-to-web publishing
- CMS or editorial workflow tooling
- Community features, comments, likes, or sharing mechanics
- Complex recommendation systems that depend on cloud infrastructure

## Implementation Priorities

1. Establish the desktop shell and local project structure.
2. Build reliable local ingestion from curated RSS feeds.
3. Add API-assisted fallback without making APIs the primary dependency.
4. Define a clean normalized story model and deterministic deduplication.
5. Add ranking and caching so the digest is fast on launch and stable offline.
6. Build the dashboard UI around story cards, source links, and refresh status.
7. Polish packaging, resilience, and startup behavior after the MVP works.

## Expected Working Style

- Read the docs in `docs/` before making product decisions.
- Treat `docs/decisions.md` as the source of truth for accepted technical choices.
- Prefer small, verifiable changes over large speculative refactors.
- Keep logic deterministic and understandable; avoid opaque heuristics early.
- Document scope changes immediately when they affect product, architecture, or design.
- Favor local persistence, local scheduling, and local caching mechanisms.
- Use TypeScript for app-side logic by default; use Tauri-native code only where desktop integration requires it.

## Decision Discipline

- Record any meaningful architecture or tooling change in `docs/decisions.md`.
- If a proposed change weakens the local-first model, treat it as a major decision.
- If a feature adds significant complexity but does not improve the daily digest workflow, defer it.

## Definition of Success for Early Work

Early implementation should aim to produce a reliable daily digest app that:

- opens quickly on a local machine,
- shows a ranked set of major tech stories,
- links back to original sources,
- works from local cached data when fresh fetches are unavailable,
- and stays maintainable without unnecessary infrastructure.
