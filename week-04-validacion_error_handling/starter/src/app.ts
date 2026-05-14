// ============================================
// APP — configuración de Express
// Dominio: Administración de Edificios
// ============================================
import express from 'express';
import { morganMiddleware } from './config/logger';
import unitsRouter from './routes/items.routes';
import { notFound } from './middlewares/notFound';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// 1. Middlewares generales
app.use(express.json());
app.use(morganMiddleware);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// 2. Rutas del dominio — Unidades del edificio
app.use('/api/v1/units', unitsRouter);

// 3. Rutas no encontradas (después de todas las rutas)
app.use(notFound);

// 4. Error handler global (SIEMPRE último — 4 parámetros)
app.use(errorHandler);

export default app;
