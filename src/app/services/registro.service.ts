import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // <--- DEBE DECIR 'root' (A veces por error autocompleta con otra cosa)
})
export class RegistroService {
  private API_URL = 'http://128.0.92.73:3000/api/registro';

  constructor(private http: HttpClient) { }

  addRegistro(datos: any): Observable<any> {
    return this.http.post(this.API_URL, datos);
  }
}