# Cambios en Frontend y Requisitos del Backend

## 📋 Resumen de Cambios Implementados en Frontend

### 1. **Corrección de Descargas en Hoja de Viaje** ✅

#### Archivos Modificados:
- `src/app/services/hoja-viaje.service.ts`
- `src/app/components/hoja-viaje-detail/hoja-viaje-detail.component.ts`

#### Cambios:
- Agregado `observe: 'body'` en métodos de descarga
- Implementado `document.body.appendChild()` y `removeChild()` para compatibilidad con navegadores
- Mejorados nombres de archivos descargados: `hoja-viaje-{codigo}.xlsx` y `hoja-viaje-{codigo}.pdf`
- Agregadas alertas de error para mejor UX

---

### 2. **Sistema de Cambio de Estado de Hojas de Viaje** ✅

#### Archivos Modificados:
- `src/app/services/hoja-viaje.service.ts`
- `src/app/components/hoja-viaje-detail/hoja-viaje-detail.component.ts`
- `src/app/components/hoja-viaje-detail/hoja-viaje-detail.component.html`
- `src/app/components/hoja-viaje-list/hoja-viaje-list.component.ts`
- `src/app/components/hoja-viaje-list/hoja-viaje-list.component.html`

#### Nuevas Funcionalidades:
- Botones para cambiar estado desde vista de detalle
- Botones rápidos para cambiar estado desde la lista
- Confirmación antes de cambiar estado
- Flujo: PENDIENTE → EN_RUTA → COMPLETADO
- Opción de revertir a PENDIENTE desde COMPLETADO

---

### 3. **Corrección de Descargas en Preliquidaciones** ✅

#### Archivos Modificados:
- `src/app/services/hoja-preliquidacion.service.ts`
- `src/app/components/preliquidacion-list/preliquidacion-list.component.ts`
- `src/app/components/preliquidacion-list/preliquidacion-list.component.html`

#### Cambios:
- Mismas correcciones que en hoja de viaje para descargas
- Mejorados nombres de archivos: `preliquidacion-{codigo}.xlsx` y `preliquidacion-{codigo}.pdf`
- Prevención de propagación de eventos en botones

---

### 4. **Mejoras en Formulario de Preliquidación** ✅

#### Archivos Modificados:
- `src/app/components/preliquidacion-form/preliquidacion-form.component.html`

#### Cambios:
- Selector mejorado mostrando: código, chofer y ruta
- Mensaje de advertencia si no hay hojas de viaje completadas
- Texto explicativo sobre filtrado por estado COMPLETADO
- Validación visual mejorada

---

## 🔧 Requisitos del Backend

### 1. **Endpoints de Hoja de Viaje**

#### 1.1. Cambiar Estado de Hoja de Viaje (NUEVO)
```http
PATCH /api/v1/hojas-viaje/{id}/estado
Content-Type: application/json

Request Body:
{
  "estado": "COMPLETADO"  // Valores: PENDIENTE, EN_RUTA, COMPLETADO
}

Response:
{
  "id": 1,
  "codigo": "HV-2025-001",
  "estado": "COMPLETADO",
  "fechaLlegadaReal": "2025-12-02T14:30:00",
  ...
}
```

**Validaciones Necesarias:**
- Solo permitir transiciones válidas:
  - PENDIENTE → EN_RUTA
  - EN_RUTA → COMPLETADO
  - COMPLETADO → PENDIENTE (opcional, para reversión)
- Actualizar `fechaLlegadaReal` cuando se marca como COMPLETADO
- Validar que la hoja de viaje no tenga preliquidaciones antes de revertir a PENDIENTE

---

#### 1.2. Descargar Hoja de Viaje en Excel
```http
GET /api/v1/hojas-viaje/{id}/descargar/excel

Response Headers:
Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
Content-Disposition: attachment; filename="hoja-viaje-HV-2025-001.xlsx"

Response Body: [Binary Excel File]
```

**Contenido Sugerido del Excel:**
- Información del chofer (nombre, DNI, licencia)
- Información del vehículo (placa, marca, modelo)
- Información de la ruta (origen, destino, distancia)
- Fechas (salida, llegada estimada, llegada real)
- Estado del viaje
- Listado de entregas con:
  - Número de orden
  - Cliente
  - Dirección
  - Peso
  - Estado
  - Fecha de entrega

---

#### 1.3. Descargar Hoja de Viaje en PDF
```http
GET /api/v1/hojas-viaje/{id}/descargar/pdf

Response Headers:
Content-Type: application/pdf
Content-Disposition: attachment; filename="hoja-viaje-HV-2025-001.pdf"

Response Body: [Binary PDF File]
```

