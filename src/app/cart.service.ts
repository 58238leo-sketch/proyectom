import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Lista de Compras (empieza vacía)
  private compras: any[] = [];

  // Datos de tus zapatos (simulados)
  private productos = [
    { id: 1, nombre: 'Nike Air Max', precio: 120, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500' },
    { id: 2, nombre: 'Adidas Ultraboost', precio: 140, img: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500' },
    { id: 3, nombre: 'Puma RS-X', precio: 90, img: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500' },
    { id: 4, nombre: 'Vans Old Skool', precio: 65, img: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500' } // Repetida solo por ejemplo
  ];

  getProductos() {
    return this.productos;
  }

  agregarCompra(producto: any) {
    this.compras.push(producto);
    alert('¡Producto agregado al carrito!');
  }

  getCompras() {
    return this.compras;
  }
}