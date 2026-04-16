# Desktop Daily Signal

Desktop Daily Signal is a local-first desktop tech digest app for personal daily use. It is intended to aggregate major technology news through an RSS-first and API-assisted workflow, then normalize, deduplicate, rank, and cache stories locally before presenting them in a clean dashboard.

Implementation does not begin with app scaffolding. This repository starts with a harness-engineering workflow so product scope, architecture, design direction, and delivery phases are documented before code is built.

## Harness Documents

- `docs/agent.md`: agent rules, constraints, priorities, and working style
- `docs/product.md`: product purpose, user, use cases, features, and non-goals
- `docs/architecture.md`: planned system structure and data flow
- `docs/design.md`: dashboard UI and interaction direction
- `docs/tasks.md`: phased path from setup to MVP
- `docs/decisions.md`: accepted early technical decisions

## Current Status

The repository has entered Phase 1. The React + Vite + TypeScript frontend skeleton is in place, the dashboard shell renders a static preview digest, and the data pipeline boundaries exist as stub modules for later phases.

Tauri packaging has been prepared structurally through `src-tauri/`, but full Tauri bootstrap is deferred until the local Rust toolchain is installed.

## Commands

- `pnpm install`
- `pnpm dev`
- `pnpm test`
- `pnpm lint`
- `pnpm build`
