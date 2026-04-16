# Tauri Prep

This directory is reserved for the Rust/Tauri runtime that will package the
desktop application in later phases.

Phase 1 only prepares the repository structure so the frontend can evolve with a
clear handoff point to Tauri. Full Tauri bootstrap is intentionally deferred
because the local machine does not currently have the Rust toolchain (`cargo`
and `rustc`) installed.

Browser builds use fallback adapters.
Final desktop packaging and native notification/file adapters require Rust +
Tauri toolchain installation before execution.

Planned follow-up work:

- install Rust and Tauri prerequisites,
- initialize the Tauri application crate in this directory,
- wire the React/Vite frontend into the desktop runtime,
- add desktop commands and local persistence hooks as the data pipeline moves
  into native code.