**Diseño Sugerido del PDF:**
- Encabezado con logo y título "HOJA DE VIAJE"
- Código de hoja de viaje destacado
- Sección 1: Información del Chofer
- Sección 2: Información del Vehículo
- Sección 3: Información de la Ruta
- Sección 4: Fechas y Estado
- Tabla de Entregas
- Pie de página con fecha de generación

---

### 2. **Endpoints de Preliquidación**

#### 2.1. Listar Preliquidaciones con Filtros
```http
GET /api/v1/preliquidaciones?codigoHojaViaje={codigo}&fechaInicio={fecha}&fechaFin={fecha}&page={n}&size={n}

Response:
{
  "content": [
    {
      "id": 1,
      "codigo": "PRELIQ-2025-001",
      "fechaEmision": "2025-12-02",
      "hojaViaje": {
        "id": 1,
        "codigo": "HV-2025-001",
        "fechaSalida": "2025-12-01T08:00:00",
        "fechaLlegadaReal": "2025-12-01T18:00:00",
        "chofer": {
          "id": 1,
          "nombre": "Juan",
          "apellido": "Pérez"
        },
        "vehiculo": {
          "placa": "ABC-123",
          "marca": "Toyota"
        },
        "ruta": {
          "origen": "Lima",
          "destino": "Arequipa",
          "distanciaKm": 1000
        }
      },
      "costos": {
        "combustible": 300.00,
        "peajes": 50.00,
        "mantenimiento": 100.00,
        "otrosGastos": 50.00,
        "total": 500.00
      },
      "observaciones": "Sin observaciones"
    }
  ],
  "totalPages": 1,
  "totalElements": 1,
  "pageable": {...}
}
```

---

#### 2.2. Crear Preliquidación
```http
POST /api/v1/preliquidaciones
Content-Type: application/json

Request Body:
{
  "hojaViajeId": 1,
  "combustible": 300.00,
  "peajes": 50.00,
  "mantenimiento": 100.00,
  "otrosGastos": 50.00
}

Response:
{
  "id": 1,
  "codigo": "PRELIQ-2025-001",
  "fechaEmision": "2025-12-02",
  "hojaViaje": {...},
  "costos": {
    "combustible": 300.00,
    "peajes": 50.00,
    "mantenimiento": 100.00,
    "otrosGastos": 50.00,
    "total": 500.00
  }
}
```

**Validaciones Necesarias:**
- Verificar que la hoja de viaje existe
- Verificar que la hoja de viaje está en estado COMPLETADO
- Verificar que la hoja de viaje no tenga ya una preliquidación asociada
- Calcular automáticamente el total de costos
- Generar código único para la preliquidación

---

#### 2.3. Descargar Preliquidación en Excel
```http
GET /api/v1/preliquidaciones/{id}/descargar/excel

Response Headers:
Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
Content-Disposition: attachment; filename="preliquidacion-PRELIQ-2025-001.xlsx"

Response Body: [Binary Excel File]
```

**Contenido Sugerido del Excel:**
- Información de la preliquidación (código, fecha)
- Información de la hoja de viaje (código, fechas)
- Información del chofer
- Información del vehículo
- Información de la ruta
- Desglose de costos:
  - Combustible
  - Peajes
  - Mantenimiento
  - Otros gastos
  - **Total**
- Observaciones

---

#### 2.4. Descargar Preliquidación en PDF
```http
GET /api/v1/preliquidaciones/{id}/descargar/pdf

Response Headers:
Content-Type: application/pdf
Content-Disposition: attachment; filename="preliquidacion-PRELIQ-2025-001.pdf"

Response Body: [Binary PDF File]
```

**Diseño Sugerido del PDF:**
- Encabezado con logo y título "HOJA DE PRELIQUIDACIÓN"
- Código de preliquidación y fecha destacados
- Sección 1: Información de la Hoja de Viaje
- Sección 2: Información del Chofer y Vehículo
- Sección 3: Información de la Ruta
- Tabla de Costos con totales
- Sección de Observaciones
- Firmas (Chofer, Supervisor, etc.)
- Pie de página con fecha de generación

---

### 3. **Endpoints Auxiliares**

#### 3.1. Listar Choferes
```http
GET /api/v1/choferes

Response:
[
  {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "dni": "12345678",
    "licencia": "Q-12345678",
    "telefono": "987654321",
    "email": "juan@example.com"
  }
]
```

---

#### 3.2. Listar Vehículos
```http
GET /api/v1/vehiculos

Response:
[
  {
    "id": 1,
    "placa": "ABC-123",
    "marca": "Toyota",
    "modelo": "Hilux",
    "anio": 2020,
    "capacidadCarga": 1000,
    "tipo": "CAMIONETA"
  }
]
```

---

#### 3.3. Listar Rutas
```http
GET /api/v1/rutas

Response:
[
  {
    "id": 1,
    "codigo": "R-001",
    "origen": "Lima",
    "destino": "Arequipa",
    "distanciaKm": 1000,
    "tiempoEstimadoHoras": 16
  }
]
```

