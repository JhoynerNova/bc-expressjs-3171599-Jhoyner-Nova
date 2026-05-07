import { Maintenance, CreateMaintenanceDto, UpdateMaintenanceDto, PaginationParams, PaginatedResponse } from '../types';

let maintenances: Maintenance[] = [
  { id: 1, description: 'Elevator repair', status: 'completed', cost: 500000, scheduledDate: '2026-04-15', createdAt: new Date().toISOString() },
  { id: 2, description: 'Pool cleaning', status: 'scheduled', cost: 100000, scheduledDate: '2026-05-10', createdAt: new Date().toISOString() },
];
let nextId = 3;

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Maintenance>> {
  const { page, limit } = params;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  
  const data = maintenances.slice(startIndex, endIndex);
  
  return {
    data,
    total: maintenances.length,
    page,
    limit,
  };
}

export async function findById(id: number): Promise<Maintenance | undefined> {
  return maintenances.find(m => m.id === id);
}

export async function create(dto: CreateMaintenanceDto): Promise<Maintenance> {
  const newMaintenance: Maintenance = {
    id: nextId++,
    ...dto,
    createdAt: new Date().toISOString(),
  };
  maintenances.push(newMaintenance);
  return newMaintenance;
}

export async function update(id: number, dto: UpdateMaintenanceDto): Promise<Maintenance | undefined> {
  const index = maintenances.findIndex(m => m.id === id);
  if (index === -1) return undefined;

  maintenances[index] = { ...maintenances[index], ...dto };
  return maintenances[index];
}

export async function remove(id: number): Promise<boolean> {
  const index = maintenances.findIndex(m => m.id === id);
  if (index === -1) return false;

  maintenances.splice(index, 1);
  return true;
}
