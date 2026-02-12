"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const NavigationService_1 = require("../services/NavigationService");
const SearchFactory_1 = require("../factories/SearchFactory");
const router = (0, express_1.Router)();
const navService = new NavigationService_1.NavigationService();
// GET /api/search?q=laptop&strategy=partial&limit=5
router.get('/search', (req, res) => {
    const { q, strategy, category, limit, lat, lon } = req.query;
    if (!q || typeof q !== 'string' || q.trim().length === 0) {
        return res.status(400).json({ error: 'Parámetro "q" requerido' });
    }
    const validStrategies = SearchFactory_1.SearchFactory.getAvailableTypes();
    const strat = strategy ?? 'partial';
    if (strategy && !validStrategies.includes(strat)) {
        return res.status(400).json({
            error: `Estrategia inválida. Opciones: ${validStrategies.join(', ')}`,
        });
    }
    const userLocation = lat && lon && typeof lat === 'string' && typeof lon === 'string'
        ? {
            latitude: parseFloat(lat),
            longitude: parseFloat(lon),
        }
        : undefined;
    const result = navService.search({
        query: q.trim(),
        strategy: strat,
        category: typeof category === 'string' ? category : undefined,
        limit: limit ? parseInt(limit, 10) : 10,
        userLocation,
    });
    return res.json(result);
});
// GET /api/suggest?q=lapt
router.get('/suggest', (req, res) => {
    const { q } = req.query;
    if (typeof q !== 'string') {
        return res.status(400).json({ error: 'Parámetro "q" requerido' });
    }
    return res.json(navService.suggest(q));
});
// GET /api/categories
router.get('/categories', (_req, res) => {
    return res.json({
        categories: navService.getCategories(),
        strategies: SearchFactory_1.SearchFactory.getAvailableTypes(),
    });
});
exports.default = router;
