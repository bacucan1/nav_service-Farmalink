import { ISearchStrategy, normalize } from './ISearchStrategy';
import { Product, SearchRequest, SearchResult } from '../types';

export class ExactMatchStrategy implements ISearchStrategy {
  readonly name = 'exact';
  readonly description = 'Coincidencia exacta del término en el nombre del producto';

  search(products: Product[], request: SearchRequest): SearchResult[] {
    const query = normalize(request.query.trim());

    return products
      .filter(p => normalize(p.name) === query)
      .map(p => ({
        product: p,
        score: 1.0,
        matchType: 'exact' as const,
      }));
  }
}