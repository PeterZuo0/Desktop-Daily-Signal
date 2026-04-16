# Desktop Daily Signal MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the approved Desktop Daily Signal MVP from the current single-page scaffold into a digest-first desktop application with Today, Saved, Graph, and Settings screens, lightweight save-to-knowledge behavior, JSON/Markdown persistence contracts, and daily notification scaffolding.

**Architecture:** Keep the app as a small React/Tauri-friendly SPA with a shared shell, route-based top-level screens, and feature-focused components. Put digest generation, settings, save pipeline, graph derivation, persistence, and notification behavior behind narrow TypeScript modules so the browser build works now and Tauri adapters can replace browser fallbacks later without changing page-level UI.

**Tech Stack:** React 19, Vite 8, TypeScript 6, Vitest, React Testing Library, `react-router-dom`, `@testing-library/user-event`, `@chenglou/pretext`, local JSON/Markdown serialization, Tauri-targeted adapter contracts.

---

## File Structure

### Existing files to reuse

- `src/App.tsx`
- `src/main.tsx`
- `src/styles/app.css`
- `src/styles/reset.css`
- `src/types/news.ts`
- `src/lib/date.ts`
- `src/data/index.ts`
- `src/data/rss/sources.ts`
- `src/data/api/sources.ts`
- `src/data/normalization/index.ts`
- `src/data/deduplication/index.ts`
- `src/data/ranking/index.ts`
- `src/data/cache/index.ts`
- `src/test/setup.ts`
- `src-tauri/README.md`

### New top-level UI files

- `src/components/layout/AppLayout.tsx`
- `src/components/layout/AppSidebar.tsx`
- `src/components/layout/AppTopbar.tsx`
- `src/components/layout/UtilityRail.tsx`
- `src/pages/TodayPage.tsx`
- `src/pages/SavedPage.tsx`
- `src/pages/GraphPage.tsx`
- `src/pages/SettingsPage.tsx`

### New state and domain files

- `src/state/AppStateProvider.tsx`
- `src/state/useAppState.ts`
- `src/types/interest.ts`
- `src/types/settings.ts`
- `src/types/saved.ts`
- `src/types/graph.ts`
- `src/types/notifications.ts`

### New data modules

- `src/data/interests/defaultInterests.ts`
- `src/data/settings/defaultSettings.ts`
- `src/data/settings/browserSettingsStore.ts`
- `src/data/digest/buildTodayDigest.ts`
- `src/data/digest/mockDigest.ts`
- `src/data/saved/buildSavedArticle.ts`
- `src/data/saved/browserSavedStore.ts`
- `src/data/graph/buildInterestGraph.ts`
- `src/data/graph/deriveEntities.ts`
- `src/data/storage/contracts.ts`
- `src/data/storage/jsonSerializer.ts`
- `src/data/storage/markdownSerializer.ts`
- `src/data/storage/browserPersistence.ts`
- `src/data/notifications/contracts.ts`
- `src/data/notifications/browserNotificationAdapter.ts`
- `src/data/notifications/scheduleLabel.ts`
- `src/data/notifications/tauriNotificationAdapter.ts`
- `src/data/storage/tauriFileAdapter.ts`

### New feature components

- `src/components/today/LeadStoryCard.tsx`
- `src/components/today/DigestStoryCard.tsx`
- `src/components/today/TodayHighlightsCard.tsx`
- `src/components/today/AskSignalCard.tsx`
- `src/components/today/SaveFeedback.tsx`
- `src/components/saved/SavedArticleList.tsx`
- `src/components/saved/SavedArticleSummaryPane.tsx`
- `src/components/saved/GraphPreviewPane.tsx`
- `src/components/graph/InterestGraphSidebar.tsx`
- `src/components/graph/GraphOverviewCanvas.tsx`
- `src/components/graph/GraphNodeDetailPanel.tsx`
- `src/components/settings/InterestTreeEditor.tsx`
- `src/components/settings/DigestSettingsCard.tsx`
- `src/components/settings/NotificationSettingsCard.tsx`
- `src/components/common/MeasuredHeadline.tsx`

