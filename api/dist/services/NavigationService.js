"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavigationService = void 0;
const SearchFactory_1 = require("../factories/SearchFactory");
const types_1 = require("../types");
const catalog_json_1 = __importDefault(require("../data/catalog.json"));
const ISearchStrategy_1 = require("../strategies/ISearchStrategy");
class NavigationService {
    constructor() {
        this.products = catalog_json_1.default.products;
        this.categories = catalog_json_1.default.categories;
    }
    search(request) {
        const t0 = Date.now();
        const strategy = SearchFactory_1.SearchFactory.create(request.strategy ?? 'partial');
        const limit = request.limit ?? 10;
        let results = strategy.search(this.products, request);
        if (request.userLocation) {
            results = results
                .map(result => {
                if (result.product.location) {
                    const distance = (0, types_1.haversineDistance)(request.userLocation.latitude, request.userLocation.longitude, result.product.location.coordinates[0], result.product.location.coordinates[1]);
                    return { ...result, distance };
                }
                return result;
            })
                .sort((a, b) => {
                if (a.distance !== undefined && b.distance !== undefined) {
                    return a.distance - b.distance;
                }
                if (a.distance !== undefined)
                    return -1;
                if (b.distance !== undefined)
                    return 1;
                return b.score - a.score;
            });
        }
        results = results.slice(0, limit);
        return {
            query: request.query,
            results,
            suggestions: this.buildSuggestions(request.query, results.map(r => r.product)),
            totalFound: results.length,
            strategiesUsed: [request.strategy ?? 'partial'],
            executionMs: Date.now() - t0,
        };
    }
    suggest(query) {
        const t0 = Date.now();
        if (!query || query.trim().length < 2) {
            return this.emptyResponse(query, Date.now() - t0);
        }
        const req = { query, limit: 5 };
        const partialResults = SearchFactory_1.SearchFactory.create('partial').search(this.products, req);
        const fuzzyResults = SearchFactory_1.SearchFactory.create('fuzzy').search(this.products, req);
        const categoryResults = SearchFactory_1.SearchFactory.create('category').search(this.products, req);
        const merged = new Map();
        for (const r of [...partialResults, ...categoryResults, ...fuzzyResults]) {
            const existing = merged.get(r.product.id);
            if (!existing || r.score > existing.score)
                merged.set(r.product.id, r);
        }
        const results = Array.from(merged.values())
            .sort((a, b) => b.score - a.score)
            .slice(0, 8);
        const strategiesUsed = ['partial', 'category', 'fuzzy'];
        return {
            query,
            results,
            suggestions: this.buildSuggestions(query, results.map(r => r.product)),
            totalFound: results.length,
            strategiesUsed,
            executionMs: Date.now() - t0,
        };
    }
    getCategories() {
        return this.categories;
    }
    buildSuggestions(query, found) {
        const suggestions = [];
        const normQuery = (0, ISearchStrategy_1.normalize)(query);
        // Sugerencias por categoría
        const catCount = new Map();
        for (const p of found) {
            catCount.set(p.category, (catCount.get(p.category) ?? 0) + 1);
        }
        for (const [cat, count] of catCount.entries()) {
            suggestions.push({ text: cat, type: 'category', count });
        }
        // Sugerencias por tags relacionados
        const tagFreq = new Map();
        for (const p of found) {
            for (const tag of p.tags) {
                const normTag = (0, ISearchStrategy_1.normalize)(tag);
                if (!normTag.includes(normQuery) && normTag !== normQuery) {
                    tagFreq.set(tag, (tagFreq.get(tag) ?? 0) + 1);
                }
            }
        }
        const topTags = [...tagFreq.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4);
        for (const [tag, count] of topTags) {
            suggestions.push({ text: tag, type: 'related', count });
        }
        // Corrección si no hay resultados
        if (found.length === 0) {
            const closest = this.findClosestTerm(normQuery);
            if (closest) {
                suggestions.push({ text: closest, type: 'correction', count: 1 });
            }
        }
        return suggestions.slice(0, 8);
    }
    findClosestTerm(query) {
        let best = null;
        let bestSim = 0;
        for (const p of this.products) {
            const words = (0, ISearchStrategy_1.normalize)(p.name).split(/\s+/);
            for (const w of words) {
                if (w.length < 3)
                    continue;
                const sim = this.jaccard(query, w);
                if (sim > bestSim && sim > 0.4) {
                    bestSim = sim;
                    best = p.name;
                }
            }
        }
        return best;
    }
    jaccard(a, b) {
        const bigrams = (s) => new Set(Array.from({ length: s.length - 1 }, (_, i) => s.slice(i, i + 2)));
        const setA = bigrams(a);
        const setB = bigrams(b);
        const intersection = [...setA].filter(x => setB.has(x)).length;
        const union = new Set([...setA, ...setB]).size;
        return union === 0 ? 0 : intersection / union;
    }
    emptyResponse(query, ms) {
        return {
            query, results: [], suggestions: [],
            totalFound: 0, strategiesUsed: [], executionMs: ms,
        };
    }
}
exports.NavigationService = NavigationService;
