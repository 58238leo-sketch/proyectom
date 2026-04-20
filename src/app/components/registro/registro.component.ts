import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegistroService } from '../../services/registro.service'; // <--- Volvemos a importar el servicio

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent implements OnInit {
  registroForm!: FormGroup;
  enviado = false;
  datosGuardados: any = null;

  // <--- Inyectamos el servicio de nuevo
  constructor(private fb: FormBuilder, private registroService: RegistroService) {}

  ngOnInit() {
    this.registroForm = this.fb.group({
      id: [null, Validators.required],
      nombre: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      marcaf: ['', Validators.required],
      talla: [null, Validators.required]
    });
  }

  onSubmit() {
    this.enviado = true;
    if (this.registroForm.invalid) return;

    // <--- Ahora sí, enviamos los datos a tu puerto 3005
    this.registroService.addRegistro(this.registroForm.value).subscribe({
      next: (res) => {
        console.log('¡Guardado exitoso en DB!', res);
        this.datosGuardados = this.registroForm.value;
      },
      error: (err) => {
        console.error('Error al guardar:', err);
        alert('Hubo un error al guardar. Revisa que el servidor Node esté encendido.');
      }
    });
  }

  nuevoRegistro() {
    this.datosGuardados = null;
    this.enviado = false;
    this.registroForm.reset();
  }
}