# Cambios Realizados y Documentación de API

## Fecha: 2 de diciembre de 2025

---

## 📋 RESUMEN DE CAMBIOS

### 1. Base de Datos
- **Nombre de BD:** `fidel_db` (anteriormente `library_db`)
- **Conexión:** `localhost:3306`
- **Credenciales:** `root` / `root`

### 2. Validación de Contraseñas
**Archivos modificados:**
- `LoginRequest.java`
- `RegisterRequest.java`

**Cambio:** Validación de contraseña reducida de 7 caracteres mínimo a **3 caracteres mínimo**

```java
@Size(min = 3, message = "La contraseña debe tener al menos 3 caracteres")
private String password;
```

### 3. Entidad Usuario
**Archivo:** `Usuario.java`

**Cambio:** Agregado método `@PrePersist` para establecer automáticamente la fecha de creación

```java
@PrePersist
protected void onCreate() {
    if (createdAt == null) {
        createdAt = LocalDateTime.now();
    }
}
```

### 4. Datos de Prueba Insertados
**Archivo:** `insert_test_data.sql`

**Datos insertados:**
- ✅ 3 Choferes (Juan Pérez, María González, Carlos Mendoza)
- ✅ 3 Vehículos (ABC-123, XYZ-456, DEF-789)
- ✅ 3 Rutas (Lima Norte, Lima Sur, Lima Este)
- ✅ 3 Hojas de Viaje (HV-2024-001, HV-2024-002, HV-2024-003)
- ✅ 6 Entregas (3 por cada hoja de viaje activa)
- ✅ 2 Preliquidaciones (PRELIQ-001, PRELIQ-002)

---

## 🔐 AUTENTICACIÓN

### Base URL
```
http://localhost:8080/api/v1
```

### 1. Registro de Usuario
**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "username": "admin",
  "password": "123",
  "rol": "ADMIN"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "username": "admin",
  "rol": "ADMIN"
}
```

**Validaciones:**
- `username`: Mínimo 3 caracteres, máximo 50
- `password`: **Mínimo 3 caracteres**
- `rol`: Valores válidos: "ADMIN", "USER"

---

### 2. Login
**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "username": "admin",
  "password": "123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOjEzLCJyb2wiOiJBRE1JTiIsInVzZXJuYW1lIjoiYWRtaW4iLCJzdWIiOiJhZG1pbiIsImlhdCI6MTc2NDY1NDk5MCwiZXhwIjoxNzY0NzQxMzkwfQ.U7teRR6tPMmaH1XDln1xlyKGdlSA0ElBnVcGSK4DowU",
  "username": "admin",
  "rol": "ADMIN"
}
```

**Usuario de Prueba:**
- Username: `admin`
- Password: `123`
- Rol: `ADMIN`

---

## 📦 API DE HOJAS DE VIAJE

### 1. Listar Hojas de Viaje (Paginado)
**Endpoint:** `GET /hojas-viaje?page={page}&size={size}`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `page`: Número de página (default: 0)
- `size`: Tamaño de página (default: 20)

**Response (200 OK):**
```json
{
  "content": [
    {
      "id": 1,
      "codigo": "HV-2024-001",
      "fechaSalida": "2024-11-15T03:00:00",
      "fechaLlegadaEstimada": "2024-11-15T05:00:00",
      "fechaLlegadaReal": "2024-11-15T04:45:00",
      "estado": "COMPLETADO",
      "observaciones": "Entrega completada sin novedad",
      "chofer": {
        "id": 1,
        "nombre": "Juan",
        "apellido": "Pérez Ramírez",
        "dni": "12345678",
        "licencia": "LIC-001",
        "telefono": null,
        "email": null
      },
      "vehiculo": {
        "id": 1,
        "placa": "ABC-123",
        "marca": "Volvo",
        "modelo": "FH16",
        "anio": null,
        "capacidadCarga": 25.50,
        "tipo": null
      },
      "ruta": {
        "id": 1,
        "codigo": "RUT-001",
        "origen": "Lima Centro",
        "destino": "Lima Norte",
        "distanciaKm": 25.50,
        "tiempoEstimadoHoras": null
      },
      "entregas": null
    }
  ],
  "pageable": {
    "pageNumber": 0,
    "pageSize": 20,
    "offset": 0
  },
  "totalElements": 3,
  "totalPages": 1,
  "last": true,
  "first": true,
  "numberOfElements": 3,
  "size": 20,
  "number": 0,
  "empty": false
}
```

