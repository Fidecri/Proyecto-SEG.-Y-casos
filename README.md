# 📦 RUTAFLEX - Backend API Documentation

Sistema de gestión de transporte y logística desarrollado con Spring Boot 3.2.0 y MySQL.

---

## 📋 Tabla de Contenidos

1. [Configuración Inicial](#-configuración-inicial)
2. [Endpoints de Autenticación](#-autenticación)
3. [Endpoints de Hojas de Viaje](#-hojas-de-viaje)
4. [Endpoints de Preliquidaciones](#-hojas-de-preliquidación)
5. [Endpoints de Datos Maestros](#-datos-maestros)
6. [Estructura de la Base de Datos](#-estructura-de-la-base-de-datos)
7. [Ejecución del Proyecto](#-ejecución-del-proyecto)

---

## 🚀 Configuración Inicial

### Requisitos Previos
- **Java 17** o superior
- **Maven 3.8+**
- **MySQL 8.x**
- Puerto **8080** disponible

### Credenciales de Base de Datos

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/library_db
spring.datasource.username=root
spring.datasource.password=root
```

### Usuarios de Prueba

| Username | Password | Rol |
|----------|----------|-----|
| dreyna   | admin123 | ADMIN |
| jonas    | user123  | USER |

---

## 🔐 Autenticación

### POST `/api/v1/auth/register`
Registra un nuevo usuario en el sistema.

**Request Body:**
```json
{
  "username": "newuser",
  "password": "password123",
  "rol": "USER"
}
```

**Response (201 Created):**
```json
{
  "id": 3,
  "username": "newuser",
  "rol": "USER"
}
```

**Errores:**
- `400 Bad Request`: El nombre de usuario ya existe
- `400 Bad Request`: Datos de validación incorrectos

---

### POST `/api/v1/auth/login`
Inicia sesión y obtiene un token JWT.

**Request Body:**
```json
{
  "username": "dreyna",
  "password": "admin123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkcmV5bmEiLCJyb2wiOiJBRE1JTiIsImlhdCI6MTYzMjg0NTYwMCwiZXhwIjoxNjMyOTMyMDAwfQ.abc123...",
  "usuario": {
    "id": 1,
    "username": "dreyna",
    "rol": "ADMIN"
  }
}
```

**Errores:**
- `401 Unauthorized`: Credenciales incorrectas

**Nota:** El token tiene una duración de **24 horas** y debe incluirse en todas las peticiones protegidas.

---

### POST `/api/v1/auth/logout`
Cierra la sesión actual (invalida el token).

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "message": "Logout exitoso"
}
```

---

## 📄 Hojas de Viaje

### GET `/api/v1/hojas-viaje`
Lista y filtra hojas de viaje con paginación.

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**

| Parámetro | Tipo | Requerido | Descripción | Ejemplo |
|-----------|------|-----------|-------------|---------|
| codigoViaje | String | No | Filtrar por código | HV-2024-001 |
| chofer | String | No | Filtrar por nombre de chofer | Juan Pérez |
| estado | String | No | PENDIENTE, EN_RUTA, COMPLETADO, CANCELADO | EN_RUTA |
| fechaInicio | Date | No | Fecha mínima (YYYY-MM-DD) | 2024-12-01 |
| fechaFin | Date | No | Fecha máxima (YYYY-MM-DD) | 2024-12-31 |
| page | Integer | No | Número de página (default: 0) | 0 |
| size | Integer | No | Tamaño de página (default: 10) | 10 |

**Ejemplo de URL:**
```
GET /api/v1/hojas-viaje?estado=EN_RUTA&page=0&size=5
```

**Response (200 OK):**
```json
{
  "content": [
    {
      "id": 2,
      "codigo": "HV-2024-002",
      "fechaSalida": "2024-12-03T06:00:00",
      "fechaLlegadaEstimada": "2024-12-04T04:00:00",
      "fechaLlegadaReal": null,
      "estado": "EN_RUTA",
      "observaciones": "En tránsito a Cusco",
      "chofer": {
        "id": 2,
        "nombre": "María",
        "apellido": "González",
        "dni": "87654321",
        "licencia": "A-III-c"
      },
      "vehiculo": {
        "id": 2,
        "placa": "XYZ-789",
        "marca": "Mercedes-Benz",
        "modelo": "Actros",
        "capacidadCarga": 28000.00
      },
      "ruta": {
        "id": 2,
        "codigo": "RUTA-002",
        "origen": "Lima",
        "destino": "Cusco",
        "distanciaKm": 1150.00
      }
    }
  ],
  "pageable": {
    "pageNumber": 0,
    "pageSize": 5
  },
  "totalPages": 1,
  "totalElements": 1
}
```

---

### GET `/api/v1/hojas-viaje/{id}`
Obtiene una hoja de viaje con todos sus detalles y entregas.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "codigo": "HV-2024-001",
  "fechaSalida": "2024-12-01T08:00:00",
  "fechaLlegadaEstimada": "2024-12-02T00:00:00",
  "fechaLlegadaReal": "2024-12-02T01:30:00",
  "estado": "COMPLETADO",
  "observaciones": "Viaje completado sin novedades",
  "chofer": {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "dni": "12345678",
    "licencia": "A-II-b",
    "telefono": "987654321",
    "email": "juan.perez@rutaflex.com"
  },
  "vehiculo": {
    "id": 1,
    "placa": "ABC-123",
    "marca": "Volvo",
    "modelo": "FH16",
    "anio": 2022,
    "capacidadCarga": 25000.00,
    "tipo": "CAMION"
  },
  "ruta": {
    "id": 1,
    "codigo": "RUTA-001",
    "origen": "Lima",
    "destino": "Arequipa",
    "distanciaKm": 1025.50,
    "tiempoEstimadoHoras": 16.00
  },
  "entregas": [
    {
      "id": 1,
      "numeroOrden": 1,
      "cliente": "Empresa ABC SAC",
      "direccion": "Av. Principal 123",
      "ciudad": "Arequipa",
      "pesoKg": 5000.00,
      "estado": "ENTREGADO",
      "fechaEntrega": "2024-12-02T10:00:00",
      "observaciones": null
    },
    {
      "id": 2,
      "numeroOrden": 2,
      "cliente": "Distribuidora XYZ EIRL",
      "direccion": "Jr. Comercio 456",
      "ciudad": "Arequipa",
      "pesoKg": 3000.00,
      "estado": "ENTREGADO",
      "fechaEntrega": "2024-12-02T14:30:00",
      "observaciones": null
    }
  ]
}
```

**Errores:**
- `404 Not Found`: Hoja de viaje no existe

---

### POST `/api/v1/hojas-viaje`
Crea una nueva hoja de viaje con sus entregas.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "codigo": "HV-2024-006",
  "fechaSalida": "2024-12-15T07:00:00",
  "fechaLlegadaEstimada": "2024-12-15T23:00:00",
  "choferId": 1,
  "vehiculoId": 1,
  "rutaId": 3,
  "observaciones": "Carga urgente",
  "entregas": [
    {
      "numeroOrden": 1,
      "cliente": "Comercial Norte SAC",
      "direccion": "Av. España 111",
      "ciudad": "Trujillo",
      "pesoKg": 8000.00
    },
    {
      "numeroOrden": 2,
      "cliente": "Distribuidora La Libertad",
      "direccion": "Jr. Pizarro 222",
      "ciudad": "Trujillo",
      "pesoKg": 5500.00
    }
  ]
}
```

**Response (201 Created):**
```json
{
  "id": 6,
  "codigo": "HV-2024-006",
  "estado": "PENDIENTE",
  "mensaje": "Hoja de viaje creada exitosamente"
}
```

**Errores:**
- `400 Bad Request`: El código ya existe
- `400 Bad Request`: Chofer, vehículo o ruta no encontrados
- `400 Bad Request`: Datos de validación incorrectos

---

### PUT `/api/v1/hojas-viaje/{id}`
Actualiza el estado y observaciones de una hoja de viaje.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "estado": "COMPLETADO",
  "fechaLlegadaReal": "2024-12-15T22:45:00",
  "observaciones": "Entrega completada sin novedades"
}
```

**Response (200 OK):**
```json
{
  "id": 6,
  "codigo": "HV-2024-006",
  "estado": "COMPLETADO",
  "mensaje": "Hoja de viaje actualizada"
}
```

**Estados válidos:**
- `PENDIENTE`: Hoja de viaje creada, aún no ha iniciado
- `EN_RUTA`: Viaje en curso
- `COMPLETADO`: Viaje finalizado exitosamente
- `CANCELADO`: Viaje cancelado

**Errores:**
- `404 Not Found`: Hoja de viaje no existe

---

## 💰 Hojas de Preliquidación

### GET `/api/v1/preliquidaciones`
Lista preliquidaciones con filtros y paginación.

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**

| Parámetro | Tipo | Requerido | Descripción | Ejemplo |
|-----------|------|-----------|-------------|---------|
| codigoHojaViaje | String | No | Filtrar por código de hoja de viaje | HV-2024-001 |
| fechaInicio | Date | No | Fecha mínima (YYYY-MM-DD) | 2024-12-01 |
| fechaFin | Date | No | Fecha máxima (YYYY-MM-DD) | 2024-12-31 |
| page | Integer | No | Número de página (default: 0) | 0 |
| size | Integer | No | Tamaño de página (default: 10) | 10 |

**Response (200 OK):**
```json
{
  "content": [
    {
      "id": 1,
      "codigo": "PRE-2024-001",
      "hojaViaje": {
        "id": 1,
        "codigo": "HV-2024-001",
        "chofer": {
          "id": 1,
          "nombre": "Juan",
          "apellido": "Pérez"
        },
        "ruta": {
          "origen": "Lima",
          "destino": "Arequipa"
        }
      },
      "fechaEmision": "2024-12-02",
      "costos": {
        "combustible": 850.00,
        "peajes": 120.00,
        "mantenimiento": 200.00,
        "otrosGastos": 50.00,
        "total": 1220.00
      },
      "observaciones": "Gasto de combustible en ruta"
    }
  ],
  "totalPages": 1,
  "totalElements": 1
}
```

---

### GET `/api/v1/preliquidaciones/{id}`
Obtiene una preliquidación con todos sus detalles.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "codigo": "PRE-2024-001",
  "hojaViaje": {
    "id": 1,
    "codigo": "HV-2024-001",
    "fechaSalida": "2024-12-01T08:00:00",
    "fechaLlegadaReal": "2024-12-02T01:30:00",
    "chofer": {
      "id": 1,
      "nombre": "Juan",
      "apellido": "Pérez"
    },
    "vehiculo": {
      "placa": "ABC-123",
      "marca": "Volvo"
    },
    "ruta": {
      "origen": "Lima",
      "destino": "Arequipa",
      "distanciaKm": 1025.50
    }
  },
  "fechaEmision": "2024-12-02",
  "costos": {
    "combustible": 850.00,
    "peajes": 120.00,
    "mantenimiento": 200.00,
    "otrosGastos": 50.00,
    "total": 1220.00
  },
  "observaciones": "Gasto de combustible en ruta"
}
```

**Errores:**
- `404 Not Found`: Preliquidación no existe

---

### POST `/api/v1/preliquidaciones`
Crea una nueva hoja de preliquidación.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "codigo": "PRE-2024-004",
  "hojaViajeId": 6,
  "fechaEmision": "2024-12-16",
  "combustible": 920.00,
  "peajes": 150.00,
  "mantenimiento": 0.00,
  "otrosGastos": 80.00,
  "observaciones": "Incluye lavado de unidad"
}
```

**Response (201 Created):**
```json
{
  "id": 4,
  "codigo": "PRE-2024-004",
  "total": 1150.00,
  "mensaje": "Preliquidación creada exitosamente"
}
```

**Nota:** El campo `total` se calcula automáticamente sumando todos los costos.

**Errores:**
- `400 Bad Request`: El código ya existe
- `400 Bad Request`: Hoja de viaje no encontrada
- `400 Bad Request`: Datos de validación incorrectos

---

### PUT `/api/v1/preliquidaciones/{id}`
Actualiza los costos de una preliquidación.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "combustible": 950.00,
  "peajes": 150.00,
  "mantenimiento": 100.00,
  "otrosGastos": 80.00,
  "observaciones": "Incluye cambio de aceite"
}
```

**Response (200 OK):**
```json
{
  "id": 4,
  "codigo": "PRE-2024-004",
  "total": 1280.00,
  "mensaje": "Preliquidación actualizada"
}
```

**Errores:**
- `404 Not Found`: Preliquidación no existe

---

## 📊 Datos Maestros

### GET `/api/v1/choferes`
Lista todos los choferes activos.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "dni": "12345678",
    "licencia": "A-II-b",
    "telefono": "987654321",
    "email": "juan.perez@rutaflex.com",
    "activo": true
  },
  {
    "id": 2,
    "nombre": "María",
    "apellido": "González",
    "dni": "87654321",
    "licencia": "A-III-c",
    "telefono": "912345678",
    "email": "maria.gonzalez@rutaflex.com",
    "activo": true
  },
  {
    "id": 3,
    "nombre": "Carlos",
    "apellido": "Rodríguez",
    "dni": "45678912",
    "licencia": "A-II-b",
    "telefono": "923456789",
    "email": "carlos.rodriguez@rutaflex.com",
    "activo": true
  }
]
```

---

### GET `/api/v1/vehiculos`
Lista todos los vehículos activos.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "placa": "ABC-123",
    "marca": "Volvo",
    "modelo": "FH16",
    "anio": 2022,
    "capacidadCarga": 25000.00,
    "tipo": "CAMION",
    "activo": true
  },
  {
    "id": 2,
    "placa": "XYZ-789",
    "marca": "Mercedes-Benz",
    "modelo": "Actros",
    "anio": 2021,
    "capacidadCarga": 28000.00,
    "tipo": "CAMION",
    "activo": true
  },
  {
    "id": 3,
    "placa": "DEF-456",
    "marca": "Scania",
    "modelo": "R450",
    "anio": 2023,
    "capacidadCarga": 30000.00,
    "tipo": "CAMION",
    "activo": true
  }
]
```

---

### GET `/api/v1/rutas`
Lista todas las rutas activas.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "codigo": "RUTA-001",
    "origen": "Lima",
    "destino": "Arequipa",
    "distanciaKm": 1025.50,
    "tiempoEstimadoHoras": 16.00,
    "activo": true
  },
  {
    "id": 2,
    "codigo": "RUTA-002",
    "origen": "Lima",
    "destino": "Cusco",
    "distanciaKm": 1150.00,
    "tiempoEstimadoHoras": 22.00,
    "activo": true
  },
  {
    "id": 3,
    "codigo": "RUTA-003",
    "origen": "Lima",
    "destino": "Trujillo",
    "distanciaKm": 560.00,
    "tiempoEstimadoHoras": 9.00,
    "activo": true
  }
]
```

---

### GET `/api/v1/health`
Verifica el estado del servidor (endpoint público).

**Response (200 OK):**
```json
{
  "status": "UP",
  "timestamp": "2024-12-01T10:30:00"
}
```

---

## 🗄️ Estructura de la Base de Datos

### Diagrama ER Simplificado

```
usuario
├── id (PK)
├── username
├── password
├── rol
└── created_at

