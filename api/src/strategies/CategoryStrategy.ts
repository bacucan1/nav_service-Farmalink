import { ISearchStrategy, normalize } from './ISearchStrategy';
import { Product, SearchRequest, SearchResult } from '../types';

export class CategoryStrategy implements ISearchStrategy {
  readonly name = 'category';
  readonly description = 'Búsqueda dentro de una categoría o subcategoría específica';

  search(products: Product[], request: SearchRequest): SearchResult[] {
    const query = normalize(request.query.trim());
    const filterCat = request.category ? normalize(request.category) : undefined;

    const results: SearchResult[] = [];

    for (const product of products) {
      const normCat = normalize(product.category);
      const normSub = normalize(product.subcategory);
      const normName = normalize(product.name);

      let score = 0;

      if (filterCat) {
        if (normCat !== filterCat && normSub !== filterCat) continue;
        score = 0.6;
      }

      if (query && normName.includes(query)) {
        score += 0.35;
      }

      if (!query && filterCat) score = 0.5;

      if (!filterCat && query) {
        if (normCat.includes(query) || normSub.includes(query)) {
          score = 0.55;
        }
      }

      if (score > 0) {
        results.push({ product, score, matchType: 'category' });
      }
    }

    return results.sort((a, b) => b.score - a.score);
  }
}