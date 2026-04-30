import { Router } from 'express';
import { maintenanceStore } from '../store.js';
import type { CreateMaintenanceDto, UpdateMaintenanceDto } from '../types.js';

export const maintenanceRouter = Router();

// GET /maintenance — Listar todas las solicitudes de mantenimiento
maintenanceRouter.get('/', (_req, res) => {
  res.json(maintenanceStore.getAll());
});

// GET /maintenance/:id — Obtener solicitud por ID
maintenanceRouter.get('/:id', (req, res) => {
  const maintenance = maintenanceStore.getById(Number(req.params.id));
  if (!maintenance) {
    res.status(404).json({ error: 'Solicitud de mantenimiento no encontrada' });
    return;
  }
  res.json(maintenance);
});

// POST /maintenance — Crear nueva solicitud de mantenimiento
maintenanceRouter.post('/', (req, res) => {
  const { unitId, description, priority, status, createdAt, completedAt } = req.body;

  // Validación básica de campos requeridos
  if (unitId === undefined || !description || !priority) {
    res.status(400).json({ error: 'Campos requeridos: unitId, description, priority' });
    return;
  }

  const dto: CreateMaintenanceDto = {
    unitId: Number(unitId),
    description,
    priority,
    status: status ?? 'pendiente',
    createdAt: createdAt ?? new Date().toISOString(),
    completedAt: completedAt ?? null,
  };

  const created = maintenanceStore.create(dto);
  res.status(201).json(created);
});

// PUT /maintenance/:id — Actualizar solicitud de mantenimiento
maintenanceRouter.put('/:id', (req, res) => {
  const data: UpdateMaintenanceDto = req.body;
  const updated = maintenanceStore.update(Number(req.params.id), data);
  if (!updated) {
    res.status(404).json({ error: 'Solicitud de mantenimiento no encontrada' });
    return;
  }
  res.json(updated);
});

// DELETE /maintenance/:id — Eliminar solicitud de mantenimiento
maintenanceRouter.delete('/:id', (req, res) => {
  const removed = maintenanceStore.remove(Number(req.params.id));
  if (!removed) {
    res.status(404).json({ error: 'Solicitud de mantenimiento no encontrada' });
    return;
  }
  res.status(204).send();
});
