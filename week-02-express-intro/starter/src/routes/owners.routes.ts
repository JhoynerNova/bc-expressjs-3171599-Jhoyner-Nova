import { Router } from 'express';
import { ownerStore } from '../store.js';
import type { CreateOwnerDto, UpdateOwnerDto } from '../types.js';

export const ownersRouter = Router();

// GET /owners — Listar todos los propietarios
ownersRouter.get('/', (_req, res) => {
  res.json(ownerStore.getAll());
});

// GET /owners/:id — Obtener propietario por ID
ownersRouter.get('/:id', (req, res) => {
  const owner = ownerStore.getById(Number(req.params.id));
  if (!owner) {
    res.status(404).json({ error: 'Propietario no encontrado' });
    return;
  }
  res.json(owner);
});

// POST /owners — Crear nuevo propietario
ownersRouter.post('/', (req, res) => {
  const { firstName, lastName, document, email, phone } = req.body;

  // Validación básica de campos requeridos
  if (!firstName || !lastName || !document || !email || !phone) {
    res.status(400).json({ error: 'Campos requeridos: firstName, lastName, document, email, phone' });
    return;
  }

  const dto: CreateOwnerDto = { firstName, lastName, document, email, phone };
  const created = ownerStore.create(dto);
  res.status(201).json(created);
});

// PUT /owners/:id — Actualizar propietario
ownersRouter.put('/:id', (req, res) => {
  const data: UpdateOwnerDto = req.body;
  const updated = ownerStore.update(Number(req.params.id), data);
  if (!updated) {
    res.status(404).json({ error: 'Propietario no encontrado' });
    return;
  }
  res.json(updated);
});

// DELETE /owners/:id — Eliminar propietario
ownersRouter.delete('/:id', (req, res) => {
  const removed = ownerStore.remove(Number(req.params.id));
  if (!removed) {
    res.status(404).json({ error: 'Propietario no encontrado' });
    return;
  }
  res.status(204).send();
});
