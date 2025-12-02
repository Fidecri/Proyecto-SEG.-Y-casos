import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { HojaPreliquidacion, CrearPreliquidacionRequest } from '../models/hoja-preliquidacion.model';

interface PaginatedResponse {
  content: HojaPreliquidacion[];
  totalPages: number;
  totalElements: number;
}

@Injectable({
  providedIn: 'root'
})
export class HojaPreliquidacionService {
  private apiUrl = 'http://localhost:8080/api/v1/preliquidaciones';

  constructor(private http: HttpClient) {}

  listarPreliquidaciones(params?: { codigoHojaViaje?: string; fechaInicio?: string; fechaFin?: string; page?: number; size?: number }): Observable<HojaPreliquidacion[]> {
    let httpParams = new HttpParams();
    if (params?.codigoHojaViaje) httpParams = httpParams.set('codigoHojaViaje', params.codigoHojaViaje);
    if (params?.fechaInicio) httpParams = httpParams.set('fechaInicio', params.fechaInicio);
    if (params?.fechaFin) httpParams = httpParams.set('fechaFin', params.fechaFin);
    httpParams = httpParams.set('page', (params?.page || 0).toString());
    httpParams = httpParams.set('size', (params?.size || 20).toString());

    return this.http.get<PaginatedResponse>(this.apiUrl, { params: httpParams }).pipe(
      map(response => response.content)
    );
  }

  obtenerPreliquidacion(id: number): Observable<HojaPreliquidacion> {
    return this.http.get<HojaPreliquidacion>(`${this.apiUrl}/${id}`);
  }

  crearPreliquidacion(data: CrearPreliquidacionRequest): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  actualizarPreliquidacion(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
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
}
