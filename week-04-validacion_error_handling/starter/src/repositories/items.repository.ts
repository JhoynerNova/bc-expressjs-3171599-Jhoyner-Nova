// ============================================
// REPOSITORY — capa de acceso a datos (en memoria)
// Dominio: Administración de Edificios — Unidades
// ============================================
import { Unit } from '../types';

export type CreateUnitRepoDto = Omit<Unit, 'id' | 'createdAt'>;
export type UpdateUnitRepoDto = Partial<CreateUnitRepoDto>;

// Datos seed: unidades de ejemplo del edificio
let units: Unit[] = [
  {
    id: 1, unitNumber: '101', floor: 1, area: 65, type: 'apartamento',
    ownerName: 'Carlos Pérez', monthlyFee: 350000, isOccupied: true, createdAt: new Date(),
  },
  {
    id: 2, unitNumber: '202', floor: 2, area: 80, type: 'apartamento',
    ownerName: 'María López', monthlyFee: 420000, isOccupied: true, createdAt: new Date(),
  },
  {
    id: 3, unitNumber: 'L-01', floor: 1, area: 45, type: 'local',
    ownerName: 'Pedro Gómez', monthlyFee: 550000, isOccupied: false, createdAt: new Date(),
  },
];

let nextId = 4;

export async function findAll(): Promise<Unit[]> {
  return [...units];
}

export async function findById(id: number): Promise<Unit | undefined> {
  return units.find((u) => u.id === id);
}

export async function create(dto: CreateUnitRepoDto): Promise<Unit> {
  const unit: Unit = { id: nextId++, ...dto, createdAt: new Date() };
  units.push(unit);
  return { ...unit };
}

export async function update(id: number, dto: UpdateUnitRepoDto): Promise<Unit | undefined> {
  const index = units.findIndex((u) => u.id === id);
  if (index === -1) return undefined;
  units[index] = { ...units[index]!, ...dto };
  return { ...units[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = units.findIndex((u) => u.id === id);
  if (index === -1) return false;
  units.splice(index, 1);
  return true;
}
