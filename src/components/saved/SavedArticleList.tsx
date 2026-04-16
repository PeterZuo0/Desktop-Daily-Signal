import type { SavedArticle } from '../../types/saved';

interface SavedArticleListProps {
  articles: SavedArticle[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function SavedArticleList({
  articles,
  selectedId,
  onSelect,
}: SavedArticleListProps) {
  return (
    <section className="saved-panel">
      <div className="saved-panel__header">
        <p className="page-eyebrow">Saved</p>
        <h1 className="saved-panel__title">Saved Articles</h1>
      </div>

      {articles.length > 0 ? (
        <div className="saved-list">
          {articles.map((article) => (
            <button
              key={article.id}
              className={
                article.id === selectedId
                  ? 'saved-list__item saved-list__item--active'
                  : 'saved-list__item'
              }
              onClick={() => onSelect(article.id)}
              type="button"
            >
              <span className="saved-list__title">{article.title}</span>
              <span className="saved-list__meta">{article.sourceName}</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="saved-panel__empty">
          Save a story from Today to start building your knowledge layer.
        </p>
      )}
    </section>
  );
}
