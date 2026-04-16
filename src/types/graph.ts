export interface GraphInterest {
  id: string;
  label: string;
  articleCount: number;
}

export interface GraphNode {
  id: string;
  kind: 'article' | 'company' | 'product' | 'person' | 'topic';
  label: string;
  interestId: string;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  interestId: string;
}

export interface InterestGraph {
  interests: GraphInterest[];
  nodes: GraphNode[];
  edges: GraphEdge[];
}
