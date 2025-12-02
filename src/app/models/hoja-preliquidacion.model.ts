export interface HojaPreliquidacion {
  id: number;
  codigo: string;
  fechaEmision: string;
  hojaViaje: HojaViajeResumen;
  costos: CostosViaje;
  observaciones: string;
}

export interface HojaViajeResumen {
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
}

export interface CostosViaje {
  combustible: number;
  peajes: number;
  mantenimiento: number;
  otrosGastos: number;
  total: number;
}

export interface CrearPreliquidacionRequest {
  hojaViajeId: number;
  combustible: number;
  peajes: number;
  mantenimiento: number;
  otrosGastos: number;
}