chofer                    vehiculo                  ruta
├── id (PK)              ├── id (PK)               ├── id (PK)
├── nombre               ├── placa                 ├── codigo
├── apellido             ├── marca                 ├── origen
├── dni                  ├── modelo                ├── destino
├── licencia             ├── anio                  ├── distancia_km
├── telefono             ├── capacidad_carga       ├── tiempo_estimado_horas
├── email                ├── tipo                  └── activo
└── activo               └── activo

                    hoja_viaje
                    ├── id (PK)
                    ├── codigo
                    ├── fecha_salida
                    ├── fecha_llegada_estimada
                    ├── fecha_llegada_real
                    ├── estado
                    ├── observaciones
                    ├── chofer_id (FK → chofer)
                    ├── vehiculo_id (FK → vehiculo)
                    ├── ruta_id (FK → ruta)
                    ├── created_at
                    └── updated_at

         ├─────────────┴──────────────┤
         ↓                            ↓
    entrega                   hoja_preliquidacion
    ├── id (PK)               ├── id (PK)
    ├── hoja_viaje_id (FK)    ├── codigo
    ├── numero_orden          ├── hoja_viaje_id (FK)
    ├── cliente               ├── fecha_emision
    ├── direccion             ├── combustible
    ├── ciudad                ├── peajes
    ├── peso_kg               ├── mantenimiento
    ├── estado                ├── otros_gastos
    ├── fecha_entrega         ├── total
    └── observaciones         ├── observaciones
                              └── created_at
