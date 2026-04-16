import type { InterestNode } from '../../types/interest';

interface InterestTreeEditorProps {
  interests: InterestNode[];
}

function InterestBranch({ node }: { node: InterestNode }) {
  return (
    <li className="settings-tree__branch">
      <div className="settings-tree__node">
        <span>{node.name}</span>
        <span className="settings-tree__meta">
          {node.type === 'category' ? 'Category' : 'Subcategory'}
        </span>
      </div>
      {node.children.length > 0 ? (
        <ul className="settings-tree__children">
          {node.children.map((child) => (
            <InterestBranch key={child.id} node={child} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function InterestTreeEditor({ interests }: InterestTreeEditorProps) {
  return (
    <section className="settings-card">
      <div className="settings-card__header">
        <p className="page-eyebrow">Interest profile</p>
        <h2 className="settings-card__title">Interest tree</h2>
      </div>
      <ul className="settings-tree">
        {interests.map((interest) => (
          <InterestBranch key={interest.id} node={interest} />
        ))}
      </ul>
    </section>
  );
}
