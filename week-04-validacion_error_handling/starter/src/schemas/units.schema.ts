import { z } from 'zod';

export const createUnitSchema = z.object({
  unitNumber: z.string({ error: 'unitNumber es obligatorio' })
    .min(1, 'unitNumber no puede estar vacío')
    .max(10, 'unitNumber máximo 10 caracteres')
    .trim(),

  type: z.enum(['apartment', 'parking', 'storage'], {
    message: 'type debe ser: apartment, parking o storage',
  }),

  ownerId: z.number().int().positive().nullable().optional(),

  active: z.boolean().default(true),
});

export const updateUnitSchema = createUnitSchema.partial();

export type CreateUnitDto = z.infer<typeof createUnitSchema>;
export type UpdateUnitDto = z.infer<typeof updateUnitSchema>;
