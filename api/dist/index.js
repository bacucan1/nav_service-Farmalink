"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const SearchController_1 = __importDefault(require("./controllers/SearchController"));
const app = (0, express_1.default)();
const PORT = process.env.PORT ?? 3000;
app.use((0, cors_1.default)({ origin: 'http://localhost:5173' }));
app.use(express_1.default.json());
app.use((req, _res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
});
app.use('/api', SearchController_1.default);
app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        service: 'nav-service',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
    });
});
app.use((_req, res) => {
    res.status(404).json({ error: 'Endpoint no encontrado' });
});
app.listen(PORT, () => {
    console.log(`🧭 Nav Service corriendo en http://localhost:${PORT}`);
    console.log(`   Endpoints: /api/search  /api/suggest  /api/categories`);
});
exports.default = app;
