import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class VentaService {
  private apiUrl = 'http://128.0.92.73:3000/api'; // Ajusta tu puerto si es diferente

  constructor(private http: HttpClient) { }

  getVentas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/ventas`);
  }

  actualizarVenta(id: number, datosVenta: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/venta/${id}`, datosVenta);
  }

  eliminarVenta(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/venta/${id}`);
  }
}