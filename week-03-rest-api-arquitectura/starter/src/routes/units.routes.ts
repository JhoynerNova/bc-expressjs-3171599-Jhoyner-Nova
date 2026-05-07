// ============================================
// ROUTES — Mapeo de URLs a controllers
// ============================================

import { Router } from 'express';
import * as controller from '../controllers/units.controller';

export const unitsRouter = Router();

unitsRouter.get('/', controller.getAll);
unitsRouter.get('/:id', controller.getById);
unitsRouter.post('/', controller.create);
unitsRouter.put('/:id', controller.update);
unitsRouter.delete('/:id', controller.remove);
