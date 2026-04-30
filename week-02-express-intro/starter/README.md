# Proyecto Semana 02 — API Administración de Edificios

## 👤 Aprendiz

- **Nombre:** Jhoyner Arley Nova Oviedo
- **Código:** 3171599

## 🏢 Dominio

**Administración de Edificios** — Sistema para gestionar unidades (apartamentos/locales), propietarios, cuotas de administración y solicitudes de mantenimiento.

## 📦 Recursos implementados

| Recurso | Ruta base | Descripción |
|---------|-----------|-------------|
| **Units** | `/api/v1/units` | Unidades del edificio (apartamentos, locales, parqueaderos) |
| **Owners** | `/api/v1/owners` | Propietarios de las unidades |
| **Fees** | `/api/v1/fees` | Cuotas de administración mensuales |
| **Maintenance** | `/api/v1/maintenance` | Solicitudes de mantenimiento |

## 🗂️ Estructura del proyecto

```
starter/
├── package.json
├── tsconfig.json
├── .env
└── src/
    ├── app.ts                          # Configuración de Express + middlewares
    ├── server.ts                       # Entry point + graceful shutdown
    ├── types.ts                        # Interfaces de los 4 recursos + DTOs
    ├── store.ts                        # Stores en memoria (CRUD para cada recurso)
    └── routes/
        ├── units.routes.ts             # CRUD unidades
        ├── owners.routes.ts            # CRUD propietarios
        ├── fees.routes.ts              # CRUD cuotas
        └── maintenance.routes.ts       # CRUD mantenimiento
```

## 🚀 Cómo ejecutar

```bash
# Instalar dependencias
pnpm install

# Modo desarrollo (con hot-reload)
pnpm dev

# Compilar TypeScript
pnpm build

# Ejecutar producción
pnpm start
```

## 🔧 Campos por recurso

### Unit (Unidad)
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | number | ID autoincremental |
| `unitNumber` | string | Número del apartamento (ej: "101", "PH-01") |
| `floor` | number | Piso donde se ubica |
| `area` | number | Área en m² |
| `ownerId` | number \| null | ID del propietario |
| `type` | string | "apartamento", "local" o "parqueadero" |
| `isOccupied` | boolean | Si está ocupado |

### Owner (Propietario)
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | number | ID autoincremental |
| `firstName` | string | Nombre |
| `lastName` | string | Apellido |
| `document` | string | Cédula de ciudadanía |
| `email` | string | Correo electrónico |
| `phone` | string | Teléfono |

### Fee (Cuota de Administración)
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | number | ID autoincremental |
| `unitId` | number | ID de la unidad |
| `month` | string | Mes (ej: "2026-04") |
| `amount` | number | Monto en COP |
| `isPaid` | boolean | Si fue pagada |
| `paidAt` | string \| null | Fecha de pago |

### Maintenance (Mantenimiento)
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | number | ID autoincremental |
| `unitId` | number | ID de la unidad |
| `description` | string | Descripción del problema |
| `priority` | string | "baja", "media", "alta", "urgente" |
| `status` | string | "pendiente", "en_progreso", "completado", "cancelado" |
| `createdAt` | string | Fecha de creación |
| `completedAt` | string \| null | Fecha de cierre |

## 🧪 Pruebas con curl

```bash
# === UNITS ===
# Listar todas las unidades
curl http://localhost:3000/api/v1/units

# Crear unidad
curl -X POST http://localhost:3000/api/v1/units \
  -H "Content-Type: application/json" \
  -d '{"unitNumber":"101","floor":1,"area":65,"ownerId":null,"type":"apartamento","isOccupied":false}'

# Obtener unidad por ID
curl http://localhost:3000/api/v1/units/1

# Actualizar unidad
curl -X PUT http://localhost:3000/api/v1/units/1 \
  -H "Content-Type: application/json" \
  -d '{"isOccupied":true}'

# Eliminar unidad
curl -X DELETE http://localhost:3000/api/v1/units/1

# === OWNERS ===
# Crear propietario
curl -X POST http://localhost:3000/api/v1/owners \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Carlos","lastName":"Pérez","document":"1234567890","email":"carlos@email.com","phone":"3001234567"}'

# === FEES ===
# Crear cuota
curl -X POST http://localhost:3000/api/v1/fees \
  -H "Content-Type: application/json" \
  -d '{"unitId":1,"month":"2026-04","amount":350000,"isPaid":false,"paidAt":null}'

# === MAINTENANCE ===
# Crear solicitud de mantenimiento
curl -X POST http://localhost:3000/api/v1/maintenance \
  -H "Content-Type: application/json" \
  -d '{"unitId":1,"description":"Fuga de agua en baño principal","priority":"alta"}'
```

## 🏗️ Decisiones de diseño

1. **4 recursos en vez de 1**: Se implementaron los 4 recursos principales del dominio (units, owners, fees, maintenance) para reflejar mejor un sistema real de administración de edificios.

2. **Validación básica en POST**: Cada endpoint POST valida que los campos requeridos estén presentes y retorna 400 si faltan.

3. **Valores por defecto**: Campos como `isOccupied`, `isPaid`, `status` y `createdAt` tienen valores por defecto sensatos si no se envían.

4. **Graceful shutdown**: El servidor se cierra limpiamente ante señales SIGTERM y SIGINT.

5. **Logger personalizado**: Registra cada petición con formato `[METHOD] /ruta → statusCode (Xms)`.

## ✅ Middlewares implementados

1. `express.json()` — Parseo del body JSON
2. Logger personalizado — Registra método, URL, status y tiempo
3. Handler 404 — Para rutas no encontradas
4. Error handler global — 4 parámetros, siempre último
