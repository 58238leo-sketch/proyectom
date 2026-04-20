import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmpleadoService } from '../../services/empleado.service';

@Component({
  selector: 'app-empleado',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './empleado.component.html',
  styleUrls: ['./empleado.component.css']
})
export class EmpleadoComponent implements OnInit {
  empleadoForm!: FormGroup;
  listaEmpleados: any[] = [];
  empleadoEnEdicion: any = null;

  constructor(private fb: FormBuilder, private empleadoService: EmpleadoService) {}

  ngOnInit() {
    this.empleadoForm = this.fb.group({
      id: [null, Validators.required],
      nombre: ['', Validators.required],
      departamento: ['', Validators.required], // Escrito tal cual está en tu BD
      nue: [null, Validators.required]
    });
    
    this.cargarEmpleados();
  }

  cargarEmpleados() {
    this.empleadoService.getEmpleados().subscribe({
      next: (data) => this.listaEmpleados = data,
      error: (err) => console.error('Error al cargar empleados', err)
    });
  }

  guardarEmpleado() {
    // 1. Verificamos si falta algún dato
    if (this.empleadoForm.invalid) {
      alert('⚠️ Faltan datos o hay un error en el formulario. Revisa que todos los campos estén llenos.');
      console.log('Estado del formulario:', this.empleadoForm.value);
      return; // Detiene la ejecución aquí
    }

    // 2. Si todo está bien, mostramos qué estamos enviando
    console.log('Enviando datos a Node.js:', this.empleadoForm.value);

    if (this.empleadoEnEdicion) {
      this.empleadoService.updateEmpleado(this.empleadoEnEdicion.id, this.empleadoForm.value).subscribe({
        next: () => {
          alert('¡Empleado actualizado!');
          this.cargarEmpleados();
          this.cancelarEdicion();
        },
        error: (err) => {
          console.error('Error del backend:', err);
          alert('Error al actualizar. Revisa la consola.');
        }
      });
    } else {
      this.empleadoService.addEmpleado(this.empleadoForm.value).subscribe({
        next: () => {
          alert('¡Empleado guardado con éxito!');
          this.cargarEmpleados();
          this.empleadoForm.reset();
        },
        error: (err) => {
          console.error('Error del backend:', err);
          alert('Error al guardar en la Base de Datos. ¿Quizás el ID ya existe? Revisa la consola.');
        }
      });
    }
  }

  editarEmpleado(empleado: any) {
    this.empleadoEnEdicion = empleado;
    this.empleadoForm.patchValue({
      id: empleado.id,
      nombre: empleado.nombre,
      departamento: empleado.departamento,
      nue: empleado.nue
    });
  }

  cancelarEdicion() {
    this.empleadoEnEdicion = null;
    this.empleadoForm.reset();
  }

  eliminarEmpleado(id: number) {
    if (confirm(`¿Seguro que deseas eliminar al empleado con ID: ${id}?`)) {
      this.empleadoService.deleteEmpleado(id).subscribe({
        next: () => this.cargarEmpleados(),
        error: (err) => alert('Error al eliminar')
      });
    }
  }
}