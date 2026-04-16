import type { SavedArticle } from '../../types/saved';
import { MeasuredHeadline } from '../common/MeasuredHeadline';

interface SavedArticleSummaryPaneProps {
  article: SavedArticle | null;
}

export function SavedArticleSummaryPane({
  article,
}: SavedArticleSummaryPaneProps) {
  return (
    <section className="saved-panel">
      <div className="saved-panel__header">
        <p className="page-eyebrow">Reader</p>
        <h2 className="saved-panel__title">Article Summary</h2>
      </div>

      {article ? (
        <div className="saved-summary">
          <MeasuredHeadline
            as="h3"
            className="saved-summary__title"
            fontFamily="Newsreader"
            fontSize={28}
            maxLines={3}
            text={article.title}
            width={560}
          />
          <p className="saved-summary__meta">
            {article.sourceName} - {article.savedAt.slice(0, 10)}
          </p>
          <p className="saved-summary__copy">{article.summary}</p>
          <p className="saved-summary__copy">{article.extractedText}</p>
        </div>
      ) : (
        <p className="saved-panel__empty">
          Choose a saved article to read the generated summary.
        </p>
      )}
    </section>
  );
}
