"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchFactory = void 0;
const ExactMatchStrategy_1 = require("../strategies/ExactMatchStrategy");
const PartialMatchStrategy_1 = require("../strategies/PartialMatchStrategy");
const CategoryStrategy_1 = require("../strategies/CategoryStrategy");
const FuzzyStrategy_1 = require("../strategies/FuzzyStrategy");
class SearchFactory {
    static create(type = 'partial') {
        if (type === 'auto')
            return this.strategies['partial'];
        return this.strategies[type] ?? this.strategies['partial'];
    }
    static getAll() {
        return Object.values(this.strategies);
    }
    static getAvailableTypes() {
        return Object.keys(this.strategies);
    }
}
exports.SearchFactory = SearchFactory;
SearchFactory.strategies = {
    exact: new ExactMatchStrategy_1.ExactMatchStrategy(),
    partial: new PartialMatchStrategy_1.PartialMatchStrategy(),
    category: new CategoryStrategy_1.CategoryStrategy(),
    fuzzy: new FuzzyStrategy_1.FuzzyStrategy(),
};
