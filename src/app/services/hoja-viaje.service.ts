import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { HojaViaje, CrearHojaViajeRequest } from '../models/hoja-viaje.model';

interface PaginatedResponse {
  content: HojaViaje[];
  pageable: any;
  totalPages: number;
  totalElements: number;
}

@Injectable({
  providedIn: 'root'
})
export class HojaViajeService {
  private apiUrl = 'http://localhost:8080/api/v1/hojas-viaje';

  constructor(private http: HttpClient) {}

  listarHojasViaje(params?: { codigoViaje?: string; chofer?: string; estado?: string; fechaInicio?: string; fechaFin?: string; page?: number; size?: number }): Observable<HojaViaje[]> {
    let httpParams = new HttpParams();
    if (params?.codigoViaje) httpParams = httpParams.set('codigoViaje', params.codigoViaje);
    if (params?.chofer) httpParams = httpParams.set('chofer', params.chofer);
    if (params?.estado) httpParams = httpParams.set('estado', params.estado);
    if (params?.fechaInicio) httpParams = httpParams.set('fechaInicio', params.fechaInicio);
    if (params?.fechaFin) httpParams = httpParams.set('fechaFin', params.fechaFin);
    httpParams = httpParams.set('page', (params?.page || 0).toString());
    httpParams = httpParams.set('size', (params?.size || 20).toString());

    return this.http.get<PaginatedResponse>(this.apiUrl, { params: httpParams }).pipe(
      map(response => response.content)
    );
  }

  obtenerHojaViaje(id: number): Observable<HojaViaje> {
    return this.http.get<HojaViaje>(`${this.apiUrl}/${id}`);
  }

  crearHojaViaje(data: CrearHojaViajeRequest): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  listarChoferes(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:8080/api/v1/choferes');
  }

  listarVehiculos(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:8080/api/v1/vehiculos');
  }

  listarRutas(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:8080/api/v1/rutas');
  }

  descargarExcel(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/descargar/excel`, { 
      responseType: 'blob',
      observe: 'body'
    });
  }

  descargarPDF(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/descargar/pdf`, { 
      responseType: 'blob',
      observe: 'body'
    });
  }

  actualizarHojaViaje(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  cambiarEstado(id: number, nuevoEstado: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/estado`, { estado: nuevoEstado });
  }
}
