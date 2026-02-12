import { Product, SearchResult, SearchRequest } from '../types';

export interface ISearchStrategy {
  readonly name: string;
  readonly description: string;
  search(products: Product[], request: SearchRequest): SearchResult[];
}

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}