import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SucursalService {
  private API_URL = 'http://128.0.92.73:3000/api/sucursal';

  constructor(private http: HttpClient) { }

  getSucursales(): Observable<any> {
    return this.http.get(this.API_URL);
  }

  addSucursal(sucursal: any): Observable<any> {
    return this.http.post(this.API_URL, sucursal);
  }

  updateSucursal(id: number, sucursal: any): Observable<any> {
    return this.http.put(`${this.API_URL}/${id}`, sucursal);
  }

  deleteSucursal(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}