### New utility and test files

- `src/lib/textMetrics.ts`
- `src/lib/platform.ts`
- `src/test/app-shell.test.tsx`
- `src/test/settings-page.test.tsx`
- `src/test/today-page.test.tsx`
- `src/test/save-flow.test.tsx`
- `src/test/saved-page.test.tsx`
- `src/test/graph-builder.test.ts`
- `src/test/graph-page.test.tsx`
- `src/test/storage-serializers.test.ts`
- `src/test/notification-settings.test.ts`
- `src/test/text-metrics.test.ts`

### Files to retire after replacement

- `src/pages/DashboardPage.tsx`
- `src/components/dashboard/DashboardHeader.tsx`
- `src/components/dashboard/StoryCard.tsx`
- `src/components/dashboard/EmptyState.tsx`
- `src/test/dashboard-page.test.tsx`

## Task 1: Build The App Shell And Route-Based Screen Skeleton

**Files:**
- Modify: `package.json`
- Modify: `src/App.tsx`
- Modify: `src/main.tsx`
- Modify: `src/styles/app.css`
- Create: `src/components/layout/AppLayout.tsx`
- Create: `src/components/layout/AppSidebar.tsx`
- Create: `src/components/layout/AppTopbar.tsx`
- Create: `src/components/layout/UtilityRail.tsx`
- Create: `src/pages/TodayPage.tsx`
- Create: `src/pages/SavedPage.tsx`
- Create: `src/pages/GraphPage.tsx`
- Create: `src/pages/SettingsPage.tsx`
- Create: `src/state/AppStateProvider.tsx`
- Create: `src/state/useAppState.ts`
- Test: `src/test/app-shell.test.tsx`

- [ ] **Step 1: Add the routing and interaction dependencies**

Run:

```bash
pnpm add react-router-dom @chenglou/pretext
pnpm add -D @testing-library/user-event
```

Expected: package manager adds three packages with exit code `0`.

- [ ] **Step 2: Write the failing app-shell test**

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import App from '../App';

test('navigates between Today, Saved, Graph, and Settings', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /Morning Signal/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: 'Saved' }));
  expect(screen.getByRole('heading', { name: /Saved Articles/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: 'Graph' }));
  expect(screen.getByRole('heading', { name: /Knowledge Graph/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: 'Settings' }));
  expect(screen.getByRole('heading', { name: /Settings/i })).toBeInTheDocument();
});
```

- [ ] **Step 3: Run the test to verify the shell is missing**

Run:

```bash
pnpm test -- src/test/app-shell.test.tsx
```

Expected: FAIL because the route shell and page headings do not exist yet.

- [ ] **Step 4: Implement the minimal shell**

Use `HashRouter` so the app remains safe for static/Tauri packaging:

```tsx
import { HashRouter, NavLink, Route, Routes } from 'react-router-dom';
import { AppStateProvider } from './state/AppStateProvider';
import { AppLayout } from './components/layout/AppLayout';
import { TodayPage } from './pages/TodayPage';
import { SavedPage } from './pages/SavedPage';
import { GraphPage } from './pages/GraphPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <HashRouter>
      <AppStateProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<TodayPage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="/graph" element={<GraphPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </AppStateProvider>
    </HashRouter>
  );
}
```

- [ ] **Step 5: Run the shell test to verify it passes**

Run:

```bash
pnpm test -- src/test/app-shell.test.tsx
```

Expected: PASS with `1 passed`.

- [ ] **Step 6: Commit**

```bash
git add package.json pnpm-lock.yaml src/App.tsx src/main.tsx src/styles/app.css src/components/layout src/pages src/state src/test/app-shell.test.tsx
git commit -m "feat: add route-based app shell"
```

## Task 2: Model Interests And Settings

**Files:**
- Create: `src/types/interest.ts`
- Create: `src/types/settings.ts`
- Create: `src/data/interests/defaultInterests.ts`
- Create: `src/data/settings/defaultSettings.ts`
- Create: `src/data/settings/browserSettingsStore.ts`
- Create: `src/components/settings/InterestTreeEditor.tsx`
- Create: `src/components/settings/DigestSettingsCard.tsx`
- Create: `src/components/settings/NotificationSettingsCard.tsx`
- Modify: `src/components/layout/AppSidebar.tsx`
- Modify: `src/pages/SettingsPage.tsx`
- Modify: `src/state/AppStateProvider.tsx`
- Test: `src/test/settings-page.test.tsx`

- [ ] **Step 1: Write the failing settings test**

```tsx
import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders the default interest tree and editable digest settings', () => {
  window.location.hash = '#/settings';
  render(<App />);

  expect(screen.getByText('Technology')).toBeInTheDocument();
  expect(screen.getByText('Building Materials')).toBeInTheDocument();
  expect(screen.getByLabelText('Daily digest size')).toHaveValue(10);
  expect(screen.getByLabelText('Daily notification time')).toHaveValue('08:30');
});
```

- [ ] **Step 2: Run the test to verify the settings domain is missing**

Run:

```bash
pnpm test -- src/test/settings-page.test.tsx
```

Expected: FAIL because settings forms and default interest data do not exist.

- [ ] **Step 3: Implement the settings and interest types**

```ts
export interface InterestNode {
  id: string;
  name: string;
  type: 'category' | 'subCategory';
  children: InterestNode[];
  themes: string[];
  companies: string[];
  products: string[];
  keywords: string[];
}

