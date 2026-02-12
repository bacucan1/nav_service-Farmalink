import { Request, Response, Router } from 'express';
import { NavigationService } from '../services/NavigationService';
import { SearchFactory } from '../factories/SearchFactory';
import { StrategyType } from '../types';

const router = Router();
const navService = new NavigationService();

// GET /api/search?q=laptop&strategy=partial&limit=5
router.get('/search', (req: Request, res: Response) => {
  const { q, strategy, category, limit, lat, lon } = req.query;

  if (!q || typeof q !== 'string' || q.trim().length === 0) {
    return res.status(400).json({ error: 'Parámetro "q" requerido' });
  }

  const validStrategies = SearchFactory.getAvailableTypes();
  const strat = (strategy as StrategyType) ?? 'partial';

  if (strategy && !validStrategies.includes(strat)) {
    return res.status(400).json({
      error: `Estrategia inválida. Opciones: ${validStrategies.join(', ')}`,
    });
  }

  const userLocation = 
    lat && lon && typeof lat === 'string' && typeof lon === 'string'
      ? {
          latitude: parseFloat(lat),
          longitude: parseFloat(lon),
        }
      : undefined;

  const result = navService.search({
    query: q.trim(),
    strategy: strat,
    category: typeof category === 'string' ? category : undefined,
    limit: limit ? parseInt(limit as string, 10) : 10,
    userLocation,
  });

  return res.json(result);
});

// GET /api/suggest?q=lapt
router.get('/suggest', (req: Request, res: Response) => {
  const { q } = req.query;

  if (typeof q !== 'string') {
    return res.status(400).json({ error: 'Parámetro "q" requerido' });
  }

  return res.json(navService.suggest(q));
});

// GET /api/categories
router.get('/categories', (_req: Request, res: Response) => {
  return res.json({
    categories: navService.getCategories(),
    strategies: SearchFactory.getAvailableTypes(),
  });
});

export default router;