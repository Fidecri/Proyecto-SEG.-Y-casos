export interface HojaViaje {
  id: number;
  codigo: string;
  fechaSalida: string;
  fechaLlegadaEstimada: string;
  fechaLlegadaReal: string | null;
  estado: 'PENDIENTE' | 'EN_RUTA' | 'COMPLETADO';
  observaciones: string;
  chofer: Chofer;
  vehiculo: Vehiculo;
  ruta: Ruta;
  entregas: Entrega[] | null;
}

export interface Chofer {
  id: number;
  nombre: string;
  apellido: string;
  dni: string;
  licencia: string;
  telefono: string | null;
  email: string | null;
}

export interface Vehiculo {
  id: number;
  placa: string;
  marca: string;
  modelo: string;
  anio: number | null;
  capacidadCarga: number;
  tipo: string | null;
}

export interface Ruta {
  id: number;
  codigo: string;
  origen: string;
  destino: string;
  distanciaKm: number;
  tiempoEstimadoHoras: number | null;
}

export interface Entrega {
  id: number;
  numeroOrden: number;
  cliente: string;
  direccion: string;
  ciudad: string;
  pesoKg: number;
  estado: 'PENDIENTE' | 'EN_RUTA' | 'ENTREGADO' | 'RECHAZADO';
  fechaEntrega: string | null;
  observaciones: string;
}

export interface CrearHojaViajeRequest {
  codigo: string;
  choferId: number;
  vehiculoId: number;
  rutaId: number;
  fechaSalida: string;
  fechaLlegadaEstimada: string;
  observaciones?: string;
  estado: string;
}
