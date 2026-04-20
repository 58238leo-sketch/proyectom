import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- Importante para que funcione el *ngFor
import { ProductoService } from '../../services/producto.service'; // Revisa que esta ruta sea la tuya

@Component({
  selector: 'app-producto',
  standalone: true,          // <-- Lo ponemos como standalone igual que en ventas
  imports: [CommonModule],   // <-- Activamos las herramientas de Angular
  templateUrl: './producto.component.html',
  styleUrls: ['./producto.component.css']
})
export class ProductoComponent implements OnInit {

  // Nuestra lista de productos con imágenes reales
  productos: any[] = [
    { 
      id: 101, 
      marca: 'Nike Air Max', 
      color: 'Rojo/Blanco', 
      talla: 27, 
      precio: 2500, 
      imagen: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 102, 
      marca: 'Adidas Ultraboost', 
      color: 'Negro', 
      talla: 28, 
      precio: 3200, 
      imagen: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 103, 
      marca: 'Vans Old Skool', 
      color: 'Blanco/Negro', 
      talla: 26, 
      precio: 1200, 
      imagen: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 104, 
      marca: 'Puma RS-X', 
      color: 'Multicolor', 
      talla: 27.5, 
      precio: 2100, 
      imagen: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80' 
    }
  ];

  constructor(private productoService: ProductoService) { }

  ngOnInit(): void { }

  // Función para comprar
  realizarCompra(producto: any) {
    const idVentaStr = prompt(`Vas a vender: ${producto.marca} por $${producto.precio}.\n\nPor favor, ingresa un ID (Folio) para esta venta:`);

    if (!idVentaStr) {
      alert('Compra cancelada.');
      return;
    }

    const idVenta = Number(idVentaStr); 

    // Guardamos en la base de datos
    this.productoService.registrarVenta(idVenta, producto.id, producto.precio).subscribe({
      next: (res) => {
        alert(`¡Éxito! 🎉 Venta #${idVenta} registrada correctamente.`);
      },
      error: (err) => {
        console.error('Error del backend:', err);
        alert('Hubo un error al registrar. Revisa si el servidor Node está encendido o si el ID ya existe.');
      }
    });
  }
}