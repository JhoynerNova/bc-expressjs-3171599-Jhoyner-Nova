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
