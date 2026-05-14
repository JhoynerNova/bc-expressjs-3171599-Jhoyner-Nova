// ============================================
// TYPES — Dominio: Administración de Edificios
// Aprendiz: Jhoyner Arley Nova Oviedo — 3171599
// ============================================

// Entidad principal: Unidad (apartamento, local, parqueadero)
export interface Unit {
  id: number;
  unitNumber: string;      // Número del apartamento, ej: "101", "PH-01"
  floor: number;           // Piso donde se ubica
  area: number;            // Área en m²
  type: string;            // "apartamento" | "local" | "parqueadero"
  ownerName: string;       // Nombre del propietario
  monthlyFee: number;      // Cuota mensual de administración en COP
  isOccupied: boolean;     // Si está ocupado actualmente
  createdAt: Date;
}

// Tipos de respuesta genéricos
export interface SingleResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ValidationErrorResponse {
  error: string;
  message: string;
  issues: Array<{ field: string; message: string }>;
}

export interface ErrorResponse {
  error: string;
  message: string;
  stack?: string;
}
