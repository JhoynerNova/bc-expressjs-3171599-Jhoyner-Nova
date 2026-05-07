# 🚀 API REST — Administración de Edificios (Week 03)

## 🎯 Objetivo
API REST para la gestión y administración de edificios. Construida usando una arquitectura en 4 capas (`routes → controllers → services → repositories`) y TypeScript.

## 📋 Dominio: Administración de Edificios

Esta API expone los siguientes recursos:
- `units` (Unidades/Apartamentos)
- `owners` (Propietarios)
- `fees` (Cuotas/Pagos)
- `maintenance` (Mantenimientos)

## 🏢 Campos y Modelos

### Unit (Unidades)
```ts
interface Unit {
  id: number;
  unitNumber: string; // Ej: '101A', '502B'
  type: 'apartment' | 'parking' | 'storage';
  ownerId: number | null;
  active: boolean;
  createdAt: string;
}
```

### Owner (Propietarios)
```ts
interface Owner {
  id: number;
  name: string;
  email: string;
  phone: string;
  active: boolean;
  createdAt: string;
}
```

### Fee (Cuotas)
```ts
interface Fee {
  id: number;
  unitId: number;
  amount: number;
  status: 'pending' | 'paid' | 'overdue';
  dueDate: string;
  createdAt: string;
}
```

### Maintenance (Mantenimiento)
```ts
interface Maintenance {
  id: number;
  description: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  cost: number;
  scheduledDate: string;
  createdAt: string;
}
```

## ✅ Endpoints Implementados

Cada recurso soporta los siguientes endpoints (ejemplo con `/api/v1/units`):

| Método | Ruta | Status exitoso | Descripción |
|--------|------|----------------|-------------|
| GET | `/api/v1/units` | 200 | Listar todas las unidades (con paginación) |
| GET | `/api/v1/units/:id` | 200 | Obtener unidad por ID |
| POST | `/api/v1/units` | 201 | Crear nueva unidad |
| PUT | `/api/v1/units/:id` | 200 | Actualizar unidad existente |
| DELETE | `/api/v1/units/:id` | 204 | Eliminar unidad |

*Los mismos endpoints aplican para `/api/v1/owners`, `/api/v1/fees`, y `/api/v1/maintenance`.*

## 💡 Ejemplos de uso con `curl`

**Crear un propietario:**
```bash
curl -X POST http://localhost:3000/api/v1/owners \
-H "Content-Type: application/json" \
-d '{"name": "Carlos Gomez", "email": "carlos@example.com", "phone": "555-1234", "active": true}'
```

**Listar cuotas paginadas:**
```bash
curl "http://localhost:3000/api/v1/fees?page=1&limit=5"
```

## 🛠️ Instrucciones de Ejecución Local

1. Navegar al directorio `starter`:
   ```bash
   cd starter
   ```
2. Instalar las dependencias:
   ```bash
   pnpm install
   ```
3. Ejecutar el modo desarrollo:
   ```bash
   pnpm run dev
   ```
4. Para realizar un build y verificar que no hay errores de TypeScript:
   ```bash
   pnpm build
   ```

---
Este proyecto cumple con los entregables de la semana 03.
