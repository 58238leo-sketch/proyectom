import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- Herramientas para *ngIf, *ngFor y date
import { VentaService } from '../../services/venta.service'; 

@Component({
  selector: 'app-venta',
  standalone: true,           // <-- Indicamos que no necesita un módulo externo
  imports: [CommonModule],    // <-- Activamos las herramientas en el HTML
  templateUrl: './venta.component.html',
  styleUrls: ['./venta.component.css']
})
export class VentaComponent implements OnInit {
  
  // Aquí guardamos la lista de ventas
  ventas: any[] = [];

  constructor(private ventaService: VentaService) { }

  ngOnInit(): void {
    this.cargarVentas();
  }

  // Carga los datos de la tabla desde la base de datos
  cargarVentas() {
    this.ventaService.getVentas().subscribe({
      next: (data) => this.ventas = data,
      error: (err) => console.error('Error al cargar ventas', err)
    });
  }

  // Modificar un registro
  editarVenta(venta: any) {
    const nuevoIdProducto = prompt(`Editando venta #${venta.id}\nIngresa el nuevo ID del Producto:`, venta.id_producto);
    const nuevoTotal = prompt(`Ingresa el nuevo Total ($):`, venta.total);

    if (nuevoIdProducto && nuevoTotal) {
      const datosActualizados = {
        id_producto: Number(nuevoIdProducto),
        total: Number(nuevoTotal)
      };

      this.ventaService.actualizarVenta(venta.id, datosActualizados).subscribe({
        next: () => {
          alert('¡Venta actualizada con éxito! ✏️');
          this.cargarVentas(); // Recargamos la tabla para ver los cambios
        },
        error: (err) => alert('Error al actualizar. Verifica que el ID de producto exista en la base de datos.')
      });
    }
  }

  // Eliminar un registro
  eliminarVenta(id: number) {
    const confirmar = confirm(`¿Estás seguro de que quieres eliminar la venta #${id}? Esta acción no se puede deshacer. 🗑️`);
    
    if (confirmar) {
      this.ventaService.eliminarVenta(id).subscribe({
        next: () => {
          alert('¡Venta eliminada! 💥');
          this.cargarVentas(); // Recargamos la tabla para que desaparezca
        },
        error: (err) => console.error('Error al eliminar', err)
      });
    }
  }
}