**Estados posibles:**
- `PENDIENTE`: Hoja de viaje creada pero no iniciada
- `EN_RUTA`: Viaje en curso
- `COMPLETADO`: Viaje finalizado

---

### 2. Obtener Hoja de Viaje por ID
**Endpoint:** `GET /hojas-viaje/{id}`

**Headers:**
```
Authorization: Bearer {token}
```

**Path Parameters:**
- `id`: ID numérico de la hoja de viaje

**Response (200 OK):**
```json
{
  "id": 1,
  "codigo": "HV-2024-001",
  "fechaSalida": "2024-11-15T03:00:00",
  "fechaLlegadaEstimada": "2024-11-15T05:00:00",
  "fechaLlegadaReal": "2024-11-15T04:45:00",
  "estado": "COMPLETADO",
  "observaciones": "Entrega completada sin novedad",
  "chofer": { /* ... */ },
  "vehiculo": { /* ... */ },
  "ruta": { /* ... */ },
  "entregas": [
    {
      "id": 1,
      "numeroOrden": 1,
      "cliente": "Tienda Plaza Norte",
      "direccion": "Av. Alfredo Mendiola 1400",
      "ciudad": "Independencia",
      "pesoKg": 10.5,
      "estado": "ENTREGADO",
      "fechaEntrega": "2024-11-15T09:30:00",
      "observaciones": "Entrega completada sin novedad"
    }
  ]
}
```

**Response (404 Not Found):**
```json
{
  "timestamp": "2024-12-02T10:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "Hoja de viaje no encontrada",
  "path": "/api/v1/hojas-viaje/999"
}
```

---

## 💰 API DE PRELIQUIDACIONES

### 1. Listar Preliquidaciones (Paginado)
**Endpoint:** `GET /preliquidaciones?page={page}&size={size}`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `page`: Número de página (default: 0)
- `size`: Tamaño de página (default: 20)

**Response (200 OK):**
```json
{
  "content": [
    {
      "id": 1,
      "codigo": "PRELIQ-001",
      "hojaViaje": {
        "id": 1,
        "codigo": "HV-2024-001",
        "fechaSalida": null,
        "fechaLlegadaReal": null,
        "chofer": {
          "id": 1,
          "nombre": "Juan",
          "apellido": "Pérez Ramírez"
        },
        "vehiculo": null,
        "ruta": {
          "origen": "Lima Centro",
          "destino": "Lima Norte",
          "distanciaKm": null
        }
      },
      "fechaEmision": "2024-11-15",
      "costos": {
        "combustible": 150.00,
        "peajes": 35.00,
        "mantenimiento": 80.00,
        "otrosGastos": 25.00,
        "total": 290.00
      },
      "observaciones": "Todos los gastos justificados con documentación"
    }
  ],
  "pageable": {
    "pageNumber": 0,
    "pageSize": 20,
    "offset": 0
  },
  "totalElements": 2,
  "totalPages": 1,
  "last": true,
  "first": true,
  "numberOfElements": 2,
  "size": 20,
  "number": 0,
  "empty": false
}
```

---

### 2. Obtener Preliquidación por ID
**Endpoint:** `GET /preliquidaciones/{id}`

**Headers:**
```
Authorization: Bearer {token}
```

**Path Parameters:**
- `id`: ID numérico de la preliquidación

**Response (200 OK):**
```json
{
  "id": 1,
  "codigo": "PRELIQ-001",
  "hojaViaje": {
    "id": 1,
    "codigo": "HV-2024-001",
    "chofer": { /* ... */ },
    "ruta": { /* ... */ }
  },
  "fechaEmision": "2024-11-15",
  "costos": {
    "combustible": 150.00,
    "peajes": 35.00,
    "mantenimiento": 80.00,
    "otrosGastos": 25.00,
    "total": 290.00
  },
  "observaciones": "Todos los gastos justificados con documentación"
}
```

**Response (404 Not Found):**
```json
{
  "timestamp": "2024-12-02T10:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "Preliquidación no encontrada",
  "path": "/api/v1/preliquidaciones/999"
}
```

---

## 🔧 CONFIGURACIÓN CORS

El backend está configurado para aceptar peticiones desde:
```
http://localhost:4200
```

