import { ISearchStrategy, normalize } from './ISearchStrategy';
import { Product, SearchRequest, SearchResult } from '../types';

function levenshtein(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) =>
      i === 0 ? j : j === 0 ? i : 0
    )
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[a.length][b.length];
}

function similarity(a: string, b: string): number {
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - levenshtein(a, b) / maxLen;
}

export class FuzzyStrategy implements ISearchStrategy {
  readonly name = 'fuzzy';
  readonly description = 'Búsqueda aproximada tolerante a errores tipográficos (Levenshtein)';
  private readonly threshold = 0.45;

  search(products: Product[], request: SearchRequest): SearchResult[] {
    const query = normalize(request.query.trim());
    if (!query) return [];

    const results: SearchResult[] = [];
    const queryWords = query.split(/\s+/);

    for (const product of products) {
      const nameWords = normalize(product.name).split(/\s+/);
      const tagWords = product.tags.flatMap(t => normalize(t).split(/\s+/));

      let bestScore = 0;

      for (const qw of queryWords) {
        for (const nw of [...nameWords, ...tagWords]) {
          const sim = similarity(qw, nw);
          if (sim > bestScore) bestScore = sim;

          if (nw.includes(qw) && qw.length >= 3) {
            bestScore = Math.max(bestScore, 0.75);
          }
        }
      }

      if (bestScore >= this.threshold) {
        results.push({ product, score: bestScore, matchType: 'fuzzy' });
      }
    }

    return results.sort((a, b) => b.score - a.score);
  }
}