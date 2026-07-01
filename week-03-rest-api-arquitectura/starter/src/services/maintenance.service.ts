import * as repository from '../repositories/maintenance.repository';
import { CreateMaintenanceDto, UpdateMaintenanceDto, PaginationParams, PaginatedResponse, Maintenance } from '../types';

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Maintenance>> {
  return repository.findAll(params);
}

export async function findById(id: number): Promise<Maintenance | undefined> {
  return repository.findById(id);
}

export async function create(dto: CreateMaintenanceDto): Promise<Maintenance> {
  return repository.create(dto);
}

export async function update(id: number, dto: UpdateMaintenanceDto): Promise<Maintenance | undefined> {
  return repository.update(id, dto);
}

export async function remove(id: number): Promise<boolean> {
  return repository.remove(id);
}
