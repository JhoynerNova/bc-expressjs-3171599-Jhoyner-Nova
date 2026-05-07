// ============================================
// APP — Configuración Express
// ============================================
import express from 'express';
import { unitsRouter } from './routes/units.routes';
import { ownersRouter } from './routes/owners.routes';
import { feesRouter } from './routes/fees.routes';
import { maintenanceRouter } from './routes/maintenance.routes';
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

// Rutas del dominio: Administración de Edificios
app.use('/api/v1/units', unitsRouter);
app.use('/api/v1/owners', ownersRouter);
app.use('/api/v1/fees', feesRouter);
app.use('/api/v1/maintenance', maintenanceRouter);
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
