# 🚀 Proyecto Semana 03 — API REST Administración de Edificios

Esta es la implementación del proyecto de la Semana 03 para el bootcamp de Express.js. La API fue construida utilizando una **arquitectura en 4 capas** (Routes → Controllers → Services → Repositories).

## 📋 Dominio: Administración de Edificios

El dominio asignado para este proyecto fue **Administración de Edificios**.
Para cumplir con los requerimientos, hemos adaptado el recurso genérico (`items`) para manejar **Unidades (Units)**. Estas unidades representan los apartamentos, parqueaderos y depósitos del edificio.

### 🏢 Modelo `Unit`
El recurso cuenta con la siguiente estructura de datos tipada en TypeScript:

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

---

## ✅ Endpoints Implementados

La API expone 5 endpoints para realizar operaciones CRUD completas. Las respuestas devuelven los contratos especificados para un consumo paginado y unitario.

| Método | Ruta | Status | Descripción |
| :--- | :--- | :---: | :--- |
| **GET** | `/api/v1/units` | `200` | Listar todas las unidades (con paginación `?page&limit`) |
| **GET** | `/api/v1/units/:id` | `200` | Obtener una unidad por su ID único |
| **POST** | `/api/v1/units` | `201` | Registrar una nueva unidad en el sistema |
| **PUT** | `/api/v1/units/:id` | `200` | Actualizar la información de una unidad existente |
| **DELETE** | `/api/v1/units/:id` | `204` | Eliminar una unidad del registro |

### Ejemplos de Respuesta

**Listar paginado (GET `/api/v1/units?page=1&limit=2`)**
```json
{
  "data": [
    {
      "id": 1,
      "unitNumber": "101A",
      "type": "apartment",
      "ownerId": 10,
      "active": true,
      "createdAt": "2026-05-07T02:07:39.000Z"
    },
    {
      "id": 2,
      "unitNumber": "102A",
      "type": "apartment",
      "ownerId": null,
      "active": false,
      "createdAt": "2026-05-07T02:07:39.000Z"
    }
  ],
  "total": 3,
  "page": 1,
  "limit": 2
}
```

**Crear Recurso (POST `/api/v1/units`)**
```json
// Request Body
{
  "unitNumber": "901",
  "type": "apartment",
  "ownerId": 45,
  "active": true
}

// Response (201 Created)
{
  "data": {
    "id": 4,
    "unitNumber": "901",
    "type": "apartment",
    "ownerId": 45,
    "active": true,
    "createdAt": "2026-05-07T02:07:39.000Z"
  }
}
```

---

## 🏗️ Reglas de Arquitectura Respetadas
1. **Repository**: Única capa con acceso a los datos. Todas sus promesas devuelven copias defensivas.
2. **Service**: Sin rastro de imports de Express (`req`, `res`). Aquí sucede la lógica de negocio y cálculo de paginación real.
3. **Controller**: Se encargan de extraer datos (`params`, `query`), delegar la tarea al _service_ y retornar las respuestas tipadas o errores `404`/`400`.
4. **Routes**: Únicamente configuran el mapeo del verbo HTTP hacia las funciones del controlador.

## 🚀 Cómo Ejecutar

1. Asegúrate de tener dependencias instaladas: `pnpm install`
2. Ejecuta el servidor en modo desarrollo: `pnpm run dev`
3. Entra a `http://localhost:3000` para ver el mensaje de bienvenida y prueba los endpoints en `/api/v1/units`.
