import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InventarioService } from '../../services/inventario.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './inventario.component.html',
  styleUrls: ['./inventario.component.css']
})
export class InventarioComponent implements OnInit {
  inventarioForm!: FormGroup;
  listaInventario: any[] = [];
  itemEnEdicion: any = null; 

  constructor(private fb: FormBuilder, private inventarioService: InventarioService) {}

  ngOnInit() {
    this.inventarioForm = this.fb.group({
      id: [null, Validators.required],
      marca: ['', Validators.required],
      color: ['', Validators.required],
      talla: [null, Validators.required],
      unidades: [null, Validators.required],
      precio: [null, Validators.required]
    });
    
    this.cargarInventario();
  }

  cargarInventario() {
    this.inventarioService.getInventario().subscribe({
      next: (data) => this.listaInventario = data,
      error: (err) => console.error('Error al cargar la tabla', err)
    });
  }

  guardarItem() {
    if (this.inventarioForm.invalid) return;

    if (this.itemEnEdicion) {
      this.inventarioService.updateInventario(this.itemEnEdicion.id, this.inventarioForm.value).subscribe({
        next: () => {
          this.cargarInventario();
          this.cancelarEdicion();
        },
        error: (err) => alert('Error al actualizar')
      });
    } else {
      this.inventarioService.addInventario(this.inventarioForm.value).subscribe({
        next: () => {
          this.cargarInventario();
          this.inventarioForm.reset();
        },
        error: (err) => alert('Error al guardar')
      });
    }
  }

  editarItem(item: any) {
    this.itemEnEdicion = item;
    this.inventarioForm.patchValue({
      id: item.id,
      marca: item.marca,
      color: item.color,
      talla: item.talla,
      unidades: item.unidades,
      precio: item.precio
    });
  }

  cancelarEdicion() {
    this.itemEnEdicion = null;
    this.inventarioForm.reset();
  }

  eliminarItem(id: number) {
    if (confirm(`¿Seguro que deseas eliminar el registro con ID: ${id}?`)) {
      this.inventarioService.deleteInventario(id).subscribe({
        next: () => this.cargarInventario(),
        error: (err) => alert('Error al eliminar')
      });
    }
  }
}