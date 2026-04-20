import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'; // <-- ESTA LÍNEA ES LA QUE TE FALTABA

@Injectable({ providedIn: 'root' })
export class ProductoService {
  constructor(private http: HttpClient) { }

  // 1. Función para traer los productos a la tienda
  getProductosEnVenta(): Observable<any> { 
    return this.http.get('http://128.0.92.73:3000/api/inventario'); 
  }

  // 2. Función para registrar la venta
  registrarVenta(id_venta: number, id_producto: number, precio: number): Observable<any> {
    const datosVenta = {
      id: id_venta,
      id_producto: id_producto,
      total: precio
    };
    return this.http.post('http://10.34.21.94:3000/api/venta/comprar', datosVenta);
  }
}