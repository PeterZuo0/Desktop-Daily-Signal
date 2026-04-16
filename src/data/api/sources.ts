export interface ApiSource {
  id: string;
  name: string;
  enabled: boolean;
  priority: number;
  notes: string;
}

export const apiSources: ApiSource[] = [
  {
    id: 'news-api-fallback',
    name: 'Fallback API',
    enabled: false,
    priority: 2,
    notes: 'Reserved for Phase 4 coverage expansion.',
  },
];
