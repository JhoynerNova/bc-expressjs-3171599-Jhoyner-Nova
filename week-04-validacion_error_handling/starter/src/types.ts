// ============================================
// TYPES — Adapta estos tipos a tu dominio
// ============================================

export interface Unit {
  id: number;
  unitNumber: string; // Ej: '101A', '502B'
  type: 'apartment' | 'parking' | 'storage';
  ownerId: number | null;
  active: boolean;
  createdAt: string;
}

// DTO para crear — sin campos auto-generados
export type CreateUnitDto = Omit<Unit, 'id' | 'createdAt'>;

// DTO para actualizar — todos los campos opcionales
export type UpdateUnitDto = Partial<CreateUnitDto>;

export interface Owner {
  id: number;
  name: string;
  email: string;
  phone: string;
  active: boolean;
  createdAt: string;
}

export type CreateOwnerDto = Omit<Owner, 'id' | 'createdAt'>;
export type UpdateOwnerDto = Partial<CreateOwnerDto>;

export interface Fee {
  id: number;
  unitId: number;
  amount: number;
  status: 'pending' | 'paid' | 'overdue';
  dueDate: string;
  createdAt: string;
}

export type CreateFeeDto = Omit<Fee, 'id' | 'createdAt'>;
export type UpdateFeeDto = Partial<CreateFeeDto>;

export interface Maintenance {
  id: number;
  description: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  cost: number;
  scheduledDate: string;
  createdAt: string;
}

export type CreateMaintenanceDto = Omit<Maintenance, 'id' | 'createdAt'>;
export type UpdateMaintenanceDto = Partial<CreateMaintenanceDto>;

// Contratos de respuesta (no cambiar nombres — son genéricos)
export interface SingleResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}
