export interface InterestNode {
  id: string;
  name: string;
  type: 'category' | 'subCategory';
  children: InterestNode[];
  themes: string[];
  companies: string[];
  products: string[];
  keywords: string[];
}
