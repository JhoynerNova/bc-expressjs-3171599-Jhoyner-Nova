import { z } from 'zod';

export const createItemSchema = z.object({
  code: z.string().min(1, 'El código es requerido').max(20),
  typeId: z.number().int().positive('El tipo de unidad es requerido'),
  floor: z.number().int('El piso debe ser un número entero').min(-5, 'El piso mínimo es -5').max(50, 'El piso máximo es 50'),
  area: z.number().positive('El área debe ser mayor que cero'),
  ownerName: z.string().min(1, 'El nombre del propietario es requerido').max(100),
  isOccupied: z.boolean(),
  monthlyFee: z.number().nonnegative('La tarifa mensual no puede ser negativa'),
  notes: z.string().max(500).optional(),
});

export const updateItemSchema = createItemSchema.partial();

export type CreateItemDto = z.infer<typeof createItemSchema>;
export type UpdateItemDto = z.infer<typeof updateItemSchema>;
