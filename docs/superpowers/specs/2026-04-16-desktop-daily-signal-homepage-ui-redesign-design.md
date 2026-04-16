# Desktop Daily Signal Homepage UI Redesign

## Status

Approved in conversation on 2026-04-16 for transition into implementation planning after user review of this written spec.

## Goal

Redesign the application UI so the visual system follows the approved reference design much more closely while preserving the current Desktop Daily Signal product framework.

This is not a product restructure. It is a UI-system replacement centered on the homepage and then propagated across the existing shell and secondary pages.

## Core Decision

The product keeps its current screen structure and interaction model:

- `Today` remains the default homepage.
- `Saved`, `Graph`, and `Settings` remain separate top-level destinations.
- the left rail remains an interest tree rather than a flat channel list,
- the right rail keeps a small `Ask Signal` / LLM entry instead of becoming a full assistant workspace.

The redesign changes the UI system, not the app's information architecture.

## Fixed Product Invariants

These constraints are non-negotiable for the redesign:

- preserve the current four-screen application structure,
- preserve the `Today` page as the first surface on launch,
- preserve the interest hierarchy model,
- preserve `Technology` as a top-level interest,
- preserve `AI` as a child topic under `Technology`,
- preserve `Building Materials` as a separate top-level interest,
- preserve a small LLM entry point in the UI,
- do not move graph exploration into the homepage as a primary module,
- do not turn the homepage into a research notebook or chat workspace.

Example interest tree shape to preserve:

- `Technology`
  - `AI`
  - future child topics such as `Chips`
- `Building Materials`

## Chosen Direction

The approved direction is `Soft Research Briefing`.

This means:

- inherit the reference design's disciplined grid, fine linework, spacing logic, and type hierarchy,
- keep a warm morning-digest tone rather than a cold archival or admin-dashboard tone,
- preserve a strong editorial reading rhythm on the homepage,
- avoid turning the app into a dense research ledger or a loose magazine layout.

## Scope

### In Scope

- redesign the application shell UI,
- redesign the `Today` page visual system and layout expression,
- restyle the interest tree to show clear parent-child hierarchy,
- restyle the utility rail while keeping it secondary,
- align `Saved`, `Graph`, and `Settings` to the same visual system,
- replace existing typography, spacing, border, panel, and card language where needed,
- define a consistent visual grammar for page chrome and content cards.

### Out of Scope

- changing route structure,
- changing page ownership or navigation hierarchy,
- changing the data model,
- changing the save flow,
- making `Ask Signal` a real LLM workspace,
- promoting graph interaction into the homepage,
- adding new product features to justify the redesign.

## Homepage Architecture To Preserve

The `Today` page keeps the current high-level framework:

### Left Rail

- interest tree,
- clear parent-child presentation,
- top-level interests remain limited and readable,
- child topics visibly subordinate to their parent.

This is where `AI` must appear under `Technology`, not as its own sibling category.

### Center Column

The center column keeps the editorial sequence:

1. morning header,
2. lead story,
3. ranked digest stream.

The center column must remain the dominant visual area.

### Right Rail

The right rail remains secondary utility. It may include:

- `Today's highlights`,
- `Saved today`,
- small `Ask Signal` entry,
- quick settings or compact status surfaces.

The right rail must not compete with the digest column for priority.

## Visual System Requirements

The redesign should follow the reference UI system closely enough that the result reads as the same family of design, not merely a themed derivative.

### Typography

- follow the reference's serif-forward editorial headline system,
- use serif for display and story headlines,
- use sans-serif for navigation, metadata, labels, controls, and settings UI,
- preserve strong hierarchy between lead headline, ranked headlines, metadata, and utility copy.

If the exact reference font assets are not already available in the repository, implementation planning must decide whether to:

- add the exact font assets, or
- adopt the closest acceptable equivalent while preserving the same hierarchy and tone.

### Spacing

- spacing should follow a tighter and more disciplined cadence than the current UI,
- panels and cards should feel structured and measured,
- the layout should not become cramped,
- the lead card should be the main controlled break in rhythm,
- ranked cards should stay compact and consistent.

