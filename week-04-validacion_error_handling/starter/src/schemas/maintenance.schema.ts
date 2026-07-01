import { z } from 'zod';

export const createMaintenanceSchema = z.object({
  description: z.string().min(1, 'Descripción no puede estar vacía').trim(),
  status: z.enum(['scheduled', 'in_progress', 'completed', 'cancelled']),
  cost: z.number().nonnegative(),
  scheduledDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Debe ser formato YYYY-MM-DD'),
});

export const updateMaintenanceSchema = createMaintenanceSchema.partial();

export type CreateMaintenanceDto = z.infer<typeof createMaintenanceSchema>;
export type UpdateMaintenanceDto = z.infer<typeof updateMaintenanceSchema>;
