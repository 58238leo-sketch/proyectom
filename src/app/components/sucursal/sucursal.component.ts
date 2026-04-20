import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SucursalService } from '../../services/sucursal.service';

@Component({
  selector: 'app-sucursal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './sucursal.component.html',
  styleUrls: ['./sucursal.component.css']
})
export class SucursalComponent implements OnInit {
  sucursalForm!: FormGroup;
  listaSucursales: any[] = [];
  sucursalEnEdicion: any = null;

  constructor(private fb: FormBuilder, private sucursalService: SucursalService) {}

  ngOnInit() {
    this.sucursalForm = this.fb.group({
      id: [null, Validators.required],
      direccion: ['', Validators.required],
      gerente: ['', Validators.required],
      meta: [null, Validators.required]
    });
    
    this.cargarSucursales();
  }

  cargarSucursales() {
    this.sucursalService.getSucursales().subscribe({
      next: (data) => this.listaSucursales = data,
      error: (err) => console.error('Error al cargar sucursales', err)
    });
  }

  guardarSucursal() {
    if (this.sucursalForm.invalid) {
      alert('⚠️ Faltan datos. Revisa que todos los campos estén llenos.');
      return;
    }

    if (this.sucursalEnEdicion) {
      this.sucursalService.updateSucursal(this.sucursalEnEdicion.id, this.sucursalForm.value).subscribe({
        next: () => {
          this.cargarSucursales();
          this.cancelarEdicion();
        },
        error: (err) => alert('Error al actualizar')
      });
    } else {
      this.sucursalService.addSucursal(this.sucursalForm.value).subscribe({
        next: () => {
          this.cargarSucursales();
          this.sucursalForm.reset();
        },
        error: (err) => {
          console.error(err);
          alert('Error al guardar. ¿Quizás el ID ya existe?');
        }
      });
    }
  }

  editarSucursal(sucursal: any) {
    this.sucursalEnEdicion = sucursal;
    this.sucursalForm.patchValue({
      id: sucursal.id,
      direccion: sucursal.direccion,
      gerente: sucursal.gerente,
      meta: sucursal.meta
    });
  }

  cancelarEdicion() {
    this.sucursalEnEdicion = null;
    this.sucursalForm.reset();
  }

  eliminarSucursal(id: number) {
    if (confirm(`¿Seguro que deseas eliminar la sucursal con ID: ${id}?`)) {
      this.sucursalService.deleteSucursal(id).subscribe({
        next: () => this.cargarSucursales(),
        error: (err) => alert('Error al eliminar')
      });
    }
  }
}