**Métodos permitidos:**
- GET
- POST
- PUT
- DELETE
- OPTIONS

**Headers permitidos:**
- Authorization
- Content-Type

---

## 🚨 CÓDIGOS DE ERROR COMUNES

### 401 Unauthorized
**Causa:** Token JWT inválido o expirado

**Solución:** Realizar login nuevamente para obtener un token válido

**Response:**
```json
{
  "timestamp": "2024-12-02T10:30:00",
  "status": 401,
  "error": "Unauthorized",
  "message": "Token inválido o expirado",
  "path": "/api/v1/hojas-viaje"
}
```

---

### 403 Forbidden
**Causa:** Token ausente o formato incorrecto

**Solución:** Incluir header `Authorization: Bearer {token}`

**Response:**
```json
{
  "timestamp": "2024-12-02T10:30:00",
  "status": 403,
  "error": "Forbidden",
  "message": "Acceso denegado",
  "path": "/api/v1/hojas-viaje"
}
```

---

### 404 Not Found
**Causa:** Recurso no existe

**Response:**
```json
{
  "timestamp": "2024-12-02T10:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "Recurso no encontrado",
  "path": "/api/v1/hojas-viaje/999"
}
```

---

### 400 Bad Request
**Causa:** Validación de datos fallida

**Response:**
```json
{
  "timestamp": "2024-12-02T10:30:00",
  "status": 400,
  "error": "Bad Request",
  "message": "La contraseña debe tener al menos 3 caracteres",
  "path": "/api/v1/auth/register"
}
```

---

## 📝 ESTRUCTURA DE ENTIDADES

### Chofer
```typescript
interface Chofer {
  id: number;
  nombre: string;
  apellido: string;
  dni: string;
  licencia: string;
  telefono: string | null;
  email: string | null;
}
```

### Vehiculo
```typescript
interface Vehiculo {
  id: number;
  placa: string;
  marca: string;
  modelo: string;
  anio: number | null;
  capacidadCarga: number;
  tipo: string | null;
}
```

### Ruta
```typescript
interface Ruta {
  id: number;
  codigo: string;
  origen: string;
  destino: string;
  distanciaKm: number;
  tiempoEstimadoHoras: number | null;
}
```

### HojaViaje
```typescript
interface HojaViaje {
  id: number;
  codigo: string;
  fechaSalida: string; // ISO 8601 datetime
  fechaLlegadaEstimada: string; // ISO 8601 datetime
  fechaLlegadaReal: string | null; // ISO 8601 datetime
  estado: 'PENDIENTE' | 'EN_RUTA' | 'COMPLETADO';
  observaciones: string;
  chofer: Chofer;
  vehiculo: Vehiculo;
  ruta: Ruta;
  entregas: Entrega[] | null;
}
```

### Entrega
```typescript
interface Entrega {
  id: number;
  numeroOrden: number;
  cliente: string;
  direccion: string;
  ciudad: string;
  pesoKg: number;
  estado: 'PENDIENTE' | 'EN_RUTA' | 'ENTREGADO' | 'RECHAZADO';
  fechaEntrega: string | null; // ISO 8601 datetime
  observaciones: string;
}
```

### HojaPreliquidacion
```typescript
interface HojaPreliquidacion {
  id: number;
  codigo: string;
  hojaViaje: {
    id: number;
    codigo: string;
    fechaSalida: string | null;
    fechaLlegadaReal: string | null;
    chofer: {
      id: number;
      nombre: string;
      apellido: string;
    };
    vehiculo: any | null;
    ruta: {
      origen: string;
      destino: string;
      distanciaKm: number | null;
    };
  };
  fechaEmision: string; // ISO 8601 date
  costos: {
    combustible: number;
    peajes: number;
    mantenimiento: number;
    otrosGastos: number;
    total: number;
  };
  observaciones: string;
}
```

### Paginación
```typescript
interface Page<T> {
  content: T[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    offset: number;
  };
  totalElements: number;
  totalPages: number;
  last: boolean;
  first: boolean;
  numberOfElements: number;
  size: number;
  number: number;
  empty: boolean;
}
```

---

## 🔑 EJEMPLO DE USO EN FRONTEND (Angular/TypeScript)

