"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryStrategy = void 0;
const ISearchStrategy_1 = require("./ISearchStrategy");
class CategoryStrategy {
    constructor() {
        this.name = 'category';
        this.description = 'Búsqueda dentro de una categoría o subcategoría específica';
    }
    search(products, request) {
        const query = (0, ISearchStrategy_1.normalize)(request.query.trim());
        const filterCat = request.category ? (0, ISearchStrategy_1.normalize)(request.category) : undefined;
        const results = [];
        for (const product of products) {
            const normCat = (0, ISearchStrategy_1.normalize)(product.category);
            const normSub = (0, ISearchStrategy_1.normalize)(product.subcategory);
            const normName = (0, ISearchStrategy_1.normalize)(product.name);
            let score = 0;
            if (filterCat) {
                if (normCat !== filterCat && normSub !== filterCat)
                    continue;
                score = 0.6;
            }
            if (query && normName.includes(query)) {
                score += 0.35;
            }
            if (!query && filterCat)
                score = 0.5;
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
exports.CategoryStrategy = CategoryStrategy;
