// ============================================
// SCHEMAS — Dominio: Administración de Edificios
// Validación con Zod para el recurso Unit
// ============================================
import { z } from 'zod';

// Schema de creación con validaciones específicas del dominio
export const createUnitSchema = z.object({
  // Número de unidad: obligatorio, formato alfanumérico
  unitNumber: z.string({ error: 'unitNumber es obligatorio' })
    .min(1, 'unitNumber no puede estar vacío')
    .max(10, 'unitNumber máximo 10 caracteres')
    .trim(),

  // Piso: entero positivo (mínimo 1)
  floor: z.number({ error: 'floor es obligatorio' })
    .int('floor debe ser un número entero')
    .positive('floor debe ser mayor a 0'),

  // Área en m²: número positivo
  area: z.number({ error: 'area es obligatorio' })
    .positive('area debe ser mayor a 0'),

  // Tipo de unidad: solo valores permitidos
  type: z.enum(['apartamento', 'local', 'parqueadero'], {
    message: 'type debe ser: apartamento, local o parqueadero',
  }),

  // Nombre del propietario: obligatorio
  ownerName: z.string({ error: 'ownerName es obligatorio' })
    .min(1, 'ownerName no puede estar vacío')
    .max(100, 'ownerName máximo 100 caracteres')
    .trim(),

  // Cuota mensual: número positivo
  monthlyFee: z.number({ error: 'monthlyFee es obligatorio' })
    .positive('monthlyFee debe ser mayor a 0'),

  // Está ocupado: booleano, por defecto false
  isOccupied: z.boolean().default(false),
});

// Schema de actualización: todos los campos opcionales (.partial())
export const updateUnitSchema = createUnitSchema.partial();

// Tipos inferidos desde los schemas (single source of truth)
export type CreateUnitDto = z.infer<typeof createUnitSchema>;
export type UpdateUnitDto = z.infer<typeof updateUnitSchema>;
