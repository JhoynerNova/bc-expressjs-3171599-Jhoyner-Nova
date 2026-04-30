import type {
  Unit, CreateUnitDto, UpdateUnitDto,
  Owner, CreateOwnerDto, UpdateOwnerDto,
  Fee, CreateFeeDto, UpdateFeeDto,
  Maintenance, CreateMaintenanceDto, UpdateMaintenanceDto,
} from './types.js';

// ============================================
// STORE EN MEMORIA — Administración de Edificios
// ============================================
// Simula una base de datos sin persistencia.
// Los datos se pierden al reiniciar el servidor.

// ---- UNITS ----
const units: Unit[] = [];
let nextUnitId = 1;

export const unitStore = {
  getAll(): Unit[] {
    return units;
  },
  getById(id: number): Unit | undefined {
    return units.find((u) => u.id === id);
  },
  create(data: CreateUnitDto): Unit {
    const newUnit: Unit = { id: nextUnitId++, ...data };
    units.push(newUnit);
    return newUnit;
  },
  update(id: number, data: UpdateUnitDto): Unit | undefined {
    const index = units.findIndex((u) => u.id === id);
    if (index === -1) return undefined;
    units[index] = { ...units[index], ...data };
    return units[index];
  },
  remove(id: number): boolean {
    const index = units.findIndex((u) => u.id === id);
    if (index === -1) return false;
    units.splice(index, 1);
    return true;
  },
};

// ---- OWNERS ----
const owners: Owner[] = [];
let nextOwnerId = 1;

export const ownerStore = {
  getAll(): Owner[] {
    return owners;
  },
  getById(id: number): Owner | undefined {
    return owners.find((o) => o.id === id);
  },
  create(data: CreateOwnerDto): Owner {
    const newOwner: Owner = { id: nextOwnerId++, ...data };
    owners.push(newOwner);
    return newOwner;
  },
  update(id: number, data: UpdateOwnerDto): Owner | undefined {
    const index = owners.findIndex((o) => o.id === id);
    if (index === -1) return undefined;
    owners[index] = { ...owners[index], ...data };
    return owners[index];
  },
  remove(id: number): boolean {
    const index = owners.findIndex((o) => o.id === id);
    if (index === -1) return false;
    owners.splice(index, 1);
    return true;
  },
};

// ---- FEES ----
const fees: Fee[] = [];
let nextFeeId = 1;

export const feeStore = {
  getAll(): Fee[] {
    return fees;
  },
  getById(id: number): Fee | undefined {
    return fees.find((f) => f.id === id);
  },
  create(data: CreateFeeDto): Fee {
    const newFee: Fee = { id: nextFeeId++, ...data };
    fees.push(newFee);
    return newFee;
  },
  update(id: number, data: UpdateFeeDto): Fee | undefined {
    const index = fees.findIndex((f) => f.id === id);
    if (index === -1) return undefined;
    fees[index] = { ...fees[index], ...data };
    return fees[index];
  },
  remove(id: number): boolean {
    const index = fees.findIndex((f) => f.id === id);
    if (index === -1) return false;
    fees.splice(index, 1);
    return true;
  },
};

// ---- MAINTENANCE ----
const maintenances: Maintenance[] = [];
let nextMaintenanceId = 1;

export const maintenanceStore = {
  getAll(): Maintenance[] {
    return maintenances;
  },
  getById(id: number): Maintenance | undefined {
    return maintenances.find((m) => m.id === id);
  },
  create(data: CreateMaintenanceDto): Maintenance {
    const newMaintenance: Maintenance = { id: nextMaintenanceId++, ...data };
    maintenances.push(newMaintenance);
    return newMaintenance;
  },
  update(id: number, data: UpdateMaintenanceDto): Maintenance | undefined {
    const index = maintenances.findIndex((m) => m.id === id);
    if (index === -1) return undefined;
    maintenances[index] = { ...maintenances[index], ...data };
    return maintenances[index];
  },
  remove(id: number): boolean {
    const index = maintenances.findIndex((m) => m.id === id);
    if (index === -1) return false;
    maintenances.splice(index, 1);
    return true;
  },
};