### Surfaces And Separators

- organize UI with tonal layers and fine dividers,
- prefer thin borders and panel lines over heavy shadows,
- avoid excessive floating-card treatment,
- use warm light neutrals rather than stark white or dark-mode-first presentation.

### Overall Tone

The app should feel like:

- a morning briefing desk,
- a personal editorial workstation,
- a calm, high-signal reading environment.

The app should not feel like:

- a generic SaaS dashboard,
- a consumer social feed,
- a dense archival research system,
- a developer admin console.

## Component-Level Design Rules

### App Shell

The shell must be redesigned together with the homepage so the visual system is coherent across:

- sidebar,
- topbar,
- page headers,
- cards,
- utility panels.

It is not acceptable to redesign only the central `Today` content while leaving the shell in the old visual language.

### Interest Tree

The interest tree needs stronger hierarchy than the current implementation.

Required behavior in the visual design:

- top-level categories read as primary navigation context,
- child topics are visibly subordinate,
- indentation, typography, spacing, or line treatment should communicate the hierarchy,
- `AI` must read as part of `Technology`.

### Lead Story

The lead story remains the single dominant card on the homepage.

It should:

- use the strongest headline treatment on the page,
- feel editorial rather than dashboard-like,
- remain contained within the grid,
- preserve source/time/topic metadata and core actions.

### Ranked Story Cards

Ranked cards should:

- stay compact,
- use shorter serif headlines,
- keep summaries concise,
- avoid becoming equal in scale to the lead story,
- preserve rapid scanning.

### Utility Rail

The utility rail should:

- stay visually quieter than the digest stream,
- use the same design system,
- keep `Ask Signal` small and secondary,
- avoid oversized highlight cards or promotional behavior.

## Page Priorities

### Priority 1

Redesign:

- app shell,
- `Today` page.

This is the primary design and implementation focus.

### Priority 2

Visually align:

- `Saved`,
- `Graph`,
- `Settings`.

These pages should adopt the same typography, spacing, surface, and separator system even if their information architecture remains unchanged in this phase.

## Implementation Constraints

- prioritize the new UI system over reuse of old visual styles,
- do not preserve existing CSS patterns if they conflict with the new visual system,
- keep the current product framework intact,
- do not add new features as part of the redesign,
- avoid visual solutions that depend on heavy shadows, glass effects, or loud accent palettes,
- avoid flattening the interest hierarchy,
- avoid making the right rail louder than the main digest canvas.

## Acceptance Criteria

The redesign is successful when all of the following are true:

- opening the app reads immediately as a morning-briefing homepage rather than a generic dashboard,
- the left rail clearly shows hierarchical interests,
- `AI` is visibly subordinate to `Technology`,
- the center column has one clearly dominant lead story,
- the ranked story stream is compact and rhythmically consistent,
- the right rail remains secondary and calm,
- `Ask Signal` remains present but visually low-priority,
- the shell and page content share one coherent UI system,
- `Saved`, `Graph`, and `Settings` visually align with the same system,
- the result looks substantially closer to the approved reference design system than to the current implementation.

## Verification Focus For Implementation

Planning and implementation should explicitly verify:

- homepage hierarchy and scanning behavior,
- interest tree parent-child readability,
- lead-card dominance versus ranked-card density,
- utility rail visual restraint,
- consistency between shell and content areas,
- preservation of current product structure,
- no accidental promotion of `AI` to a top-level category.

## Risks To Watch During Planning

- reducing the work to a palette swap instead of a system redesign,
- keeping too much of the current spacing and card language,
- redesigning only the homepage center column while leaving the shell visually inconsistent,
- over-correcting into a rigid, dense archival style,
- accidentally breaking the interest hierarchy model while restyling the sidebar.

## Planning Handoff

The implementation plan for this redesign should assume:

- the product framework is already accepted,
- the design problem is primarily shell and page-level UI replacement,
- `Today` is the critical surface,
- exact visual-system decisions must remain consistent across all top-level pages,
- any unresolved font-asset choice should be treated as an explicit planning item rather than an implicit fallback.
