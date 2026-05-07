// ============================================
// APP — Configuración Express
// ============================================
import express from 'express';
import { unitsRouter } from './routes/units.routes';
import { ErrorResponse } from './types';

const app = express();

app.use(express.json());

// Ruta de bienvenida en la raíz
app.get('/', (_req, res) => {
  res.json({ message: 'Bienvenido a la API de Administración de Edificios (Week 03)' });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', week: '03', project: 'api-arquitectura' });
});

// TODO: Cambia 'items' por la ruta de tu dominio (ej: 'books', 'medicines')
app.use('/api/v1/units', unitsRouter);

// Error handler — no modificar
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err.message);
  const response: ErrorResponse = {
    error: 'Internal Server Error',
    message: err.message,
  };
  res.status(500).json(response);
});

export default app;
