import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HojaViajeService } from '../../services/hoja-viaje.service';

@Component({
  selector: 'app-hoja-viaje-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './hoja-viaje-form.component.html',
  styleUrl: './hoja-viaje-form.component.css'
})
export class HojaViajeFormComponent implements OnInit {
  hojaViajeForm: FormGroup;
  choferes: any[] = [];
  vehiculos: any[] = [];
  rutas: any[] = [];
  loading = false;
  submitting = false;
  error = '';
  success = false;
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private hojaViajeService: HojaViajeService,
    private router: Router
  ) {
    this.hojaViajeForm = this.fb.group({
      codigo: ['', Validators.required],
      choferId: ['', Validators.required],
      vehiculoId: ['', Validators.required],
      rutaId: ['', Validators.required],
      fechaSalida: ['', Validators.required],
      fechaLlegadaEstimada: ['', Validators.required],
      observaciones: ['']
    });
  }

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.loading = true;

    // Cargar choferes
    this.hojaViajeService.listarChoferes().subscribe({
      next: (data) => this.choferes = data,
      error: (err) => console.error('Error al cargar choferes:', err)
    });

    // Cargar vehículos
    this.hojaViajeService.listarVehiculos().subscribe({
      next: (data) => this.vehiculos = data,
      error: (err) => console.error('Error al cargar vehículos:', err)
    });

    // Cargar rutas
    this.hojaViajeService.listarRutas().subscribe({
      next: (data) => {
        this.rutas = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar rutas:', err);
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.hojaViajeForm.valid) {
      this.submitting = true;
      this.error = '';
      this.success = false;

      const formData = {
        ...this.hojaViajeForm.value,
        estado: 'PENDIENTE'
      };

      this.hojaViajeService.crearHojaViaje(formData).subscribe({
        next: (response) => {
          this.success = true;
          this.successMessage = `Hoja de viaje ${response.codigo} generada correctamente`;
          this.submitting = false;
          
          setTimeout(() => {
            this.router.navigate(['/hojas-viaje']);
          }, 2000);
        },
        error: (err) => {
          this.error = 'Error al generar la hoja de viaje. Verifica los datos e intenta nuevamente.';
          this.submitting = false;
          console.error(err);
        }
      });
    } else {
      // Marcar todos los campos como touched para mostrar errores
      Object.keys(this.hojaViajeForm.controls).forEach(key => {
        this.hojaViajeForm.get(key)?.markAsTouched();
      });
    }
  }

  volver(): void {
    if (this.hojaViajeForm.dirty && !confirm('¿Estás seguro? Los cambios no guardados se perderán.')) {
      return;
    }
    this.router.navigate(['/hojas-viaje']);
  }
}
