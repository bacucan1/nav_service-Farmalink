"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FuzzyStrategy = void 0;
const ISearchStrategy_1 = require("./ISearchStrategy");
function levenshtein(a, b) {
    const dp = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i === 0 ? j : j === 0 ? i : 0));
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
function similarity(a, b) {
    const maxLen = Math.max(a.length, b.length);
    if (maxLen === 0)
        return 1;
    return 1 - levenshtein(a, b) / maxLen;
}
class FuzzyStrategy {
    constructor() {
        this.name = 'fuzzy';
        this.description = 'Búsqueda aproximada tolerante a errores tipográficos (Levenshtein)';
        this.threshold = 0.45;
    }
    search(products, request) {
        const query = (0, ISearchStrategy_1.normalize)(request.query.trim());
        if (!query)
            return [];
        const results = [];
        const queryWords = query.split(/\s+/);
        for (const product of products) {
            const nameWords = (0, ISearchStrategy_1.normalize)(product.name).split(/\s+/);
            const tagWords = product.tags.flatMap(t => (0, ISearchStrategy_1.normalize)(t).split(/\s+/));
            let bestScore = 0;
            for (const qw of queryWords) {
                for (const nw of [...nameWords, ...tagWords]) {
                    const sim = similarity(qw, nw);
                    if (sim > bestScore)
                        bestScore = sim;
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
exports.FuzzyStrategy = FuzzyStrategy;
