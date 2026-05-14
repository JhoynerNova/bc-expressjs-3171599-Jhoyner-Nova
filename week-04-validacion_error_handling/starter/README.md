# Proyecto Semana 04 — Validación, Errores y Logging

## 👤 Aprendiz

- **Nombre:** Jhoyner Arley Nova Oviedo
- **Código:** 3171599

## 🏢 Dominio: Administración de Edificios

API REST para gestionar **unidades** (apartamentos, locales, parqueaderos) de un edificio residencial/comercial.

## 📦 Recurso: Unit (Unidad)

| Campo | Tipo | Validación Zod | Descripción |
|-------|------|----------------|-------------|
| `id` | number | Auto-generado | ID autoincremental |
| `unitNumber` | string | `min(1).max(10).trim()` | Número del apartamento (ej: "101", "PH-01") |
| `floor` | number | `int().positive()` | Piso donde se ubica |
| `area` | number | `positive()` | Área en m² |
| `type` | string | `enum(['apartamento','local','parqueadero'])` | Tipo de unidad |
| `ownerName` | string | `min(1).max(100).trim()` | Nombre del propietario |
| `monthlyFee` | number | `positive()` | Cuota mensual de administración (COP) |
| `isOccupied` | boolean | `default(false)` | Si está ocupado |
| `createdAt` | Date | Auto-generado | Fecha de creación |

## 📊 Endpoints

| Método | Ruta | Descripción | Status |
|--------|------|-------------|--------|
| `GET` | `/api/v1/units?page=1&limit=10` | Listar con paginación | 200 |
| `GET` | `/api/v1/units/:id` | Obtener por ID | 200 / 400 / 404 |
| `POST` | `/api/v1/units` | Crear unidad (validación Zod) | 201 / 400 |
| `PUT` | `/api/v1/units/:id` | Actualizar (campos opcionales) | 200 / 400 / 404 |
| `DELETE` | `/api/v1/units/:id` | Eliminar unidad | 204 / 400 / 404 |

## 🚀 Cómo ejecutar

```bash
pnpm install
pnpm dev      # desarrollo con hot-reload
pnpm build    # compilar TypeScript
pnpm start    # producción
```

## 🧪 Ejemplos de curl

```bash
# Listar unidades con paginación
curl http://localhost:3000/api/v1/units?page=1&limit=10

# Crear unidad válida → 201
curl -X POST http://localhost:3000/api/v1/units \
  -H "Content-Type: application/json" \
  -d '{"unitNumber":"301","floor":3,"area":70,"type":"apartamento","ownerName":"Juan Nova","monthlyFee":400000}'

# POST con body inválido → 400 con issues
curl -X POST http://localhost:3000/api/v1/units \
  -H "Content-Type: application/json" \
  -d '{"floor":1}'

# GET con id no numérico → 400
curl http://localhost:3000/api/v1/units/abc

# GET con id inexistente → 404
curl http://localhost:3000/api/v1/units/9999

# Ruta inexistente → 404 JSON (no HTML)
curl http://localhost:3000/api/v1/ruta-falsa
```

## 🏗️ Arquitectura

```
src/
├── config/logger.ts         → Winston logger + Morgan middleware
├── errors/AppError.ts       → Clase de errores operacionales
├── middlewares/
│   ├── errorHandler.ts      → Handler global (4 params): ZodError→400, AppError→statusCode, genérico→500
│   └── notFound.ts          → 404 handler para rutas no encontradas
├── schemas/item.schema.ts   → Schemas Zod: createUnitSchema + updateUnitSchema + tipos inferidos
├── repositories/            → Capa de acceso a datos (en memoria)
├── services/                → Lógica de negocio + AppError(404) si no existe
├── controllers/             → Controller thin: safeParse + next(err)
├── routes/                  → 5 endpoints CRUD
├── types.ts                 → Interface Unit + tipos de respuesta
├── app.ts                   → Setup Express: json → morgan → rutas → notFound → errorHandler
└── server.ts                → Bootstrap con logger.info + graceful shutdown
```

## ✅ Checklist de la rúbrica

- [x] AppError extiende Error con statusCode e isOperational
- [x] Schemas Zod con createUnitSchema + updateUnitSchema (.partial())
- [x] Tipos inferidos con z.infer<typeof schema>
- [x] Validación con .safeParse() en POST y PUT (no .parse())
- [x] Validación de :id con z.coerce.number().int().positive()
- [x] Error handler global con 4 parámetros
- [x] Distingue ZodError (400), AppError (statusCode), genérico (500)
- [x] notFound antes del errorHandler
- [x] Winston logger: nivel http en dev, warn en prod
- [x] Morgan integrado con stream de Winston
- [x] logger.info en server.ts, logger.warn en errorHandler
- [x] Sin console.log — todo usa logger
- [x] pnpm build sin errores TypeScript
- [x] Dominio adaptado coherentemente
