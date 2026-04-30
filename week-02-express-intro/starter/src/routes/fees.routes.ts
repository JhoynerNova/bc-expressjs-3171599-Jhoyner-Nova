import { Router } from 'express';
import { feeStore } from '../store.js';
import type { CreateFeeDto, UpdateFeeDto } from '../types.js';

export const feesRouter = Router();

// GET /fees — Listar todas las cuotas
feesRouter.get('/', (_req, res) => {
  res.json(feeStore.getAll());
});

// GET /fees/:id — Obtener cuota por ID
feesRouter.get('/:id', (req, res) => {
  const fee = feeStore.getById(Number(req.params.id));
  if (!fee) {
    res.status(404).json({ error: 'Cuota no encontrada' });
    return;
  }
  res.json(fee);
});

// POST /fees — Crear nueva cuota
feesRouter.post('/', (req, res) => {
  const { unitId, month, amount, isPaid, paidAt } = req.body;

  // Validación básica de campos requeridos
  if (unitId === undefined || !month || amount === undefined) {
    res.status(400).json({ error: 'Campos requeridos: unitId, month, amount' });
    return;
  }

  const dto: CreateFeeDto = {
    unitId: Number(unitId),
    month,
    amount: Number(amount),
    isPaid: isPaid ?? false,
    paidAt: paidAt ?? null,
  };

  const created = feeStore.create(dto);
  res.status(201).json(created);
});

// PUT /fees/:id — Actualizar cuota
feesRouter.put('/:id', (req, res) => {
  const data: UpdateFeeDto = req.body;
  const updated = feeStore.update(Number(req.params.id), data);
  if (!updated) {
    res.status(404).json({ error: 'Cuota no encontrada' });
    return;
  }
  res.json(updated);
});

// DELETE /fees/:id — Eliminar cuota
feesRouter.delete('/:id', (req, res) => {
  const removed = feeStore.remove(Number(req.params.id));
  if (!removed) {
    res.status(404).json({ error: 'Cuota no encontrada' });
    return;
  }
  res.status(204).send();
});