export interface AppSettings {
  digestSize: number;
  notificationTime: string;
}
```

- [ ] **Step 4: Seed the approved defaults**

```ts
export const defaultInterests = [
  {
    id: 'technology',
    name: 'Technology',
    type: 'category',
    children: [
      {
        id: 'technology-ai',
        name: 'AI',
        type: 'subCategory',
        children: [],
        themes: ['artificial intelligence', 'llms'],
        companies: ['OpenAI', 'Anthropic'],
        products: ['ChatGPT'],
        keywords: ['model', 'agent'],
      },
    ],
    themes: ['technology'],
    companies: [],
    products: [],
    keywords: [],
  },
  {
    id: 'building-materials',
    name: 'Building Materials',
    type: 'category',
    children: [],
    themes: ['building materials'],
    companies: [],
    products: [],
    keywords: ['concrete', 'glass'],
  },
];
```

- [ ] **Step 5: Re-run the settings test**

Run:

```bash
pnpm test -- src/test/settings-page.test.tsx
```

Expected: PASS with default interests and settings rendered.

- [ ] **Step 6: Commit**

```bash
git add src/types/interest.ts src/types/settings.ts src/data/interests/defaultInterests.ts src/data/settings/defaultSettings.ts src/data/settings/browserSettingsStore.ts src/components/settings src/components/layout/AppSidebar.tsx src/pages/SettingsPage.tsx src/state/AppStateProvider.tsx src/test/settings-page.test.tsx
git commit -m "feat: add interest tree and settings model"
```

## Task 3: Replace The Placeholder Dashboard With The Approved Today Page

**Files:**
- Modify: `src/types/news.ts`
- Modify: `src/data/index.ts`
- Create: `src/data/digest/mockDigest.ts`
- Create: `src/data/digest/buildTodayDigest.ts`
- Create: `src/components/today/LeadStoryCard.tsx`
- Create: `src/components/today/DigestStoryCard.tsx`
- Create: `src/components/today/TodayHighlightsCard.tsx`
- Create: `src/components/today/AskSignalCard.tsx`
- Create: `src/components/today/SaveFeedback.tsx`
- Modify: `src/pages/TodayPage.tsx`
- Modify: `src/components/layout/UtilityRail.tsx`
- Modify: `src/styles/app.css`
- Create: `src/test/today-page.test.tsx`
- Create: `src/test/save-flow.test.tsx`
- Delete: `src/pages/DashboardPage.tsx`
- Delete: `src/components/dashboard/DashboardHeader.tsx`
- Delete: `src/components/dashboard/StoryCard.tsx`
- Delete: `src/components/dashboard/EmptyState.tsx`
- Delete: `src/test/dashboard-page.test.tsx`

- [ ] **Step 1: Write the failing Today-page test**

```tsx
import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders a lead-heavy daily digest with utility rail cards', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /Morning Signal/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /AI chipmakers race/i })).toBeInTheDocument();
  expect(screen.getByText('Today\'s highlights')).toBeInTheDocument();
  expect(screen.getByText('Ask Signal')).toBeInTheDocument();
});
```

- [ ] **Step 2: Write the failing save-flow test**

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import App from '../App';

test('shows lightweight save feedback and increments Saved today', () => {
  render(<App />);

  fireEvent.click(screen.getAllByRole('button', { name: /Save/i })[0]);

  expect(screen.getByText(/Saved to knowledge library/i)).toBeInTheDocument();
  expect(screen.getByText(/1 saved today/i)).toBeInTheDocument();
});
```

