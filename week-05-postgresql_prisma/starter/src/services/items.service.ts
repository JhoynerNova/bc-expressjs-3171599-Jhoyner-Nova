import { AppError } from '../errors/AppError';
import * as repo from '../repositories/items.repository';
import type { CreateItemDto, UpdateItemDto } from '../schemas/items.schema';

export async function listItems(page: number, limit: number) {
  return repo.findAll(page, limit);
}

export async function getItem(id: number) {
  const item = await repo.findById(id);
  if (!item) {
    throw new AppError(404, 'Unidad no encontrada');
  }
  return item;
}

export async function createItem(data: CreateItemDto) {
  return repo.create(data);
}

export async function updateItem(id: number, data: UpdateItemDto) {
  return repo.update(id, data);
}

export async function deleteItem(id: number) {
  return repo.remove(id);
}
