import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HojaPreliquidacionService } from '../../services/hoja-preliquidacion.service';
import { HojaViajeService } from '../../services/hoja-viaje.service';
import { HojaViaje } from '../../models/hoja-viaje.model';

@Component({
  selector: 'app-preliquidacion-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './preliquidacion-form.component.html',
  styleUrl: './preliquidacion-form.component.css'
})
export class PreliquidacionFormComponent implements OnInit {
  preliqForm: FormGroup;
  hojasViaje: HojaViaje[] = [];
  total: number = 0;
  submitting: boolean = false;
  error: string = '';
  success: boolean = false;
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private preliquidacionService: HojaPreliquidacionService,
    private hojaViajeService: HojaViajeService,
    private router: Router
  ) {
    this.preliqForm = this.fb.group({
      hojaViajeId: ['', Validators.required],
      combustible: [0, [Validators.required, Validators.min(0)]],
      peajes: [0, [Validators.required, Validators.min(0)]],
      mantenimiento: [0, [Validators.required, Validators.min(0)]],
      otrosGastos: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.cargarHojasViaje();
  }

  cargarHojasViaje(): void {
    this.hojaViajeService.listarHojasViaje().subscribe({
      next: (data) => {
        this.hojasViaje = data.filter(v => v.estado === 'COMPLETADO');
      },
      error: (err) => {
        this.error = 'Error al cargar las hojas de viaje';
        console.error(err);
      }
    });
  }

  calcularTotal(): void {
    const values = this.preliqForm.value;
    this.total = (
      Number(values.combustible) +
      Number(values.peajes) +
      Number(values.mantenimiento) +
      Number(values.otrosGastos)
    );
  }

  onSubmit(): void {
    if (this.preliqForm.valid) {
      this.submitting = true;
      this.error = '';
      this.success = false;

      this.preliquidacionService.crearPreliquidacion(this.preliqForm.value).subscribe({
        next: (response) => {
          this.success = true;
          this.successMessage = `${response.codigo} Generado correctamente`;
          this.submitting = false;
          
          setTimeout(() => {
            this.router.navigate(['/preliquidaciones']);
          }, 2000);
        },
        error: (err) => {
          this.error = 'Error al generar la preliquidación';
          this.submitting = false;
          console.error(err);
        }
      });
    }
  }

  volver(): void {
    this.router.navigate(['/preliquidaciones']);
  }
}
