import { z } from 'zod';

export const createOwnerSchema = z.object({
  name: z.string().min(1, 'Name no puede estar vacío').trim(),
  email: z.string().email('Email inválido'),
  phone: z.string().min(5, 'Teléfono muy corto').trim(),
  active: z.boolean().default(true),
});

export const updateOwnerSchema = createOwnerSchema.partial();

export type CreateOwnerDto = z.infer<typeof createOwnerSchema>;
export type UpdateOwnerDto = z.infer<typeof updateOwnerSchema>;
