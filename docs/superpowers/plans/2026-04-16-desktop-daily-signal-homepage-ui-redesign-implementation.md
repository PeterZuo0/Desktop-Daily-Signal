# Desktop Daily Signal Homepage UI Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current UI language with the approved Soft Research Briefing system while preserving the existing product structure, especially the `Today` homepage, the four top-level routes, the hierarchical interest tree, and the small right-rail LLM entry.

**Architecture:** Keep the current React route structure and state model intact. Implement the redesign by introducing a reference-aligned typography stack, splitting the monolithic stylesheet into focused layers, rebuilding the shell and `Today` page with clearer editorial structure, then visually aligning `Saved`, `Graph`, and `Settings` with the same token and panel system. The interest hierarchy remains data-driven from `defaultInterests`, with `AI` rendered only as a child of `Technology`.

**Tech Stack:** React 19, Vite 8, TypeScript 6, Vitest, React Testing Library, `react-router-dom`, `@fontsource/newsreader`, `@fontsource/manrope`, existing local data/state modules, and the current CSS-based styling approach.

---

## File Structure

### Existing files to modify

- `package.json`
- `pnpm-lock.yaml`
- `src/main.tsx`
- `src/components/layout/AppSidebar.tsx`
- `src/components/layout/AppTopbar.tsx`
- `src/components/layout/UtilityRail.tsx`
- `src/components/today/LeadStoryCard.tsx`
- `src/components/today/DigestStoryCard.tsx`
- `src/components/today/TodayHighlightsCard.tsx`
- `src/components/today/AskSignalCard.tsx`
- `src/components/today/SaveFeedback.tsx`
- `src/pages/TodayPage.tsx`
- `src/pages/SavedPage.tsx`
- `src/pages/GraphPage.tsx`
- `src/pages/SettingsPage.tsx`
- `src/components/saved/SavedArticleSummaryPane.tsx`
- `src/styles/app.css`
- `src/test/app-shell.test.tsx`
- `src/test/today-page.test.tsx`
- `src/test/save-flow.test.tsx`
- `src/test/saved-page.test.tsx`

### New files to create

- `src/components/layout/InterestTreeNav.tsx`
- `src/components/layout/PageIntro.tsx`
- `src/components/today/MorningDigestHeader.tsx`
- `src/components/today/SavedTodayCard.tsx`
- `src/components/today/QuickSettingsCard.tsx`
- `src/styles/theme.css`
- `src/styles/shell.css`
- `src/styles/today.css`
- `src/styles/pages.css`
- `src/test/sidebar-interest-tree.test.tsx`

### File responsibilities

- `src/styles/theme.css`: font imports, CSS custom properties, root colors, typography tokens, and page canvas defaults.
- `src/styles/shell.css`: `AppLayout`, `AppSidebar`, `AppTopbar`, navigation, and sidebar interest-tree styling.
- `src/styles/today.css`: `Today` header, lead story, ranked cards, utility rail, save feedback, and right-rail widgets.
- `src/styles/pages.css`: shared secondary-page intros, panel surfaces, and visual alignment for `Saved`, `Graph`, and `Settings`.
- `src/components/layout/InterestTreeNav.tsx`: recursive read-only interest tree for the sidebar, explicitly showing `Technology -> AI`.
- `src/components/layout/PageIntro.tsx`: shared intro block for secondary pages so the shell language stays coherent.
- `src/components/today/MorningDigestHeader.tsx`: dedicated Today-page header with date, freshness, story count, and supporting editorial copy.
- `src/components/today/SavedTodayCard.tsx`: separate small utility-rail card for saved-count status.
- `src/components/today/QuickSettingsCard.tsx`: compact digest-size and notification-time card without introducing new settings behavior.

## Task 1: Rebuild The Shell Around Reference Typography And A Hierarchical Sidebar

