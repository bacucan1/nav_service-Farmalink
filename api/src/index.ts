import express from 'express';
import cors from 'cors';
import searchRouter from './controllers/SearchController';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

app.use('/api', searchRouter);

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

export default app;