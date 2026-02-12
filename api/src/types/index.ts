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
  matchType: MatchType;
  distance?: number;
}

export type MatchType =
  | 'exact'
  | 'partial'
  | 'category'
  | 'fuzzy'
  | 'tag';

export type StrategyType = 'exact' | 'partial' | 'category' | 'fuzzy' | 'auto';

export interface SearchRequest {
  query: string;
  strategy?: StrategyType;
  category?: string;
  limit?: number;
  userLocation?: {
    latitude: number;
    longitude: number;
  };
}

export interface SuggestResponse {
  query: string;
  results: SearchResult[];
  suggestions: Suggestion[];
  totalFound: number;
  strategiesUsed: StrategyType[];
  executionMs: number;
}

export interface Suggestion {
  text: string;
  type: 'category' | 'related' | 'correction' | 'popular';
  count: number;
}

export function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}