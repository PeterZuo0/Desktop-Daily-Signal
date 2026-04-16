import { useState } from 'react';

import { PageIntro } from '../components/layout/PageIntro';
import { GraphNodeDetailPanel } from '../components/graph/GraphNodeDetailPanel';
import { GraphOverviewCanvas } from '../components/graph/GraphOverviewCanvas';
import { InterestGraphSidebar } from '../components/graph/InterestGraphSidebar';
import { buildInterestGraph } from '../data/graph/buildInterestGraph';
import { useAppState } from '../state/useAppState';

export function GraphPage() {
  const { interests, savedArticles } = useAppState();
  const [selectedInterestId, setSelectedInterestId] = useState(interests[0].id);
  const graph = buildInterestGraph(savedArticles);
  const relatedArticles = savedArticles.filter(
    (article) => article.interestId === selectedInterestId,
  );

  return (
    <section className="page-shell">
      <PageIntro
        copy="Start from an interest, then inspect the saved articles and extracted entities connected to that area."
        eyebrow="Graph"
        title="Knowledge Graph"
      />
      <div className="graph-layout">
        <InterestGraphSidebar
          interests={interests}
          onSelect={setSelectedInterestId}
          selectedId={selectedInterestId}
        />
        <GraphOverviewCanvas
          graph={graph}
          selectedInterestId={selectedInterestId}
        />
        <GraphNodeDetailPanel articles={relatedArticles} />
      </div>
    </section>
  );
}
