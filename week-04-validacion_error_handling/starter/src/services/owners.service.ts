import * as repository from '../repositories/owners.repository';
import { CreateOwnerDto, UpdateOwnerDto, PaginationParams, PaginatedResponse, Owner } from '../types';

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Owner>> {
  return repository.findAll(params);
}

export async function findById(id: number): Promise<Owner | undefined> {
  return repository.findById(id);
}

export async function create(dto: CreateOwnerDto): Promise<Owner> {
  return repository.create(dto);
}

export async function update(id: number, dto: UpdateOwnerDto): Promise<Owner | undefined> {
  return repository.update(id, dto);
}

export async function remove(id: number): Promise<boolean> {
  return repository.remove(id);
}