- [ ] **Step 3: Run the tests to verify the current dashboard is too small**

Run:

```bash
pnpm test -- src/test/today-page.test.tsx src/test/save-flow.test.tsx
```

Expected: FAIL because the Today page, utility rail, and save interaction are not implemented.

- [ ] **Step 4: Expand the `NewsItem` shape to match the UI**

```ts
export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  sourceName: string;
  sourceType: SourceType;
  publishedAt: string;
  fetchedAt: string;
  imageUrl?: string;
  tags: string[];
  score: number;
  duplicateCount: number;
  interestId: string;
  readTimeMinutes: number;
  saved: boolean;
}
```

- [ ] **Step 5: Implement the lead-heavy Today page**

Use the approved structure:

```tsx
<section className="today-layout">
  <div className="today-main">
    <LeadStoryCard item={leadStory} onSave={saveArticle} />
    <div className="today-stream">
      {rankedStories.map((item) => (
        <DigestStoryCard key={item.id} item={item} onSave={saveArticle} />
      ))}
    </div>
  </div>
  <UtilityRail />
</section>
```

- [ ] **Step 6: Re-run the Today-page and save-flow tests**

Run:

```bash
pnpm test -- src/test/today-page.test.tsx src/test/save-flow.test.tsx
```

Expected: PASS with `2 passed`.

- [ ] **Step 7: Commit**

```bash
git add src/types/news.ts src/data/index.ts src/data/digest src/components/today src/pages/TodayPage.tsx src/components/layout/UtilityRail.tsx src/styles/app.css src/test/today-page.test.tsx src/test/save-flow.test.tsx
git rm src/pages/DashboardPage.tsx src/components/dashboard/DashboardHeader.tsx src/components/dashboard/StoryCard.tsx src/components/dashboard/EmptyState.tsx src/test/dashboard-page.test.tsx
git commit -m "feat: implement the today digest experience"
```

## Task 4: Build The Saved Workspace And Knowledge Serializers

**Files:**
- Create: `src/types/saved.ts`
- Create: `src/data/saved/buildSavedArticle.ts`
- Create: `src/data/saved/browserSavedStore.ts`
- Create: `src/data/storage/contracts.ts`
- Create: `src/data/storage/jsonSerializer.ts`
- Create: `src/data/storage/markdownSerializer.ts`
- Create: `src/data/storage/browserPersistence.ts`
- Create: `src/components/saved/SavedArticleList.tsx`
- Create: `src/components/saved/SavedArticleSummaryPane.tsx`
- Create: `src/components/saved/GraphPreviewPane.tsx`
- Modify: `src/pages/SavedPage.tsx`
- Modify: `src/state/AppStateProvider.tsx`
- Create: `src/test/saved-page.test.tsx`
- Create: `src/test/storage-serializers.test.ts`

- [ ] **Step 1: Write the failing serializer test**

