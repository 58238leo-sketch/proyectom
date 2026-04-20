import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {
  private API_URL = 'http://128.0.92.73:3000/api/empleado';

  constructor(private http: HttpClient) { }

  getEmpleados(): Observable<any> {
    return this.http.get(this.API_URL);
  }

  addEmpleado(empleado: any): Observable<any> {
    return this.http.post(this.API_URL, empleado);
  }

  updateEmpleado(id: number, empleado: any): Observable<any> {
    return this.http.put(`${this.API_URL}/${id}`, empleado);
  }

  deleteEmpleado(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}