import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../cart.service';

@Component({
  selector: 'app-compra',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './compra.component.html',
  styleUrl: './compra.component.css'
})
export class CompraComponent {
  private cartService = inject(CartService);
  
  // Obtenemos la lista de lo comprado
  misCompras = this.cartService.getCompras();

  // Calcular total (opcional)
  getTotal() {
    return this.misCompras.reduce((acc, item) => acc + item.precio, 0);
  }
}