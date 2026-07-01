import { Router } from 'express';
import * as controller from '../controllers/fees.controller';
import { validateDto } from '../middlewares/validate.middleware';
import { createFeeSchema, updateFeeSchema } from '../schemas/fees.schema';

export const feesRouter = Router();

feesRouter.get('/', controller.getAll);
feesRouter.get('/:id', controller.getById);
feesRouter.post('/', validateDto(createFeeSchema), controller.create);
feesRouter.put('/:id', validateDto(updateFeeSchema), controller.update);
feesRouter.delete('/:id', controller.remove);