### Servicio de Autenticación
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/v1/auth';
  
  constructor(private http: HttpClient) {}
  
  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { username, password })
      .pipe(
        tap(response => {
          localStorage.setItem('token', response.token);
          localStorage.setItem('username', response.username);
          localStorage.setItem('rol', response.rol);
        })
      );
  }
  
  getToken(): string | null {
    return localStorage.getItem('token');
  }
  
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('rol');
  }
}
```

### Interceptor HTTP
```typescript
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';
import { AuthService } from './auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}
  
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = this.authService.getToken();
    
    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
    
    return next.handle(req);
  }
}
```

### Servicio de Hojas de Viaje
```typescript
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HojaViajeService {
  private apiUrl = 'http://localhost:8080/api/v1/hojas-viaje';
  
  constructor(private http: HttpClient) {}
  
  getAll(page: number = 0, size: number = 20): Observable<Page<HojaViaje>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    return this.http.get<Page<HojaViaje>>(this.apiUrl, { params });
  }
  
  getById(id: number): Observable<HojaViaje> {
    return this.http.get<HojaViaje>(`${this.apiUrl}/${id}`);
  }
}
```

### Servicio de Preliquidaciones
```typescript
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PreliquidacionService {
  private apiUrl = 'http://localhost:8080/api/v1/preliquidaciones';
  
  constructor(private http: HttpClient) {}
  
  getAll(page: number = 0, size: number = 20): Observable<Page<HojaPreliquidacion>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    return this.http.get<Page<HojaPreliquidacion>>(this.apiUrl, { params });
  }
  
  getById(id: number): Observable<HojaPreliquidacion> {
    return this.http.get<HojaPreliquidacion>(`${this.apiUrl}/${id}`);
  }
}
```

---

## ✅ CHECKLIST PARA FRONTEND

- [ ] Configurar `HttpClientModule` en `app.module.ts`
- [ ] Crear `AuthInterceptor` y registrarlo en providers
- [ ] Implementar `AuthService` con métodos login/logout
- [ ] Guardar token JWT en `localStorage` después del login
- [ ] Incluir header `Authorization: Bearer {token}` en todas las peticiones protegidas
- [ ] Manejar respuestas 401/403 redirigiendo a página de login
- [ ] Implementar lógica de paginación con `page` y `size` parameters
- [ ] Validar contraseñas con mínimo 3 caracteres (no 7)
- [ ] Usar tipos TypeScript según interfaces documentadas arriba
- [ ] Manejar valores `null` en campos opcionales (telefono, email, anio, etc.)

---

## 🎯 CREDENCIALES DE PRUEBA

**Usuario Administrador:**
```
Username: admin
Password: 123
Rol: ADMIN
```

**Datos de Prueba Disponibles:**
- 3 Hojas de Viaje (IDs: 1, 2, 3)
- 2 Preliquidaciones (IDs: 1, 2)
- 3 Choferes
- 3 Vehículos
- 3 Rutas
- 6 Entregas

---

## 📌 NOTAS IMPORTANTES

1. **Token JWT expira en 24 horas** - El frontend debe manejar la renovación o re-login
2. **Paginación por defecto:** page=0, size=20
3. **Fechas en formato ISO 8601:** `2024-11-15T03:00:00`
4. **Estados de Hoja de Viaje:** PENDIENTE, EN_RUTA, COMPLETADO
5. **Estados de Entrega:** PENDIENTE, EN_RUTA, ENTREGADO, RECHAZADO
6. **Campos opcionales pueden ser `null`:** telefono, email, anio, tiempoEstimadoHoras, entregas, fechaLlegadaReal
7. **El total de preliquidación se calcula automáticamente** en el backend sumando todos los costos

---

## 🐛 TROUBLESHOOTING

### Error: "Token inválido o expirado"
**Solución:** Realizar login nuevamente y actualizar el token en localStorage

### Error: "CORS policy"
**Solución:** Verificar que el frontend esté ejecutándose en `http://localhost:4200`

### Error: "Cannot read property 'id' of null"
**Solución:** Verificar que los campos opcionales sean validados antes de acceder (usar operador `?.` en TypeScript)

### Error: Fechas se muestran incorrectamente
**Solución:** Usar `Date` pipe en Angular: `{{ fecha | date:'dd/MM/yyyy HH:mm' }}`

---

## 📧 CONTACTO Y SOPORTE

Para cualquier duda o problema con la API, revisar:
1. Este documento
2. `README.md` en la raíz del proyecto
3. Logs del backend en la consola de Spring Boot
