import { Fee, CreateFeeDto, UpdateFeeDto, PaginationParams, PaginatedResponse } from '../types';

let fees: Fee[] = [
  { id: 1, unitId: 1, amount: 150000, status: 'paid', dueDate: '2026-05-01', createdAt: new Date().toISOString() },
  { id: 2, unitId: 2, amount: 200000, status: 'pending', dueDate: '2026-06-01', createdAt: new Date().toISOString() },
];
let nextId = 3;

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Fee>> {
  const { page, limit } = params;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  
  const data = fees.slice(startIndex, endIndex);
  
  return {
    data,
    total: fees.length,
    page,
    limit,
  };
}

export async function findById(id: number): Promise<Fee | undefined> {
  return fees.find(f => f.id === id);
}

export async function create(dto: CreateFeeDto): Promise<Fee> {
  const newFee: Fee = {
    id: nextId++,
    ...dto,
    createdAt: new Date().toISOString(),
  };
  fees.push(newFee);
  return newFee;
}

export async function update(id: number, dto: UpdateFeeDto): Promise<Fee | undefined> {
  const index = fees.findIndex(f => f.id === id);
  if (index === -1) return undefined;

  fees[index] = { ...fees[index], ...dto };
  return fees[index];
}

export async function remove(id: number): Promise<boolean> {
  const index = fees.findIndex(f => f.id === id);
  if (index === -1) return false;

  fees.splice(index, 1);
  return true;
}
