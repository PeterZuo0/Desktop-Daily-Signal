import type { InterestNode } from '../../types/interest';

export const defaultInterests: InterestNode[] = [
  {
    id: 'technology',
    name: 'Technology',
    type: 'category',
    children: [
      {
        id: 'technology-ai',
        name: 'AI',
        type: 'subCategory',
        children: [],
        themes: ['artificial intelligence', 'llms'],
        companies: ['OpenAI', 'Anthropic'],
        products: ['ChatGPT'],
        keywords: ['model', 'agent'],
      },
    ],
    themes: ['technology'],
    companies: [],
    products: [],
    keywords: [],
  },
  {
    id: 'building-materials',
    name: 'Building Materials',
    type: 'category',
    children: [],
    themes: ['building materials'],
    companies: [],
    products: [],
    keywords: ['concrete', 'glass'],
  },
];
