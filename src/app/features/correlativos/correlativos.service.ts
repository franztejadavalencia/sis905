import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CrearDocumentoCorrelativoDto {
  id_gestion: number;
  id_unidad_organizacional: number;
  id_tipo_documento: number;
  correlativo: string;
  sintesis: string;
  id_usuario: number;
}

@Injectable({
  providedIn: 'root',
})
export class CorrelativosService {
  private readonly baseUrl = '/api/correlativos';

  constructor(private http: HttpClient) {}

  crearDocumento(dto: CrearDocumentoCorrelativoDto): Observable<any> {
    return this.http.post(`${this.baseUrl}/documento`, dto);
  }

  listarDocumentos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/documentos`);
  }
}
