import { Router } from 'express';
import * as controller from '../controllers/owners.controller';

export const ownersRouter = Router();

ownersRouter.get('/', controller.getAll);
ownersRouter.get('/:id', controller.getById);
ownersRouter.post('/', controller.create);
ownersRouter.put('/:id', controller.update);
ownersRouter.delete('/:id', controller.remove);