**Files:**
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`
- Modify: `src/main.tsx`
- Modify: `src/components/layout/AppSidebar.tsx`
- Modify: `src/components/layout/AppTopbar.tsx`
- Modify: `src/styles/app.css`
- Create: `src/components/layout/InterestTreeNav.tsx`
- Create: `src/styles/theme.css`
- Create: `src/styles/shell.css`
- Test: `src/test/app-shell.test.tsx`
- Create: `src/test/sidebar-interest-tree.test.tsx`

- [ ] **Step 1: Add the reference typography dependencies**

Run:

```bash
pnpm add @fontsource/newsreader @fontsource/manrope
```

Expected: `package.json` and `pnpm-lock.yaml` include the new font dependencies with exit code `0`.

- [ ] **Step 2: Write the failing sidebar hierarchy test**

```tsx
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '../App';

describe('Sidebar interest tree', () => {
  it('renders AI as a child topic under Technology in the primary sidebar', () => {
    window.location.hash = '#/';

    render(<App />);

    const interestRegion = screen.getByRole('region', { name: /Interest tree/i });
    const technologyBranch = within(interestRegion)
      .getByText('Technology')
      .closest('li');

    expect(technologyBranch).not.toBeNull();
    expect(within(technologyBranch!).getByText('AI')).toBeInTheDocument();
    expect(within(interestRegion).getByText('Building Materials')).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Strengthen the shell smoke test so the chrome survives the redesign**

Update `src/test/app-shell.test.tsx` so it still checks route navigation and also asserts the topbar status remains visible:

```tsx
expect(screen.getByText(/Daily notification 08:30/i)).toBeInTheDocument();
```

- [ ] **Step 4: Run the shell tests to verify the hierarchical sidebar is missing**

Run:

```bash
pnpm test -- src/test/app-shell.test.tsx src/test/sidebar-interest-tree.test.tsx
```

Expected: FAIL because the current sidebar only renders a flat interest list and does not expose an `Interest tree` region.

- [ ] **Step 5: Implement the shell rebuild with font imports, theme tokens, and recursive interest markup**

Update `src/main.tsx` to load the font assets before the CSS files:

```tsx
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/600.css';
import '@fontsource/newsreader/400.css';
import '@fontsource/newsreader/600.css';
```

Create `src/components/layout/InterestTreeNav.tsx`:

```tsx
import type { InterestNode } from '../../types/interest';

interface InterestTreeNavProps {
  interests: InterestNode[];
}

function InterestTreeBranch({ node }: { node: InterestNode }) {
  return (
    <li className="interest-tree__item">
      <div className="interest-tree__label">
        <span>{node.name}</span>
        {node.type === 'subCategory' ? (
          <span className="interest-tree__tag">Subtopic</span>
        ) : null}
      </div>
      {node.children.length > 0 ? (
        <ul className="interest-tree__children">
          {node.children.map((child) => (
            <InterestTreeBranch key={child.id} node={child} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function InterestTreeNav({ interests }: InterestTreeNavProps) {
  return (
    <div aria-labelledby="interest-tree-title" className="interest-tree" role="region">
      <div className="app-sidebar__section-head">
        <p className="app-sidebar__section-label">Focus</p>
        <h2 className="app-sidebar__section-title" id="interest-tree-title">
          Interest tree
        </h2>
      </div>
      <ul className="interest-tree__root">
        {interests.map((interest) => (
          <InterestTreeBranch key={interest.id} node={interest} />
        ))}
      </ul>
    </div>
  );
}
```

Wire it into `AppSidebar.tsx` and keep the route nav separate from the interest tree:

```tsx
<aside className="app-sidebar" aria-label="Primary">
  <div className="app-sidebar__brand">
    <p className="app-sidebar__eyebrow">Desktop Daily Signal</p>
    <p className="app-sidebar__title">Signal</p>
  </div>
  <nav className="app-sidebar__nav" aria-label="Primary navigation">
    ...
  </nav>
  <InterestTreeNav interests={interests} />
</aside>
```

Create `src/styles/theme.css` with the new token and font system:

```css
:root {
  color-scheme: light;
  --font-ui: 'Manrope', 'Segoe UI Variable', 'Segoe UI', sans-serif;
  --font-editorial: 'Newsreader', 'Georgia', serif;
  --surface-canvas: #fcfaf6;
  --surface-chrome: #ebe1d3;
  --surface-panel: #f3ece3;
  --surface-content: #f8f3ec;
  --line-soft: #d6cbbc;
  --line-strong: #cdbfad;
  --text-strong: #2f2924;
  --text-muted: #6b6158;
  font-family: var(--font-ui);
  background: linear-gradient(180deg, #f7f1e8 0%, #f1ebe2 100%);
  color: var(--text-strong);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

body {
  min-height: 100vh;
  background: transparent;
  color: inherit;
}
```

Create `src/styles/shell.css` with the thin-divider, low-shadow shell treatment and hierarchical sidebar classes:

```css
.app-frame {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr);
  gap: 18px;
  padding: 16px 18px;
}

.app-sidebar,
.app-topbar {
  background: var(--surface-panel);
  border: 1px solid var(--line-soft);
  box-shadow: none;
}

.app-sidebar__title,
.app-topbar__title,
.page-title,
.saved-panel__title,
.settings-card__title {
  font-family: var(--font-editorial);
}

.interest-tree__root,
.interest-tree__children {
  display: grid;
  gap: 8px;
}

.interest-tree__children {
  padding-left: 14px;
  border-left: 1px solid var(--line-soft);
}
```

Turn `src/styles/app.css` into a simple import hub:

```css
@import './theme.css';
@import './shell.css';
@import './today.css';
@import './pages.css';
```

- [ ] **Step 6: Run the shell tests to verify the new shell passes**

Run:

```bash
pnpm test -- src/test/app-shell.test.tsx src/test/sidebar-interest-tree.test.tsx
```

Expected: PASS with `2 passed`.

- [ ] **Step 7: Commit**

```bash
git add package.json pnpm-lock.yaml src/main.tsx src/components/layout/AppSidebar.tsx src/components/layout/AppTopbar.tsx src/components/layout/InterestTreeNav.tsx src/styles/app.css src/styles/theme.css src/styles/shell.css src/test/app-shell.test.tsx src/test/sidebar-interest-tree.test.tsx
git commit -m "feat: rebuild shell with hierarchical interest tree"
```

## Task 2: Recompose Today Around A Soft Research Briefing Header And Editorial Story Cards

**Files:**
- Modify: `src/pages/TodayPage.tsx`
- Modify: `src/components/today/LeadStoryCard.tsx`
- Modify: `src/components/today/DigestStoryCard.tsx`
- Create: `src/components/today/MorningDigestHeader.tsx`
- Modify: `src/styles/today.css`
- Test: `src/test/today-page.test.tsx`

- [ ] **Step 1: Write the failing Today-page test for the new editorial header**

Update `src/test/today-page.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import App from '../App';

describe('Today page', () => {
  afterEach(() => {
    window.location.hash = '#/';
  });

  it('renders the morning digest header and editorial lead story hierarchy', () => {
    window.location.hash = '#/';

    render(<App />);

    expect(screen.getByText(/Freshness/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Morning Signal/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /AI chipmakers race/i })).toBeInTheDocument();
    expect(screen.getByText("Today's highlights")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the Today-page test to verify the new header is missing**

Run:

```bash
pnpm test -- src/test/today-page.test.tsx
```

Expected: FAIL because the page does not yet render the new `Freshness`-style header block or the revised card anatomy.

- [ ] **Step 3: Build the dedicated Today header and rework the lead/ranked cards**

Create `src/components/today/MorningDigestHeader.tsx`:

```tsx
import { formatDashboardDate } from '../../lib/date';

interface MorningDigestHeaderProps {
  generatedAt: string;
  freshnessLabel: string;
  storyCount: number;
}

export function MorningDigestHeader({
  generatedAt,
  freshnessLabel,
  storyCount,
}: MorningDigestHeaderProps) {
  return (
    <header className="morning-digest-header">
      <div className="morning-digest-header__copy">
        <p className="page-eyebrow">Today</p>
        <h1 className="page-title">Morning Signal</h1>
        <p className="page-copy">
          A calm morning brief organized for fast scanning, local reading, and
          lightweight saving.
        </p>
      </div>
      <dl className="morning-digest-header__meta">
        <div>
          <dt>Edition</dt>
          <dd>{formatDashboardDate(new Date(generatedAt))}</dd>
        </div>
        <div>
          <dt>Freshness</dt>
          <dd>{freshnessLabel}</dd>
        </div>
        <div>
          <dt>Stories</dt>
          <dd>{storyCount}</dd>
        </div>
      </dl>
    </header>
  );
}
```

Use it in `TodayPage.tsx`:

```tsx
<section className="today-layout">
  <div className="today-main">
    <MorningDigestHeader
      freshnessLabel={digest.freshnessLabel}
      generatedAt={digest.generatedAt}
      storyCount={digest.storyCount}
    />
    {saveFeedback ? <SaveFeedback message={saveFeedback} /> : null}
    {leadStory ? <LeadStoryCard item={leadStory} onSave={saveStory} /> : null}
    <div className="today-stream">
      {rankedStories.map((item) => (
        <DigestStoryCard key={item.id} item={item} onSave={saveStory} />
      ))}
    </div>
  </div>
  <UtilityRail items={digestItems.slice(0, 3)} />
</section>
```

Rework `LeadStoryCard.tsx` so it uses the new typography and panel anatomy:

```tsx
<article className="story-card story-card--lead">
  <div className="story-card__content">
    <div className="story-card__meta">
      <span>{item.sourceName}</span>
      <span>{formatPublishTime(item.publishedAt)}</span>
      <span>{item.readTimeMinutes} min read</span>
    </div>
    <MeasuredHeadline
      as="h2"
      className="story-card__title"
      fontFamily="Newsreader"
      fontSize={34}
      maxLines={3}
      text={item.title}
      width={620}
    />
    <p className="story-card__summary">{item.summary}</p>
    ...
  </div>
  <div className="story-card__thumb" ... />
</article>
```

Do the same in `DigestStoryCard.tsx`, but keep the ranked cards shorter and denser:

```tsx
<MeasuredHeadline
  as="h3"
  className="story-card__title story-card__title--ranked"
  fontFamily="Newsreader"
  fontSize={21}
  maxLines={2}
  text={item.title}
  width={440}
/>
```

Create `src/styles/today.css` and define the editorial card rhythm:

```css
.today-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 268px;
  gap: 14px;
}

.morning-digest-header,
.story-card,
.utility-rail__card,
.save-feedback {
  border: 1px solid var(--line-soft);
  background: var(--surface-content);
  box-shadow: none;
}

.story-card--lead {
  grid-template-columns: minmax(0, 1fr) 240px;
}

.story-card__title {
  font-family: var(--font-editorial);
  line-height: 1.05;
}

.story-card__title--ranked {
  font-size: 1.35rem;
}
```

- [ ] **Step 4: Run the Today-page test to verify the redesign passes**

Run:

```bash
pnpm test -- src/test/today-page.test.tsx
```

Expected: PASS with `1 passed`.

- [ ] **Step 5: Commit**

```bash
git add src/pages/TodayPage.tsx src/components/today/LeadStoryCard.tsx src/components/today/DigestStoryCard.tsx src/components/today/MorningDigestHeader.tsx src/styles/today.css src/test/today-page.test.tsx
git commit -m "feat: redesign today page editorial hierarchy"
```

## Task 3: Split The Utility Rail Into Smaller Cards And Preserve The Lightweight Save Flow

**Files:**
- Modify: `src/components/layout/UtilityRail.tsx`
- Modify: `src/components/today/TodayHighlightsCard.tsx`
- Modify: `src/components/today/AskSignalCard.tsx`
- Modify: `src/components/today/SaveFeedback.tsx`
- Create: `src/components/today/SavedTodayCard.tsx`
- Create: `src/components/today/QuickSettingsCard.tsx`
- Modify: `src/styles/today.css`
- Test: `src/test/save-flow.test.tsx`
- Modify: `src/test/today-page.test.tsx`

- [ ] **Step 1: Write the failing utility-rail expectation**

Extend `src/test/today-page.test.tsx` so the redesigned rail must expose a dedicated saved widget:

```tsx
expect(screen.getByRole('heading', { name: /Saved today/i })).toBeInTheDocument();
expect(screen.getByRole('heading', { name: /Ask Signal/i })).toBeInTheDocument();
```

- [ ] **Step 2: Strengthen the save-flow test so it proves the save interaction stays on Today**

Update `src/test/save-flow.test.tsx`:

```tsx
expect(screen.getByRole('heading', { name: /Morning Signal/i })).toBeInTheDocument();
expect(screen.getByRole('heading', { name: /Saved today/i })).toBeInTheDocument();
```

- [ ] **Step 3: Run the Today and save-flow tests to verify the dedicated saved card is missing**

Run:

```bash
pnpm test -- src/test/today-page.test.tsx src/test/save-flow.test.tsx
```

Expected: FAIL because the current rail does not have a dedicated `Saved today` card.

- [ ] **Step 4: Break the utility rail into smaller reference-aligned cards**

Create `src/components/today/SavedTodayCard.tsx`:

```tsx
interface SavedTodayCardProps {
  savedTodayCount: number;
}

export function SavedTodayCard({ savedTodayCount }: SavedTodayCardProps) {
  return (
    <section className="utility-rail__card utility-rail__card--compact">
      <p className="utility-rail__eyebrow">Library</p>
      <h2 className="utility-rail__title utility-rail__title--compact">Saved today</h2>
      <p className="utility-rail__saved-count">{savedTodayCount} articles saved today</p>
    </section>
  );
}
```

Create `src/components/today/QuickSettingsCard.tsx`:

```tsx
interface QuickSettingsCardProps {
  digestSize: number;
  notificationTime: string;
}

export function QuickSettingsCard({
  digestSize,
  notificationTime,
}: QuickSettingsCardProps) {
  return (
    <section className="utility-rail__card utility-rail__card--compact">
      <p className="utility-rail__eyebrow">Settings</p>
      <h2 className="utility-rail__title utility-rail__title--compact">Quick settings</h2>
      <p className="utility-rail__story-meta">Digest size: {digestSize}</p>
      <p className="utility-rail__story-meta">Notify at {notificationTime}</p>
    </section>
  );
}
```

Update `UtilityRail.tsx`:

```tsx
import { AskSignalCard } from '../today/AskSignalCard';
import { QuickSettingsCard } from '../today/QuickSettingsCard';
import { SavedTodayCard } from '../today/SavedTodayCard';
import { TodayHighlightsCard } from '../today/TodayHighlightsCard';

export function UtilityRail({ items }: UtilityRailProps) {
  const { savedTodayCount, settings } = useAppState();

  return (
    <aside className="utility-rail" aria-label="Utility">
      <TodayHighlightsCard items={items} />
      <SavedTodayCard savedTodayCount={savedTodayCount} />
      <AskSignalCard />
      <QuickSettingsCard
        digestSize={settings.digestSize}
        notificationTime={settings.notificationTime}
      />
    </aside>
  );
}
```

Shrink `AskSignalCard.tsx` so it stays secondary:

```tsx
<section className="utility-rail__card utility-rail__card--compact">
  <p className="utility-rail__eyebrow">Assistant</p>
  <h2 className="utility-rail__title utility-rail__title--compact">Ask Signal</h2>
  <p className="utility-rail__copy utility-rail__copy--compact">
    Placeholder-only for now. Digest and knowledge views stay primary.
  </p>
  <button className="utility-rail__button" type="button">
    Opening soon
  </button>
</section>
```

Simplify `TodayHighlightsCard.tsx` so it no longer owns the saved-count line:

```tsx
<section className="utility-rail__card">
  <p className="utility-rail__eyebrow">Today&apos;s highlights</p>
  <div className="utility-rail__stack">
    ...
  </div>
</section>
```

Refine the compact-card styles in `src/styles/today.css`:

```css
.utility-rail {
  display: grid;
  align-content: start;
  gap: 10px;
}

.utility-rail__card--compact {
  gap: 10px;
  padding: 14px;
}

.utility-rail__title--compact {
  font-size: 1.35rem;
  line-height: 1.08;
}

.save-feedback {
  padding: 12px 14px;
  border: 1px solid var(--line-strong);
  background: var(--surface-panel);
  color: var(--text-strong);
}
```

- [ ] **Step 5: Run the Today and save-flow tests to verify the rail and save flow pass**

Run:

```bash
pnpm test -- src/test/today-page.test.tsx src/test/save-flow.test.tsx
```

Expected: PASS with `2 passed`.

- [ ] **Step 6: Commit**

```bash
git add src/components/layout/UtilityRail.tsx src/components/today/TodayHighlightsCard.tsx src/components/today/AskSignalCard.tsx src/components/today/SaveFeedback.tsx src/components/today/SavedTodayCard.tsx src/components/today/QuickSettingsCard.tsx src/styles/today.css src/test/today-page.test.tsx src/test/save-flow.test.tsx
git commit -m "feat: split utility rail into compact briefing cards"
```

## Task 4: Align Saved, Graph, And Settings With The Same Shell And Page-Intro System

**Files:**
- Create: `src/components/layout/PageIntro.tsx`
- Modify: `src/pages/SavedPage.tsx`
- Modify: `src/pages/GraphPage.tsx`
- Modify: `src/pages/SettingsPage.tsx`
- Modify: `src/components/saved/SavedArticleSummaryPane.tsx`
- Create: `src/styles/pages.css`
- Test: `src/test/saved-page.test.tsx`

- [ ] **Step 1: Write the failing Saved-page test for the new shared page intro**

Update `src/test/saved-page.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '../App';

describe('Saved page', () => {
  it('renders the saved workspace with a shared page intro and three-column layout', () => {
    window.location.hash = '#/saved';

    render(<App />);

    expect(screen.getByText(/Browse saved reporting and derived knowledge/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Saved Articles/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Article Summary/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Related Entities/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Re-run the existing graph and settings tests unchanged**

No new assertions are required yet; use them as guardrails so the page-level visual refactor does not break content contracts.

- [ ] **Step 3: Run the secondary-page tests to verify the saved intro is missing**

Run:

```bash
pnpm test -- src/test/saved-page.test.tsx src/test/graph-page.test.tsx src/test/settings-page.test.tsx
```

Expected: FAIL because `SavedPage` does not yet render the new shared intro copy.

- [ ] **Step 4: Introduce the shared page intro and align the secondary pages**

Create `src/components/layout/PageIntro.tsx`:

```tsx
interface PageIntroProps {
  eyebrow: string;
  title: string;
  copy: string;
}

export function PageIntro({ eyebrow, title, copy }: PageIntroProps) {
  return (
    <div className="page-intro">
      <p className="page-eyebrow">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      <p className="page-copy">{copy}</p>
    </div>
  );
}
```

Wrap `SavedPage.tsx` in the same shell structure as the other routes:

```tsx
import { PageIntro } from '../components/layout/PageIntro';

export function SavedPage() {
  ...
  return (
    <section className="page-shell">
      <PageIntro
        copy="Browse saved reporting and derived knowledge without leaving the editorial workspace."
        eyebrow="Saved"
        title="Knowledge Library"
      />
      <div className="saved-layout">
        ...
      </div>
    </section>
  );
}
```

Refactor `GraphPage.tsx` and `SettingsPage.tsx` to use `PageIntro` instead of hand-written intro blocks:

```tsx
<section className="page-shell">
  <PageIntro
    eyebrow="Graph"
    title="Knowledge Graph"
    copy="Start from an interest, then inspect the saved articles and extracted entities connected to that area."
  />
  <div className="graph-layout">...</div>
</section>
```

```tsx
<section className="page-shell">
  <PageIntro
    eyebrow="Preferences"
    title="Settings"
    copy="Adjust the interest profile, digest count, and daily notification time for the morning briefing."
  />
  <div className="settings-grid">...</div>
</section>
```

Update the secondary components so they inherit the same editorial tone:

```tsx
<MeasuredHeadline
  as="h3"
  className="saved-summary__title"
  fontFamily="Newsreader"
  fontSize={28}
  maxLines={3}
  text={article.title}
  width={560}
/>
```

Create `src/styles/pages.css`:

```css
.page-shell,
.saved-layout,
.graph-layout,
.settings-grid {
  display: grid;
  gap: 14px;
}

.page-intro,
.saved-panel,
.graph-panel,
.settings-card {
  background: var(--surface-panel);
  border: 1px solid var(--line-soft);
  box-shadow: none;
}

.saved-panel__title,
.settings-card__title {
  font-family: var(--font-editorial);
}
```

Preserve the hierarchical settings tree and ensure `AI` remains nested under `Technology`; this task is visual alignment, not data reshaping.

- [ ] **Step 5: Run the secondary-page tests to verify the alignment work passes**

Run:

```bash
pnpm test -- src/test/saved-page.test.tsx src/test/graph-page.test.tsx src/test/settings-page.test.tsx
```

Expected: PASS with `3 passed`.

- [ ] **Step 6: Commit**

```bash
git add src/components/layout/PageIntro.tsx src/pages/SavedPage.tsx src/pages/GraphPage.tsx src/pages/SettingsPage.tsx src/components/saved/SavedArticleSummaryPane.tsx src/styles/pages.css src/test/saved-page.test.tsx
git commit -m "feat: align secondary pages with briefing design system"
```

## Task 5: Run Full Verification And Manual UI Checks

**Files:**
- No code changes required unless verification reveals a defect

- [ ] **Step 1: Run the full automated test suite**

Run:

```bash
pnpm test
```

Expected: all Vitest suites pass.

- [ ] **Step 2: Run lint**

Run:

```bash
pnpm lint
```

Expected: exit code `0`.

- [ ] **Step 3: Run the production build**

Run:

```bash
pnpm build
```

Expected: Vite production build succeeds with exit code `0`.

- [ ] **Step 4: Perform the manual UI verification checklist**

Check all of the following in the browser build:

- `Today` opens first and reads as a morning-briefing surface rather than a generic dashboard.
- The sidebar shows `Technology` as a top-level branch and `AI` as a visible child branch.
- The topbar, sidebar, and Today canvas all use the same font, spacing, line, and panel system.
- The center column has one dominant lead story and a tighter ranked-card stream below it.
- The right rail contains `Today's highlights`, `Saved today`, a small `Ask Signal` entry, and compact settings/status content.
- Saving an article keeps the user on `Today` and updates the dedicated saved card.
- `Saved`, `Graph`, and `Settings` read as part of the same design family, not leftover pages from the old theme.

- [ ] **Step 5: If verification exposes visual drift, fix it in the smallest affected task scope and rerun the relevant commands**

Do not batch speculative cleanup. Patch only the defect you observed, then rerun the narrowest test set plus any affected global command.

## Review Notes

- Do not accidentally promote `AI` to a top-level interest while rebuilding the sidebar.
- Do not reduce this work to a palette swap. The plan intentionally replaces font, spacing, divider, surface, and panel language together.
- Keep `Ask Signal` placeholder-only and smaller than the digest content.
- Avoid adding new product behavior such as graph-in-home, chat drawers, or new settings controls.
- If the exact font stack from the reference cannot be matched, prefer the closest serif/sans pair that preserves the same hierarchy and spacing assumptions, and note the substitution in the implementation PR or summary.
