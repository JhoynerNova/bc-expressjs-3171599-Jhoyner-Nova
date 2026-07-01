import { Router } from 'express';
import * as controller from '../controllers/maintenance.controller';

export const maintenanceRouter = Router();

maintenanceRouter.get('/', controller.getAll);
maintenanceRouter.get('/:id', controller.getById);
maintenanceRouter.post('/', controller.create);
maintenanceRouter.put('/:id', controller.update);
maintenanceRouter.delete('/:id', controller.remove);
