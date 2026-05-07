// ============================================
// REPOSITORY — Capa de acceso a datos
// ============================================

import { Unit, CreateUnitDto, UpdateUnitDto } from '../types';

// Inicializamos el store con 3 elementos de Administración de edificios
const store: Unit[] = [
  { id: 1, unitNumber: '101A', type: 'apartment', ownerId: 10, active: true, createdAt: new Date().toISOString() },
  { id: 2, unitNumber: '102A', type: 'apartment', ownerId: null, active: false, createdAt: new Date().toISOString() },
  { id: 3, unitNumber: 'P-01', type: 'parking', ownerId: 10, active: true, createdAt: new Date().toISOString() },
];

let nextId = 4;

export async function findAll(): Promise<Unit[]> {
  // Retornar copia defensiva del array completo
  return [...store];
}

export async function findById(id: number): Promise<Unit | undefined> {
  // Buscar por id y retornar el elemento (o undefined si no existe)
  const unit = store.find((u) => u.id === id);
  return unit ? { ...unit } : undefined;
}

export async function create(dto: CreateUnitDto): Promise<Unit> {
  // Crear el unit con id auto-incremental y createdAt
  const unit: Unit = { 
    id: nextId++, 
    ...dto, 
    createdAt: new Date().toISOString() 
  };
  store.push(unit);
  return { ...unit }; // copia defensiva
}

export async function update(id: number, dto: UpdateUnitDto): Promise<Unit | undefined> {
  // Encontrar el index, fusionar cambios, retornar copia
  const index = store.findIndex((u) => u.id === id);
  if (index === -1) return undefined;
  
  store[index] = { ...store[index]!, ...dto };
  return { ...store[index]! };
}

export async function remove(id: number): Promise<boolean> {
  // Eliminar y retornar true; si no existe, retornar false
  const index = store.findIndex((u) => u.id === id);
  if (index === -1) return false;
  
  store.splice(index, 1);
  return true;
}
