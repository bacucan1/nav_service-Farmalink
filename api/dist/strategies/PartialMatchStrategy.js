"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartialMatchStrategy = void 0;
const ISearchStrategy_1 = require("./ISearchStrategy");
class PartialMatchStrategy {
    constructor() {
        this.name = 'partial';
        this.description = 'El término aparece dentro del nombre, descripción o tags';
    }
    search(products, request) {
        const query = (0, ISearchStrategy_1.normalize)(request.query.trim());
        if (!query)
            return [];
        const results = [];
        for (const product of products) {
            const normName = (0, ISearchStrategy_1.normalize)(product.name);
            const normDesc = (0, ISearchStrategy_1.normalize)(product.description);
            const normTags = product.tags.map(ISearchStrategy_1.normalize);
            let score = 0;
            let matchType = 'partial';
            if (normName.includes(query)) {
                score = query.length / normName.length;
                score = Math.min(score + 0.3, 0.99);
            }
            else if (normDesc.includes(query)) {
                score = 0.5;
            }
            else if (normTags.some(t => t.includes(query))) {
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
exports.PartialMatchStrategy = PartialMatchStrategy;
