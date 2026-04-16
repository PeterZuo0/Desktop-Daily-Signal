import type { InterestGraph } from '../../types/graph';

interface GraphOverviewCanvasProps {
  graph: InterestGraph;
  selectedInterestId: string;
}

export function GraphOverviewCanvas({
  graph,
  selectedInterestId,
}: GraphOverviewCanvasProps) {
  const nodes = graph.nodes.filter((node) => node.interestId === selectedInterestId);
  const edges = graph.edges.filter((edge) => edge.interestId === selectedInterestId);

  return (
    <section className="graph-panel">
      <div className="graph-panel__header">
        <p className="page-eyebrow">Overview</p>
        <h2 className="saved-panel__title">Interest map</h2>
      </div>
      <div className="graph-overview">
        <p>{nodes.length} nodes</p>
        <p>{edges.length} links</p>
      </div>
    </section>
  );
}
