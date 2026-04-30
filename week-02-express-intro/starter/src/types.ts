// ============================================
// TYPES: Interfaces del dominio — Administración de Edificios
// ============================================
// Dominio: Administración de edificios
// Aprendiz: Jhoyner Arley Nova Oviedo — 3171599
//
// Se definen 4 recursos principales:
// - Unit:        Unidad/apartamento del edificio
// - Owner:       Propietario de una unidad
// - Fee:         Cuota de administración
// - Maintenance: Solicitud de mantenimiento

// ---- UNIT (Unidad / Apartamento) ----
export interface Unit {
  id: number;
  unitNumber: string;      // Número del apartamento, ej: "101", "PH-01"
  floor: number;           // Piso donde se ubica
  area: number;            // Área en m²
  ownerId: number | null;  // ID del propietario (null si no tiene)
  type: string;            // Tipo: "apartamento" | "local" | "parqueadero"
  isOccupied: boolean;     // Si está ocupado actualmente
}

export type CreateUnitDto = Omit<Unit, 'id'>;
export type UpdateUnitDto = Partial<CreateUnitDto>;

// ---- OWNER (Propietario) ----
export interface Owner {
  id: number;
  firstName: string;       // Nombre del propietario
  lastName: string;        // Apellido del propietario
  document: string;        // Cédula o documento de identidad
  email: string;           // Correo electrónico
  phone: string;           // Teléfono de contacto
}

export type CreateOwnerDto = Omit<Owner, 'id'>;
export type UpdateOwnerDto = Partial<CreateOwnerDto>;

// ---- FEE (Cuota de Administración) ----
export interface Fee {
  id: number;
  unitId: number;          // ID de la unidad que debe pagar
  month: string;           // Mes de la cuota, ej: "2026-04"
  amount: number;          // Monto en pesos colombianos
  isPaid: boolean;         // Si ya fue pagada
  paidAt: string | null;   // Fecha de pago (ISO string) o null
}

export type CreateFeeDto = Omit<Fee, 'id'>;
export type UpdateFeeDto = Partial<CreateFeeDto>;

// ---- MAINTENANCE (Solicitud de Mantenimiento) ----
export interface Maintenance {
  id: number;
  unitId: number;          // ID de la unidad que solicita
  description: string;     // Descripción del problema
  priority: string;        // "baja" | "media" | "alta" | "urgente"
  status: string;          // "pendiente" | "en_progreso" | "completado" | "cancelado"
  createdAt: string;       // Fecha de creación (ISO string)
  completedAt: string | null; // Fecha de cierre o null
}

export type CreateMaintenanceDto = Omit<Maintenance, 'id'>;
export type UpdateMaintenanceDto = Partial<CreateMaintenanceDto>;
