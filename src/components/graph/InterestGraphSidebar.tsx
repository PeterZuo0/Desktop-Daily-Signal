import type { InterestNode } from '../../types/interest';

interface InterestGraphSidebarProps {
  interests: InterestNode[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function InterestGraphSidebar({
  interests,
  selectedId,
  onSelect,
}: InterestGraphSidebarProps) {
  return (
    <section className="graph-panel">
      <div className="graph-panel__header">
        <p className="page-eyebrow">Interest view</p>
        <h2 className="saved-panel__title">Interests</h2>
      </div>
      <div className="graph-sidebar__stack">
        {interests.map((interest) => (
          <button
            key={interest.id}
            className={
              interest.id === selectedId
                ? 'graph-sidebar__button graph-sidebar__button--active'
                : 'graph-sidebar__button'
            }
            onClick={() => onSelect(interest.id)}
            type="button"
          >
            {interest.name}
          </button>
        ))}
      </div>
    </section>
  );
}