```ts
import { toSavedArticleJson } from '../data/storage/jsonSerializer';
import { toSavedArticleMarkdown } from '../data/storage/markdownSerializer';

test('serializes a saved article into JSON metadata and markdown content', () => {
  const article = createSavedArticleFixture();

  expect(toSavedArticleJson(article)).toContain('"title":"AI chipmakers race toward the next desktop inference wave"');
  expect(toSavedArticleMarkdown(article)).toContain('# AI chipmakers race toward the next desktop inference wave');
});
```

- [ ] **Step 2: Write the failing Saved-page test**

```tsx
import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders the three-column saved workspace', () => {
  window.location.hash = '#/saved';
  render(<App />);

  expect(screen.getByRole('heading', { name: /Saved Articles/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Article Summary/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Related Entities/i })).toBeInTheDocument();
});
```

- [ ] **Step 3: Run the Saved and serializer tests**

Run:

```bash
pnpm test -- src/test/saved-page.test.tsx src/test/storage-serializers.test.ts
```

Expected: FAIL because the saved workspace and serializers are missing.

- [ ] **Step 4: Implement the saved-article shape and serializers**

```ts
export interface SavedArticle {
  id: string;
  newsItemId: string;
  title: string;
  sourceName: string;
  savedAt: string;
  interestId: string;
  summary: string;
  extractedText: string;
  entities: string[];
}

export function toSavedArticleMarkdown(article: SavedArticle) {
  return `# ${article.title}\n\n- Source: ${article.sourceName}\n- Saved: ${article.savedAt}\n\n## Summary\n\n${article.summary}\n\n## Extracted Text\n\n${article.extractedText}\n`;
}
```

- [ ] **Step 5: Implement the three-column Saved page**

```tsx
<section className="saved-layout">
  <SavedArticleList articles={savedArticles} selectedId={selectedId} onSelect={setSelectedId} />
  <SavedArticleSummaryPane article={selectedArticle} />
  <GraphPreviewPane article={selectedArticle} />
</section>
```

- [ ] **Step 6: Re-run the Saved and serializer tests**

Run:

```bash
pnpm test -- src/test/saved-page.test.tsx src/test/storage-serializers.test.ts
```

Expected: PASS with `2 passed`.

- [ ] **Step 7: Commit**

```bash
git add src/types/saved.ts src/data/saved src/data/storage src/components/saved src/pages/SavedPage.tsx src/state/AppStateProvider.tsx src/test/saved-page.test.tsx src/test/storage-serializers.test.ts
git commit -m "feat: add saved knowledge workspace"
```

## Task 5: Build The Graph Page And Relationship Model

**Files:**
- Create: `src/types/graph.ts`
- Create: `src/data/graph/deriveEntities.ts`
- Create: `src/data/graph/buildInterestGraph.ts`
- Create: `src/components/graph/InterestGraphSidebar.tsx`
- Create: `src/components/graph/GraphOverviewCanvas.tsx`
- Create: `src/components/graph/GraphNodeDetailPanel.tsx`
- Modify: `src/components/saved/GraphPreviewPane.tsx`
- Modify: `src/pages/GraphPage.tsx`
- Modify: `src/state/AppStateProvider.tsx`
- Create: `src/test/graph-builder.test.ts`
- Create: `src/test/graph-page.test.tsx`

- [ ] **Step 1: Write the failing graph-builder test**

```ts
import { buildInterestGraph } from '../data/graph/buildInterestGraph';

test('groups saved articles and extracted entities by interest', () => {
  const graph = buildInterestGraph(savedArticleFixtures);

  expect(graph.interests).toContainEqual(expect.objectContaining({ id: 'technology' }));
  expect(graph.nodes).toContainEqual(expect.objectContaining({ kind: 'company', label: 'OpenAI' }));
});
```

- [ ] **Step 2: Write the failing Graph-page test**

```tsx
import { render, screen } from '@testing-library/react';
import App from '../App';

