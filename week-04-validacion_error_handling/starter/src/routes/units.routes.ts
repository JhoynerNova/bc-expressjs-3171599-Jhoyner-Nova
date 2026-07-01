// ============================================
// ROUTES — Mapeo de URLs a controllers
// ============================================

import { Router } from 'express';
import * as controller from '../controllers/units.controller';
import { validateDto } from '../middlewares/validate.middleware';
import { createUnitSchema, updateUnitSchema } from '../schemas/units.schema';

export const unitsRouter = Router();

unitsRouter.get('/', controller.getAll);
unitsRouter.get('/:id', controller.getById);
unitsRouter.post('/', validateDto(createUnitSchema), controller.create);
unitsRouter.put('/:id', validateDto(updateUnitSchema), controller.update);
unitsRouter.delete('/:id', controller.remove);
