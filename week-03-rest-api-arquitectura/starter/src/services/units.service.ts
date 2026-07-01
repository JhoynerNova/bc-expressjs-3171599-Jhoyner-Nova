// ============================================
// SERVICE — Lógica de negocio
// ============================================

import { CreateUnitDto, UpdateUnitDto, Unit, PaginatedResponse, PaginationParams } from '../types';
import * as repo from '../repositories/units.repository';

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Unit>> {
  // Obtener todos del repo, aplicar paginación y retornar PaginatedResponse
  const { page, limit } = params;
  const all = await repo.findAll();
  
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  
  return { 
    data, 
    total: all.length, 
    page, 
    limit 
  };
}

export async function findById(id: number): Promise<Unit | undefined> {
  // Delegar al repo
  return repo.findById(id);
}

export async function create(dto: CreateUnitDto): Promise<Unit> {
  // Aquí irían validaciones de negocio si las hubiese (e.g. unitNumber no duplicado)
  return repo.create(dto);
}

export async function update(id: number, dto: UpdateUnitDto): Promise<Unit | undefined> {
  // Verificar existencia con findById, luego actualizar
  const exists = await repo.findById(id);
  if (!exists) return undefined;
  
  return repo.update(id, dto);
}

export async function remove(id: number): Promise<boolean> {
  // Verificar existencia, luego eliminar
  const exists = await repo.findById(id);
  if (!exists) return false;
  
  return repo.remove(id);
}
