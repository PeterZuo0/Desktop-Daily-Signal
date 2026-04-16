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
    <div
      aria-labelledby="interest-tree-title"
      className="interest-tree"
      role="region"
    >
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
