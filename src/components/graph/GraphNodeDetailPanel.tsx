import type { SavedArticle } from '../../types/saved';

interface GraphNodeDetailPanelProps {
  articles: SavedArticle[];
}

export function GraphNodeDetailPanel({ articles }: GraphNodeDetailPanelProps) {
  return (
    <section className="graph-panel">
      <div className="graph-panel__header">
        <p className="page-eyebrow">Evidence</p>
        <h2 className="saved-panel__title">Related saved articles</h2>
      </div>
      {articles.length > 0 ? (
        <div className="graph-detail__stack">
          {articles.map((article) => (
            <article key={article.id} className="entity-card">
              <p className="entity-card__name">{article.title}</p>
              <p className="entity-card__meta">{article.sourceName}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="saved-panel__empty">
          Save articles in this interest to see graph relationships here.
        </p>
      )}
    </section>
  );
}
