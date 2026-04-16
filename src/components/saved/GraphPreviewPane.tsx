import type { SavedArticle } from '../../types/saved';

interface GraphPreviewPaneProps {
  article: SavedArticle | null;
}

export function GraphPreviewPane({ article }: GraphPreviewPaneProps) {
  return (
    <section className="saved-panel">
      <div className="saved-panel__header">
        <p className="page-eyebrow">Graph preview</p>
        <h2 className="saved-panel__title">Related Entities</h2>
      </div>

      {article ? (
        <div className="entity-stack">
          {article.entities.map((entity) => (
            <article key={entity} className="entity-card">
              <p className="entity-card__name">{entity}</p>
              <p className="entity-card__meta">Linked from saved article</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="saved-panel__empty">
          Saved entities and topic links will appear here after you save a story.
        </p>
      )}
    </section>
  );
}
