import { Router } from 'express';
import { unitStore } from '../store.js';
import type { CreateUnitDto, UpdateUnitDto } from '../types.js';

export const unitsRouter = Router();

// GET /units — Listar todas las unidades
unitsRouter.get('/', (_req, res) => {
  res.json(unitStore.getAll());
});

// GET /units/:id — Obtener unidad por ID
unitsRouter.get('/:id', (req, res) => {
  const unit = unitStore.getById(Number(req.params.id));
  if (!unit) {
    res.status(404).json({ error: 'Unidad no encontrada' });
    return;
  }
  res.json(unit);
});

// POST /units — Crear nueva unidad
unitsRouter.post('/', (req, res) => {
  const { unitNumber, floor, area, ownerId, type, isOccupied } = req.body;

  // Validación básica de campos requeridos
  if (!unitNumber || floor === undefined || area === undefined || !type) {
    res.status(400).json({ error: 'Campos requeridos: unitNumber, floor, area, type' });
    return;
  }

  const dto: CreateUnitDto = {
    unitNumber,
    floor: Number(floor),
    area: Number(area),
    ownerId: ownerId ?? null,
    type,
    isOccupied: isOccupied ?? false,
  };

  const created = unitStore.create(dto);
  res.status(201).json(created);
});

// PUT /units/:id — Actualizar unidad
unitsRouter.put('/:id', (req, res) => {
  const data: UpdateUnitDto = req.body;
  const updated = unitStore.update(Number(req.params.id), data);
  if (!updated) {
    res.status(404).json({ error: 'Unidad no encontrada' });
    return;
  }
  res.json(updated);
});

// DELETE /units/:id — Eliminar unidad
unitsRouter.delete('/:id', (req, res) => {
  const removed = unitStore.remove(Number(req.params.id));
  if (!removed) {
    res.status(404).json({ error: 'Unidad no encontrada' });
    return;
  }
  res.status(204).send();
});
