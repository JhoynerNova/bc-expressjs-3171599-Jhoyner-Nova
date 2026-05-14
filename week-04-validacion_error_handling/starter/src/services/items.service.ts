// ============================================
// SERVICE — lógica de negocio
// Dominio: Administración de Edificios — Unidades
// ============================================
import { Unit, PaginatedResponse } from '../types';
import * as repo from '../repositories/items.repository';
import { AppError } from '../errors/AppError';

interface FindAllOptions {
  page: number;
  limit: number;
}

// Listar con paginación offset
export async function findAll(opts: FindAllOptions): Promise<PaginatedResponse<Unit>> {
  const { page, limit } = opts;
  const all = await repo.findAll();
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  return { data, total: all.length, page, limit };
}

// Buscar por ID — lanza AppError 404 si no existe
export async function findById(id: number): Promise<Unit> {
  const unit = await repo.findById(id);
  if (!unit) throw new AppError(404, `Unidad ${id} no encontrada`);
  return unit;
}

// Crear nueva unidad
export async function create(dto: repo.CreateUnitRepoDto): Promise<Unit> {
  return repo.create(dto);
}

// Actualizar unidad — lanza AppError 404 si no existe
export async function update(id: number, dto: repo.UpdateUnitRepoDto): Promise<Unit> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Unidad ${id} no encontrada`);
  const updated = await repo.update(id, dto);
  return updated!;
}

// Eliminar unidad — lanza AppError 404 si no existe
export async function remove(id: number): Promise<void> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Unidad ${id} no encontrada`);
  await repo.remove(id);
}
