import { z } from 'zod';

export const createFeeSchema = z.object({
  unitId: z.number().int().positive(),
  amount: z.number().positive(),
  status: z.enum(['pending', 'paid', 'overdue']),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Debe ser formato YYYY-MM-DD'),
});

export const updateFeeSchema = createFeeSchema.partial();

export type CreateFeeDto = z.infer<typeof createFeeSchema>;
export type UpdateFeeDto = z.infer<typeof updateFeeSchema>;