```

---

## 🔧 Ejecución del Proyecto

### 1. Configurar Base de Datos

Ejecuta el script SQL ubicado en `database_mysql.sql`:

```bash
mysql -u root -p < database_mysql.sql
```

O copia y ejecuta el contenido en MySQL Workbench.

---

### 2. Compilar el Proyecto

```bash
mvn clean install
```

---

### 3. Ejecutar la Aplicación

```bash
mvn spring-boot:run
```

O directamente:

```bash
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

---

### 4. Verificar que esté funcionando

```bash
curl http://localhost:8080/api/v1/health
```

**Respuesta esperada:**
```json
{
  "status": "UP",
  "timestamp": "2024-12-01T10:30:00"
}
```

---

## 📝 Ejemplos de Uso con cURL

### Registrar usuario
```bash
curl -X POST http://localhost:8080/api/v1/auth/register \
-H "Content-Type: application/json" \
-d '{
  "username": "testuser",
  "password": "password123",
  "rol": "USER"
}'
```

### Login
```bash
curl -X POST http://localhost:8080/api/v1/auth/login \
-H "Content-Type: application/json" \
-d '{
  "username": "dreyna",
  "password": "admin123"
}'
```

### Listar hojas de viaje (requiere token)
```bash
curl -X GET "http://localhost:8080/api/v1/hojas-viaje?page=0&size=10" \
-H "Authorization: Bearer <TU_TOKEN_AQUI>"
```

