import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InventarioService {
  private API_URL = 'http://128.0.92.73:3000/api/inventario';

  constructor(private http: HttpClient) { }

  getInventario(): Observable<any> {
    return this.http.get(this.API_URL);
  }

  addInventario(item: any): Observable<any> {
    return this.http.post(this.API_URL, item);
  }

  updateInventario(id: number, item: any): Observable<any> {
    return this.http.put(`${this.API_URL}/${id}`, item);
  }

  deleteInventario(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}