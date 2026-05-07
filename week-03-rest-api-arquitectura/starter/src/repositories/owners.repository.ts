import { Owner, CreateOwnerDto, UpdateOwnerDto, PaginationParams, PaginatedResponse } from '../types';

let owners: Owner[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '1234567890', active: true, createdAt: new Date().toISOString() },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '0987654321', active: true, createdAt: new Date().toISOString() },
];
let nextId = 3;

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Owner>> {
  const { page, limit } = params;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  
  const data = owners.slice(startIndex, endIndex);
  
  return {
    data,
    total: owners.length,
    page,
    limit,
  };
}

export async function findById(id: number): Promise<Owner | undefined> {
  return owners.find(o => o.id === id);
}

export async function create(dto: CreateOwnerDto): Promise<Owner> {
  const newOwner: Owner = {
    id: nextId++,
    ...dto,
    createdAt: new Date().toISOString(),
  };
  owners.push(newOwner);
  return newOwner;
}

export async function update(id: number, dto: UpdateOwnerDto): Promise<Owner | undefined> {
  const index = owners.findIndex(o => o.id === id);
  if (index === -1) return undefined;

  owners[index] = { ...owners[index], ...dto };
  return owners[index];
}

export async function remove(id: number): Promise<boolean> {
  const index = owners.findIndex(o => o.id === id);
  if (index === -1) return false;

  owners.splice(index, 1);
  return true;
}