---

## 📦 Dependencias Recomendadas para el Backend

### Para Generación de Excel:
```xml
<!-- Maven -->
<dependency>
    <groupId>org.apache.poi</groupId>
    <artifactId>poi-ooxml</artifactId>
    <version>5.2.3</version>
</dependency>
```

### Para Generación de PDF:
```xml
<!-- Maven -->
<dependency>
    <groupId>com.itextpdf</groupId>
    <artifactId>itextpdf</artifactId>
    <version>5.5.13.3</version>
</dependency>
```

O alternativamente:
```xml
<!-- Maven - Opción más moderna -->
<dependency>
    <groupId>com.lowagie</groupId>
    <artifactId>itext</artifactId>
    <version>2.1.7</version>
</dependency>
```

---

## 🔒 Configuración CORS Necesaria

```java
@Configuration
public class CorsConfig {
    
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                        .allowedOrigins("http://localhost:4200")
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS")
                        .allowedHeaders("*")
                        .exposedHeaders("Content-Disposition")
                        .allowCredentials(true);
            }
        };
    }
}
```

**Importante:** El header `Content-Disposition` debe estar en `exposedHeaders` para que el frontend pueda leer el nombre del archivo.

---

## 🎯 Flujo Completo del Sistema

### 1. Crear Hoja de Viaje
```
POST /api/v1/hojas-viaje
- Estado inicial: PENDIENTE
```

### 2. Iniciar Viaje
```
PATCH /api/v1/hojas-viaje/{id}/estado
- Cambiar a: EN_RUTA
```

### 3. Completar Viaje
```
PATCH /api/v1/hojas-viaje/{id}/estado
- Cambiar a: COMPLETADO
- Actualizar fechaLlegadaReal
```

### 4. Crear Preliquidación
```
POST /api/v1/preliquidaciones
- Solo permite hojas con estado COMPLETADO
- Genera código único
- Calcula total de costos
```

### 5. Descargar Documentos
```
GET /api/v1/hojas-viaje/{id}/descargar/excel
GET /api/v1/hojas-viaje/{id}/descargar/pdf
GET /api/v1/preliquidaciones/{id}/descargar/excel
GET /api/v1/preliquidaciones/{id}/descargar/pdf
```

---

## ✅ Checklist de Implementación Backend

- [ ] Implementar endpoint PATCH para cambiar estado de hoja de viaje
- [ ] Agregar validaciones de transiciones de estado
- [ ] Implementar generación de Excel para hojas de viaje
- [ ] Implementar generación de PDF para hojas de viaje
- [ ] Implementar generación de Excel para preliquidaciones
- [ ] Implementar generación de PDF para preliquidaciones
- [ ] Configurar CORS correctamente con `Content-Disposition`
- [ ] Validar que solo hojas COMPLETADAS pueden tener preliquidaciones
- [ ] Agregar constraint para evitar preliquidaciones duplicadas por hoja de viaje
- [ ] Implementar cálculo automático del total de costos
- [ ] Agregar logs para tracking de cambios de estado
- [ ] Implementar tests unitarios para validaciones

---

## 🐛 Posibles Problemas y Soluciones

### Problema: Archivos no se descargan en el frontend
**Solución:**
- Verificar header `Content-Type` en respuesta
- Verificar header `Content-Disposition` en respuesta
- Asegurar que CORS expone `Content-Disposition`
- Verificar que `responseType: 'blob'` está configurado en frontend

### Problema: Error al cambiar estado
**Solución:**
- Verificar endpoint PATCH existe
- Verificar formato del request body
- Implementar validaciones de transiciones permitidas
- Retornar mensajes de error claros

### Problema: No aparecen hojas de viaje en selector de preliquidación
**Solución:**
- Verificar que existen hojas con estado COMPLETADO
- Verificar filtro en backend retorna solo COMPLETADAS
- Verificar formato de respuesta incluye objeto hojaViaje completo

---

## 📝 Notas Adicionales

1. **Seguridad:** Implementar autenticación y autorización en todos los endpoints
2. **Auditoría:** Registrar cambios de estado con usuario, fecha y hora
3. **Performance:** Implementar paginación en listados
4. **Caché:** Considerar caché para listados de choferes, vehículos y rutas
5. **Validaciones:** Implementar validaciones robustas en capa de servicio
6. **Transacciones:** Usar `@Transactional` en operaciones críticas
7. **Excepciones:** Crear excepciones personalizadas para mejor manejo de errores

---

## 📞 Contacto y Soporte

Para cualquier duda sobre la implementación o integración, consultar la documentación técnica del proyecto o contactar al equipo de desarrollo.

**Fecha de última actualización:** 2 de diciembre de 2025
