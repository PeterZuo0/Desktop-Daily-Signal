import type { GraphNode } from '../../types/graph';
import type { SavedArticle } from '../../types/saved';

const companyLabels = new Set(['OpenAI', 'Anthropic', 'NVIDIA', 'AMD']);
const productLabels = new Set(['ChatGPT']);

function getEntityKind(label: string): GraphNode['kind'] {
  if (companyLabels.has(label)) {
    return 'company';
  }

  if (productLabels.has(label)) {
    return 'product';
  }

  return 'topic';
}

export function deriveEntities(article: SavedArticle): GraphNode[] {
  return article.entities.map((entity) => ({
    id: `${article.interestId}-${entity.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    kind: getEntityKind(entity),
    label: entity,
    interestId: article.interestId,
  }));
}
