# Planetary Exploration API

API para catalogar muestras geológicas y anomalías biológicas encontradas en distintos sectores de un planeta. El servidor está hecho con **NestJS** y expone una **API REST**, una **API GraphQL** y una **interfaz web** para usar ambas.

## Integrantes

- Cesar Aguana
- Francesco Merola 
- Roger Aparicio 

## Requisitos

- [Node.js](https://nodejs.org) (versión LTS)

## Cómo ejecutarlo

```bash
npm install
npm run start:dev
```

Cuando aparezca `Nest application successfully started`, el servidor está listo en el puerto 3000. Para usar otro puerto se puede definir la variable de entorno `PORT`.

Direcciones: 
| Interfaz web | http://localhost:3000/ |
| API REST | http://localhost:3000/api/samples |
| API GraphQL | http://localhost:3000/graphql |

> Los datos se guardan en memoria, por lo que se pierden cada vez que se reinicia el servidor.

## Modelo de datos

Cada muestra tiene los siguientes campos:

| Campo | Tipo | Descripción |
| `id` | string | Identificador único, lo genera el servidor |
| `title` | string | Título (120 caracteres max) |
| `description` | string | Descripción (2000 caracteres max) |
| `status` | enum | Estado actual de la muestra |
| `properties` | enum[] | Propiedades detectadas (sin repetir) |
| `collectedAt` | string | Fecha de recolección en formato ISO 8601 |
| `sector` | enum | Sector de exploración |

Valores permitidos:

| Campo | REST | GraphQL |
| `status` | `Quarantined`, `Scanning`, `Cataloged`, `Decommissioned` | `QUARANTINED`, `SCANNING`, `CATALOGED`, `DECOMMISSIONED` |
| `properties` | `Radioactive`, `Organic`, `Crystalline`, `Volatile` | `RADIOACTIVE`, `ORGANIC`, `CRYSTALLINE`, `VOLATILE` |
| `sector` | `Cráter Norte`, `Subsuelo Alpha`, `Zona Abisal` | `NORTH_CRATER`, `ALPHA_SUBSURFACE`, `ABYSSAL_ZONE` |

REST usa el valor completo y GraphQL usa la clave del enum.

## API REST

Todas las rutas empiezan con `/api`.

| Método | Ruta | Descripción | Respuesta |
| GET | `/api/samples` | Lista todas las muestras | 200 |
| GET | `/api/samples/:id` | Obtiene una muestra | 200 / 404 |
| POST | `/api/samples` | Crea una muestra | 201 / 400 |
| PATCH | `/api/samples/:id` | Actualiza solo los campos enviados | 200 / 400 / 404 |
| DELETE | `/api/samples/:id` | Elimina una muestra | 204 / 404 |

### Ejemplo: crear una muestra

PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/samples" -ContentType "application/json" -Body '{"title":"Martian Rock","description":"A rock sample collected on Mars.","status":"Cataloged","properties":["Crystalline"],"collectedAt":"2026-12-15T12:00:00Z","sector":"Subsuelo Alpha"}'
```

curl:

```bash
curl -X POST http://localhost:3000/api/samples \
  -H "Content-Type: application/json" \
  -d '{"title":"Martian Rock","description":"A rock sample collected on Mars.","status":"Cataloged","properties":["Crystalline"],"collectedAt":"2026-12-15T12:00:00Z","sector":"Subsuelo Alpha"}'
```

Respuesta:

```json
{
  "id": "60e0b9e8-1a26-4085-96c2-42310e8bdb03",
  "title": "Martian Rock",
  "description": "A rock sample collected on Mars.",
  "status": "Cataloged",
  "properties": ["Crystalline"],
  "collectedAt": "2026-12-15T12:00:00Z",
  "sector": "Subsuelo Alpha"
}
```

### Ejemplo: actualizar solo el estado

```bash
curl -X PATCH http://localhost:3000/api/samples/<id> \
  -H "Content-Type: application/json" \
  -d '{"status":"Quarantined"}'
```

## API GraphQL

El endpoint es `http://localhost:3000/graphql`. Al abrirlo en el navegador se muestra una consola de Apollo para probar las consultas.

### Consultas

```graphql
# Listar todas las muestras
query {
  samples { id title description status properties collectedAt sector }
}

# Obtener una muestra por id
query {
  sample(id: "ID_DE_LA_MUESTRA") { id title status }
}
```

### Mutaciones

```graphql
# Crear
mutation {
  createSample(input: {
    title: "Abyssal Mold"
    description: "Bioluminescent colony."
    status: SCANNING
    properties: [ORGANIC, VOLATILE]
    collectedAt: "2026-12-10T08:30:00Z"
    sector: ABYSSAL_ZONE
  }) { id title }
}

# Actualizar (solo los campos enviados)
mutation {
  updateSample(id: "ID_DE_LA_MUESTRA", input: { status: CATALOGED }) {
    id status
  }
}

# Eliminar (devuelve la muestra eliminada)
mutation {
  removeSample(id: "ID_DE_LA_MUESTRA") { id title }
}
```

## Interfaz web

Al entrar a http://localhost:3000/ se puede:

- Elegir con el selector de arriba a la derecha si se quiere usar REST o GraphQL.
- Registrar, editar y eliminar muestras desde el formulario y la tabla.
- Ver en el panel inferior la petición real que se envió y la respuesta del servidor.

Las dos APIs trabajan sobre los mismos datos: una muestra creada por REST también aparece al consultar por GraphQL, y al revés.

## Estructura del proyecto

```
src/
├── common/
│   └── request-logging.interceptor.ts   # Logs de todas las peticiones (AOP)
├── samples/
│   ├── dto/                             # Datos y validaciones de entrada
│   ├── graphql/                         # Resolver, modelo y inputs de GraphQL
│   ├── sample.enums.ts                  # Estados, propiedades y sectores
│   ├── sample.interface.ts              # Interfaz de la muestra
│   ├── samples.controller.ts            # Endpoints REST
│   ├── samples.service.ts               # Lógica del catálogo (compartida)
│   └── samples.module.ts
├── app.module.ts
└── main.ts
public/
└── index.html                           # Interfaz web
test/
└── app.e2e-spec.ts                      # Pruebas e2e de REST y GraphQL
```

## Programación Orientada a Aspectos (AOP)

Se usan dos piezas de Nest que se aplican de forma global en `main.ts`, para no repetir código en cada controlador:

- **Interceptor de logs** (`RequestLoggingInterceptor`): registra cada petición REST y GraphQL con la operación, el resultado y el tiempo que tardó. No registra el contenido de las peticiones.
- **ValidationPipe**: valida los datos de entrada con los decoradores de `class-validator`. Rechaza campos desconocidos y devuelve error 400 si los datos no son válidos. Funciona igual en REST y en GraphQL.

Ejemplo de logs:

```
LOG [RequestLoggingInterceptor] POST /api/samples 201 5ms
LOG [RequestLoggingInterceptor] GraphQL Query.samples OK 0ms
ERROR [RequestLoggingInterceptor] PATCH /api/samples/x falló 404 1ms
```

## Pruebas

```bash
npm test          # pruebas unitarias (servicio y resolver)
npm run test:e2e  # pruebas de extremo a extremo (REST y GraphQL)
```

## Flujo de trabajo con GitFlow

- `main`: versión final y estable. Es la rama que se entrega.
- `develop`: rama de integración donde se unen las funcionalidades.
- `feature/*`: una rama por cada funcionalidad (por ejemplo, la API REST, GraphQL o la interfaz web). Se crean desde `develop` y se unen a `develop` al terminar.

Cuando `develop` está estable, se une a `main`.