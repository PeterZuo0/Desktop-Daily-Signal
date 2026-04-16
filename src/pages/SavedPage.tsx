import { useState } from 'react';

import { PageIntro } from '../components/layout/PageIntro';
import { GraphPreviewPane } from '../components/saved/GraphPreviewPane';
import { SavedArticleList } from '../components/saved/SavedArticleList';
import { SavedArticleSummaryPane } from '../components/saved/SavedArticleSummaryPane';
import { useAppState } from '../state/useAppState';

export function SavedPage() {
  const { savedArticles } = useAppState();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const effectiveSelectedId =
    selectedId && savedArticles.some((article) => article.id === selectedId)
      ? selectedId
      : savedArticles[0]?.id ?? null;

  const selectedArticle =
    savedArticles.find((article) => article.id === effectiveSelectedId) ?? null;

  return (
    <section className="page-shell">
      <PageIntro
        copy="Browse saved reporting and derived knowledge without leaving the editorial workspace."
        eyebrow="Saved"
        title="Knowledge Library"
      />
      <div className="saved-layout">
        <SavedArticleList
          articles={savedArticles}
          onSelect={setSelectedId}
          selectedId={effectiveSelectedId}
        />
        <SavedArticleSummaryPane article={selectedArticle} />
        <GraphPreviewPane article={selectedArticle} />
      </div>
    </section>
  );
}
