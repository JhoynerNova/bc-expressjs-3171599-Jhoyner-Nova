import { Router } from 'express';
import * as controller from '../controllers/maintenance.controller';
import { validateDto } from '../middlewares/validate.middleware';
import { createMaintenanceSchema, updateMaintenanceSchema } from '../schemas/maintenance.schema';

export const maintenanceRouter = Router();

maintenanceRouter.get('/', controller.getAll);
maintenanceRouter.get('/:id', controller.getById);
maintenanceRouter.post('/', validateDto(createMaintenanceSchema), controller.create);
maintenanceRouter.put('/:id', validateDto(updateMaintenanceSchema), controller.update);
maintenanceRouter.delete('/:id', controller.remove);
