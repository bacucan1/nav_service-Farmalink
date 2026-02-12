"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExactMatchStrategy = void 0;
const ISearchStrategy_1 = require("./ISearchStrategy");
class ExactMatchStrategy {
    constructor() {
        this.name = 'exact';
        this.description = 'Coincidencia exacta del término en el nombre del producto';
    }
    search(products, request) {
        const query = (0, ISearchStrategy_1.normalize)(request.query.trim());
        return products
            .filter(p => (0, ISearchStrategy_1.normalize)(p.name) === query)
            .map(p => ({
            product: p,
            score: 1.0,
            matchType: 'exact',
        }));
    }
}
exports.ExactMatchStrategy = ExactMatchStrategy;
