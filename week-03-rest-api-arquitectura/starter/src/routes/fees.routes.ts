import { Router } from 'express';
import * as controller from '../controllers/fees.controller';

export const feesRouter = Router();

feesRouter.get('/', controller.getAll);
feesRouter.get('/:id', controller.getById);
feesRouter.post('/', controller.create);
feesRouter.put('/:id', controller.update);
feesRouter.delete('/:id', controller.remove);
