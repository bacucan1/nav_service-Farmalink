export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  tags: string[];
  price: number;
  rating: number;
  location?: {
    pharmacy: string;
    address: string;
    coordinates: [number, number];
    stock: number;
  };
}

export interface SearchResult {
  product: Product;
  score: number;
  matchType: 'exact' | 'partial' | 'category' | 'fuzzy' | 'tag';
  distance?: number;
}

export interface Suggestion {
  text: string;
  type: 'category' | 'related' | 'correction' | 'popular';
  count: number;
}

export type StrategyType = 'exact' | 'partial' | 'category' | 'fuzzy' | 'auto';

export interface SuggestResponse {
  query: string;
  results: SearchResult[];
  suggestions: Suggestion[];
  totalFound: number;
  strategiesUsed: StrategyType[];
  executionMs: number;
}