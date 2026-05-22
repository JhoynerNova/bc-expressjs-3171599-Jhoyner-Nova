# 🚀 Proyecto Semana 05 — API con PostgreSQL y Prisma ORM

## 🎯 Objetivo

Migrar la API de tu dominio asignado del almacenamiento en memoria a **PostgreSQL** usando **Prisma ORM**. La API debe tener migraciones versionadas, seed de datos iniciales y manejo correcto de errores de base de datos.

## 📋 Tu Dominio Asignado

> **Administración de Edificios**
>
> Aprendiz: Jhoyner Arley Nova Oviedo — Código: 3171599
>
> Recurso principal: `Unit` (unidades del edificio)
> Recurso secundario: `UnitType` (tipo de unidad: apartamento, local comercial, parqueadero)

### Modelo del dominio

- `UnitType`: define tipos de unidad con `name` único y `description`.
- `Unit`: representa una unidad del edificio con `code` único, `floor`, `area`, `ownerName`, `isOccupied`, `monthlyFee`, `notes` y relación 1:N con `UnitType`.

### Diagrama de Entidades

```
UnitType
  ├─ id: Int @id @default(autoincrement())
  ├─ name: String @unique
  ├─ description: String?
  ├─ createdAt: DateTime
  ├─ updatedAt: DateTime
  └─ units: Unit[]

Unit
  ├─ id: Int @id @default(autoincrement())
  ├─ code: String @unique
  ├─ floor: Int
  ├─ area: Float
  ├─ ownerName: String
  ├─ isOccupied: Boolean
  ├─ monthlyFee: Float
  ├─ notes: String?
  ├─ typeId: Int
  ├─ type: UnitType
  ├─ createdAt: DateTime
  └─ updatedAt: DateTime
```

---

## ✅ Requisitos Funcionales

### 1. Schema y Migraciones

- Definir al menos **2 modelos** en `prisma/schema.prisma`:
  - Recurso principal (items de tu dominio) con mínimo 6 campos tipados
  - Recurso secundario con relación 1:N al principal
- Ejecutar migraciones con `prisma migrate dev`
- Carpeta `prisma/migrations/` versionada (no ignorada por `.gitignore`)

### 2. Seed

- `prisma/seed.ts` que carga datos demo en ambas entidades
- Debe ser idempotente (ejecutable múltiples veces sin duplicar datos)
- Mínimo 5 registros en el recurso principal

### 3. API CRUD con Prisma

Implementar los siguientes endpoints para el recurso principal:

| Método | Ruta | Descripción | Status |
|--------|------|-------------|--------|
| GET | `/api/v1/units` | Listado paginado de unidades | 200 |
| GET | `/api/v1/units/:id` | Detalle de unidad con su tipo | 200 / 404 |
| POST | `/api/v1/units` | Crear unidad (validar con Zod) | 201 / 400 / 409 |
| PUT | `/api/v1/units/:id` | Actualizar unidad | 200 / 400 / 404 |
| DELETE | `/api/v1/units/:id` | Eliminar unidad | 204 / 404 |

### Ejemplos de request/response

**POST /api/v1/units**
```json
{
  "code": "A-303",
  "typeId": 1,
  "floor": 3,
  "area": 78.5,
  "ownerName": "Paola Suárez",
  "isOccupied": true,
  "monthlyFee": 920.0,
  "notes": "Unidad con vista al norte"
}
```

**Response 201**
```json
{
  "status": "success",
  "data": {
    "id": 6,
    "code": "A-303",
    "floor": 3,
    "area": 78.5,
    "ownerName": "Paola Suárez",
    "isOccupied": true,
    "monthlyFee": 920.0,
    "notes": "Unidad con vista al norte",
    "typeId": 1,
    "type": {
      "id": 1,
      "name": "Apartamento",
      "description": "Unidad residencial en el edificio",
      "createdAt": "2026-05-21T00:00:00.000Z",
      "updatedAt": "2026-05-21T00:00:00.000Z"
    },
    "createdAt": "2026-05-21T00:00:00.000Z",
    "updatedAt": "2026-05-21T00:00:00.000Z"
  }
}
```

**GET /api/v1/units?page=1&limit=10**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "code": "A-101",
      "floor": 1,
      "area": 72.5,
      "ownerName": "Carlos González",
      "isOccupied": true,
      "monthlyFee": 850.0,
      "notes": "Familiar con mascotas pequeñas",
      "typeId": 1,
      "type": {
        "id": 1,
        "name": "Apartamento",
        "description": "Unidad residencial en el edificio",
        "createdAt": "2026-05-21T00:00:00.000Z",
        "updatedAt": "2026-05-21T00:00:00.000Z"
      },
      "createdAt": "2026-05-21T00:00:00.000Z",
      "updatedAt": "2026-05-21T00:00:00.000Z"
    }
  ],
  "total": 5,
  "page": 1,
  "limit": 10
}
```

**GET /api/v1/units/1**
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "code": "A-101",
    "floor": 1,
    "area": 72.5,
    "ownerName": "Carlos González",
    "isOccupied": true,
    "monthlyFee": 850.0,
    "notes": "Familiar con mascotas pequeñas",
    "typeId": 1,
    "type": {
      "id": 1,
      "name": "Apartamento",
      "description": "Unidad residencial en el edificio"
    },
    "createdAt": "2026-05-21T00:00:00.000Z",
    "updatedAt": "2026-05-21T00:00:00.000Z"
  }
}
```

