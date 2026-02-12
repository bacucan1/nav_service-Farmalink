import { ISearchStrategy, normalize } from './ISearchStrategy';
import { Product, SearchRequest, SearchResult } from '../types';

export class PartialMatchStrategy implements ISearchStrategy {
  readonly name = 'partial';
  readonly description = 'El término aparece dentro del nombre, descripción o tags';

  search(products: Product[], request: SearchRequest): SearchResult[] {
    const query = normalize(request.query.trim());
    if (!query) return [];

    const results: SearchResult[] = [];

    for (const product of products) {
      const normName = normalize(product.name);
      const normDesc = normalize(product.description);
      const normTags = product.tags.map(normalize);

      let score = 0;
      let matchType: SearchResult['matchType'] = 'partial';

      if (normName.includes(query)) {
        score = query.length / normName.length;
        score = Math.min(score + 0.3, 0.99);
      } else if (normDesc.includes(query)) {
        score = 0.5;
      } else if (normTags.some(t => t.includes(query))) {
        score = 0.4;
        matchType = 'tag';
      }

      if (score > 0) {
        results.push({ product, score, matchType });
      }
    }

    return results.sort((a, b) => b.score - a.score);
  }
}