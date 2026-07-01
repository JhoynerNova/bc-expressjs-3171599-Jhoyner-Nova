import * as repository from '../repositories/fees.repository';
import { CreateFeeDto, UpdateFeeDto, PaginationParams, PaginatedResponse, Fee } from '../types';

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Fee>> {
  return repository.findAll(params);
}

export async function findById(id: number): Promise<Fee | undefined> {
  return repository.findById(id);
}

export async function create(dto: CreateFeeDto): Promise<Fee> {
  return repository.create(dto);
}

export async function update(id: number, dto: UpdateFeeDto): Promise<Fee | undefined> {
  return repository.update(id, dto);
}

export async function remove(id: number): Promise<boolean> {
  return repository.remove(id);
}