### Crear hoja de viaje (requiere token)
```bash
curl -X POST http://localhost:8080/api/v1/hojas-viaje \
-H "Authorization: Bearer <TU_TOKEN_AQUI>" \
-H "Content-Type: application/json" \
-d '{
  "codigo": "HV-2024-010",
  "fechaSalida": "2024-12-20T08:00:00",
  "fechaLlegadaEstimada": "2024-12-21T00:00:00",
  "choferId": 1,
  "vehiculoId": 1,
  "rutaId": 1,
  "observaciones": "Carga normal",
  "entregas": [
    {
      "numeroOrden": 1,
      "cliente": "Cliente Test",
      "direccion": "Av. Test 123",
      "ciudad": "Lima",
      "pesoKg": 5000.00
    }
  ]
}'
```

---

## 🔒 Seguridad

### JWT Token
- **Duración:** 24 horas
- **Algoritmo:** HS256
- **Formato:** `Bearer {token}`
- **Header requerido:** `Authorization: Bearer <token>`

### Endpoints Públicos
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/health`

### Endpoints Protegidos
Todos los demás endpoints requieren autenticación JWT.

---

## 📦 Estructura del Proyecto

```
backend/
├── src/main/java/com/library/backend/
│   ├── config/               # Configuraciones (Security, CORS, UserDetails)
│   ├── controller/           # Controladores REST
│   ├── dto/                  # DTOs (Request/Response)
│   ├── entity/               # Entidades JPA
│   ├── filter/               # Filtros JWT
│   ├── repository/           # Repositorios JPA
│   ├── service/              # Lógica de negocio
│   └── utils/                # Utilidades (JwtUtil)
├── src/main/resources/
│   └── application.properties
├── database_mysql.sql         # Script de base de datos
├── pom.xml                   # Dependencias Maven
└── README.md                 # Este archivo
```

---

## 🐛 Troubleshooting

### Error: "Access denied for user 'root'@'localhost'"
**Solución:** Verifica las credenciales en `application.properties`.

### Error: "Table 'library_db.usuario' doesn't exist"
**Solución:** Ejecuta el script `database_mysql.sql`.

### Error: "Port 8080 is already in use"
**Solución:** Cambia el puerto en `application.properties`:
```properties
server.port=8081
```

### Error: "JWT token expired"
**Solución:** Vuelve a hacer login para obtener un nuevo token.

---

## 📞 Contacto

Para más información o soporte, contacta al equipo de desarrollo.

**Desarrollado con ❤️ usando Spring Boot 3.2.0**
