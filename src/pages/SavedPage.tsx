import { useEffect, useState } from 'react';

import { GraphPreviewPane } from '../components/saved/GraphPreviewPane';
import { SavedArticleList } from '../components/saved/SavedArticleList';
import { SavedArticleSummaryPane } from '../components/saved/SavedArticleSummaryPane';
import { useAppState } from '../state/useAppState';

export function SavedPage() {
  const { savedArticles } = useAppState();
  const [selectedId, setSelectedId] = useState<string | null>(
    savedArticles[0]?.id ?? null,
  );

  useEffect(() => {
    if (savedArticles.length === 0) {
      setSelectedId(null);
      return;
    }

    if (!selectedId || !savedArticles.some((article) => article.id === selectedId)) {
      setSelectedId(savedArticles[0].id);
    }
  }, [savedArticles, selectedId]);

  const selectedArticle =
    savedArticles.find((article) => article.id === selectedId) ?? null;

  return (
    <section className="saved-layout">
      <SavedArticleList
        articles={savedArticles}
        onSelect={setSelectedId}
        selectedId={selectedId}
      />
      <SavedArticleSummaryPane article={selectedArticle} />
      <GraphPreviewPane article={selectedArticle} />
    </section>
  );
}