test('opens the graph page in interest view', () => {
  window.location.hash = '#/graph';
  render(<App />);

  expect(screen.getByRole('heading', { name: /Knowledge Graph/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Technology' })).toBeInTheDocument();
  expect(screen.getByText(/Related saved articles/i)).toBeInTheDocument();
});
```

- [ ] **Step 3: Run the graph tests**

Run:

```bash
pnpm test -- src/test/graph-builder.test.ts src/test/graph-page.test.tsx
```

Expected: FAIL because graph types, graph builder, and graph page are missing.

- [ ] **Step 4: Implement the graph data model**

```ts
export interface GraphNode {
  id: string;
  kind: 'article' | 'company' | 'product' | 'person' | 'topic';
  label: string;
  interestId: string;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  label: string;
}
```

- [ ] **Step 5: Implement the interest-first Graph page**

```tsx
<section className="graph-layout">
  <InterestGraphSidebar interests={graph.interests} selectedId={selectedInterestId} onSelect={setSelectedInterestId} />
  <GraphOverviewCanvas graph={selectedInterestGraph} />
  <GraphNodeDetailPanel graph={selectedInterestGraph} />
</section>
```

- [ ] **Step 6: Re-run the graph tests**

Run:

```bash
pnpm test -- src/test/graph-builder.test.ts src/test/graph-page.test.tsx
```

Expected: PASS with `2 passed`.

- [ ] **Step 7: Commit**

```bash
git add src/types/graph.ts src/data/graph src/components/graph src/components/saved/GraphPreviewPane.tsx src/pages/GraphPage.tsx src/state/AppStateProvider.tsx src/test/graph-builder.test.ts src/test/graph-page.test.tsx
git commit -m "feat: add interest-first graph page"
```

## Task 6: Add Notification And Tauri Adapter Boundaries

**Files:**
- Create: `src/types/notifications.ts`
- Create: `src/data/notifications/contracts.ts`
- Create: `src/data/notifications/browserNotificationAdapter.ts`
- Create: `src/data/notifications/tauriNotificationAdapter.ts`
- Create: `src/data/notifications/scheduleLabel.ts`
- Create: `src/data/storage/tauriFileAdapter.ts`
- Create: `src/lib/platform.ts`
- Modify: `src/pages/SettingsPage.tsx`
- Modify: `src/components/layout/AppTopbar.tsx`
- Modify: `src/state/AppStateProvider.tsx`
- Modify: `package.json`
- Modify: `src-tauri/README.md`
- Create: `src/test/notification-settings.test.ts`

- [ ] **Step 1: Add Tauri-facing dependencies**

Run:

```bash
pnpm add @tauri-apps/api
pnpm add -D @tauri-apps/cli
```

Expected: dependencies added with exit code `0`.

- [ ] **Step 2: Write the failing notification settings test**

```tsx
import { render, screen } from '@testing-library/react';
import App from '../App';

test('shows the configured daily notification time in settings and topbar status', () => {
  window.location.hash = '#/settings';
  render(<App />);

  expect(screen.getByLabelText('Daily notification time')).toHaveValue('08:30');
});
```

- [ ] **Step 3: Run the notification test**

Run:

```bash
pnpm test -- src/test/notification-settings.test.ts
```

Expected: FAIL until adapter contracts and topbar status are wired.

- [ ] **Step 4: Implement adapter contracts with browser fallback**

```ts
export interface NotificationAdapter {
  requestPermission(): Promise<'granted' | 'denied' | 'unsupported'>;
  scheduleDailyDigest(time: string): Promise<void>;
}

export interface FilePersistenceAdapter {
  saveJson(path: string, value: unknown): Promise<void>;
  saveMarkdown(path: string, value: string): Promise<void>;
}
```

- [ ] **Step 5: Document the Rust/Tauri prerequisite**

Update `src-tauri/README.md` with:

```md
- Browser builds use fallback adapters.
- Final desktop packaging and native notification/file adapters require Rust + Tauri toolchain installation before execution.
```

- [ ] **Step 6: Re-run the notification test**

Run:

```bash
pnpm test -- src/test/notification-settings.test.ts
```

Expected: PASS with `1 passed`.

- [ ] **Step 7: Commit**

```bash
git add package.json pnpm-lock.yaml src/types/notifications.ts src/data/notifications src/data/storage/tauriFileAdapter.ts src/lib/platform.ts src/pages/SettingsPage.tsx src/components/layout/AppTopbar.tsx src/state/AppStateProvider.tsx src-tauri/README.md src/test/notification-settings.test.ts
git commit -m "feat: add notification and Tauri adapter boundaries"
```

## Task 7: Apply The Approved Editorial Polish And `pretext` Text Measurement

**Files:**
- Create: `src/components/common/MeasuredHeadline.tsx`
- Create: `src/lib/textMetrics.ts`
- Modify: `src/components/today/LeadStoryCard.tsx`
- Modify: `src/components/today/DigestStoryCard.tsx`
- Modify: `src/components/saved/SavedArticleSummaryPane.tsx`
- Modify: `src/styles/app.css`
- Create: `src/test/text-metrics.test.ts`

- [ ] **Step 1: Write the failing text-metrics test**

```ts
import { estimateHeadlineLines } from '../lib/textMetrics';

test('caps ranked-card headlines at two lines in the digest layout', () => {
  const lines = estimateHeadlineLines({
    text: 'Post-Quantum Cryptography: Preparing for the Breach',
    width: 320,
    fontSize: 20,
    fontFamily: 'Newsreader',
    maxLines: 2,
  });

  expect(lines).toBeLessThanOrEqual(2);
});
```

- [ ] **Step 2: Run the text-metrics test**

Run:

```bash
pnpm test -- src/test/text-metrics.test.ts
```

Expected: FAIL because the helper does not exist.

- [ ] **Step 3: Implement a thin `pretext` wrapper**

```ts
import { layout, prepare } from '@chenglou/pretext';

export function estimateHeadlineLines(input: {
  text: string;
  width: number;
  fontSize: number;
  fontFamily: string;
  maxLines: number;
}) {
  const prepared = prepare(
    input.text,
    `${input.fontSize}px ${input.fontFamily}`,
  );
  const { lineCount } = layout(prepared, input.width, input.fontSize * 1.1);
  return Math.min(lineCount, input.maxLines);
}
```

- [ ] **Step 4: Apply the helper only where text density matters**

Use `MeasuredHeadline` in:

- lead story headline,
- ranked digest card headline,
- saved article summary headline if needed.

Do not turn the entire UI into a custom text layout system.

- [ ] **Step 5: Re-run the text-metrics test**

Run:

```bash
pnpm test -- src/test/text-metrics.test.ts
```

Expected: PASS with `1 passed`.

- [ ] **Step 6: Run the full verification set**

Run:

```bash
pnpm test
pnpm lint
pnpm build
```

Expected:

- tests: all pass
- lint: exit code `0`
- build: Vite build succeeds

- [ ] **Step 7: Commit**

```bash
git add src/components/common/MeasuredHeadline.tsx src/lib/textMetrics.ts src/components/today/LeadStoryCard.tsx src/components/today/DigestStoryCard.tsx src/components/saved/SavedArticleSummaryPane.tsx src/styles/app.css src/test/text-metrics.test.ts
git commit -m "feat: polish editorial layout and text measurement"
```

## Manual Verification Checklist

- Open `Today` and confirm the app defaults to the digest homepage.
- Confirm the left rail shows only a small interest tree by default.
- Save a story and verify the page stays on `Today`.
- Open `Saved` and verify the three-column layout.
- Open `Graph` and verify the page opens in `Interest` view.
- Open `Settings` and verify interest, digest size, and notification time controls.
- Verify the `Ask Signal` card is present but clearly placeholder-only.
- If Rust/Tauri toolchain is installed, run native app bootstrap before claiming desktop packaging is complete.

## Review Notes

- The current repository already has a placeholder digest scaffold. Replace it rather than layering a second dashboard implementation on top.
- Keep JSON/Markdown serialization isolated from the browser fallback so Tauri file adapters can slot in later without rewriting UI state.
- Avoid adding more settings or graph interactions than the approved spec requires.
