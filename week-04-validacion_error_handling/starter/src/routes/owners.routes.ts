import { Router } from 'express';
import * as controller from '../controllers/owners.controller';
import { validateDto } from '../middlewares/validate.middleware';
import { createOwnerSchema, updateOwnerSchema } from '../schemas/owners.schema';

export const ownersRouter = Router();

ownersRouter.get('/', controller.getAll);
ownersRouter.get('/:id', controller.getById);
ownersRouter.post('/', validateDto(createOwnerSchema), controller.create);
ownersRouter.put('/:id', validateDto(updateOwnerSchema), controller.update);
ownersRouter.delete('/:id', controller.remove);
