import { deriveEntities } from './deriveEntities';
import type { GraphEdge, GraphInterest, GraphNode, InterestGraph } from '../../types/graph';
import type { SavedArticle } from '../../types/saved';

export function buildInterestGraph(savedArticles: SavedArticle[]): InterestGraph {
  const interestMap = new Map<string, GraphInterest>();
  const nodeMap = new Map<string, GraphNode>();
  const edgeMap = new Map<string, GraphEdge>();

  for (const article of savedArticles) {
    interestMap.set(article.interestId, {
      id: article.interestId,
      label:
        article.interestId === 'technology'
          ? 'Technology'
          : article.interestId === 'building-materials'
            ? 'Building Materials'
            : article.interestId,
      articleCount:
        (interestMap.get(article.interestId)?.articleCount ?? 0) + 1,
    });

    const articleNode: GraphNode = {
      id: article.id,
      kind: 'article',
      label: article.title,
      interestId: article.interestId,
    };
    nodeMap.set(articleNode.id, articleNode);

    for (const entityNode of deriveEntities(article)) {
      nodeMap.set(entityNode.id, entityNode);
      edgeMap.set(`${article.id}-${entityNode.id}`, {
        id: `${article.id}-${entityNode.id}`,
        from: article.id,
        to: entityNode.id,
        label: 'mentions',
        interestId: article.interestId,
      });
    }
  }

  return {
    interests: Array.from(interestMap.values()),
    nodes: Array.from(nodeMap.values()),
    edges: Array.from(edgeMap.values()),
  };
}