**PUT /api/v1/units/1**
```json
{
  "code": "A-101",
  "typeId": 1,
  "floor": 1,
  "area": 75.0,
  "ownerName": "Carlos González",
  "isOccupied": true,
  "monthlyFee": 860.0,
  "notes": "Unidad actualizada con nueva área"
}
```

**Response 200**
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "code": "A-101",
    "floor": 1,
    "area": 75.0,
    "ownerName": "Carlos González",
    "isOccupied": true,
    "monthlyFee": 860.0,
    "notes": "Unidad actualizada con nueva área",
    "typeId": 1,
    "type": {
      "id": 1,
      "name": "Apartamento",
      "description": "Unidad residencial en el edificio"
    },
    "createdAt": "2026-05-21T00:00:00.000Z",
    "updatedAt": "2026-05-21T00:00:00.000Z"
  }
}
```

**DELETE /api/v1/units/1**
- Response: 204 No Content

### 4. Manejo de Errores Prisma

- `P2025` (record not found) → `AppError(404, 'Recurso no encontrado')`
- `P2002` (unique constraint) → `AppError(409, 'Ya existe un registro con ese valor')`
- Todos los errores deben pasar por el middleware `errorHandler`

### 5. Paginación

- `GET /api/v1/items?page=1&limit=10` debe retornar:
  ```json
  {
    "data": [...],
    "total": 25,
    "page": 1,
    "limit": 10
  }
  ```

---

## 🗂️ Estructura del Starter

```
starter/
├── package.json
├── tsconfig.json
├── .env.example
├── docker-compose.yml
├── prisma/
│   ├── schema.prisma      ← TODO: define tus modelos
│   └── seed.ts            ← TODO: inserta datos demo
└── src/
    ├── lib/prisma.ts       ← TODO: implementar singleton
    ├── config/logger.ts    ← dado (Winston)
    ├── errors/AppError.ts  ← dado
    ├── middlewares/
    │   ├── errorHandler.ts ← dado
    │   └── notFound.ts     ← dado
    ├── schemas/items.schema.ts  ← TODO: Zod schema tu dominio
    ├── repositories/items.repository.ts  ← TODO: Prisma CRUD + errores
    ├── services/items.service.ts         ← TODO: lógica de negocio
    ├── controllers/items.controller.ts   ← TODO: capa HTTP
    ├── routes/items.routes.ts            ← TODO: definición de rutas
    ├── app.ts             ← TODO: registrar router
    └── server.ts          ← TODO: logger.info al iniciar
```

---

## 💡 Ejemplos de Adaptación por Dominio

**Biblioteca:**
```prisma
model Author { id Int @id ...; books Book[] }
model Book { id Int @id; title String; isbn String @unique; author Author; authorId Int }
```

**Farmacia:**
```prisma
model Category { id Int @id ...; medications Medication[] }
model Medication { id Int @id; name String; sku String @unique; category Category?; categoryId Int? }
```

**Gimnasio:**
```prisma
model Plan { id Int @id ...; members Member[] }
model Member { id Int @id; email String @unique; plan Plan?; planId Int? }
```

---

## 🛠️ Iniciar el Proyecto

```bash
# 1. Levantar PostgreSQL
docker compose up -d

# 2. Instalar dependencias
pnpm install

# 3. Copiar variables de entorno y ajustar
cp .env.example .env

# 4. Definir tus modelos en prisma/schema.prisma

# 5. Ejecutar primera migración
pnpm dlx prisma migrate dev --name init

# 6. Ejecutar seed
pnpm exec tsx prisma/seed.ts

# 7. Iniciar servidor en modo desarrollo
pnpm dev
```

## � Capturas de Pantalla

Se incluyen capturas de Postman/Thunder Client para los 5 endpoints:

- `GET /api/v1/units` — listado paginado
- `GET /api/v1/units/1` — detalle de unidad con tipo
- `POST /api/v1/units` — creación de unidad
- `PUT /api/v1/units/1` — actualización de unidad
- `DELETE /api/v1/units/1` — eliminación de unidad

![alt text](image-1.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)
![alt text](image-4.png)
## 🧪 Logs del seed

Comando ejecutado:
```bash
pnpm exec tsx prisma/seed.ts
```

Salida del seed:
```text
🌱 Iniciando seed...
✅ 5 unidades creadas
```
![alt text](image-5.png)

## �📌 Entregables

1. **Repositorio** con `prisma/migrations/` incluida
2. **README.md** del proyecto con:
   - Descripción del dominio
   - Diagrama de entidades (texto o imagen)
   - Endpoints documentados con ejemplos de request/response
3. **Screenshots** de Postman/Thunder Client mostrando los 5 endpoints
4. **Logs del seed** (`pnpm dlx prisma db seed`) adjuntos en README
