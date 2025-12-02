import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HojaViajeService } from '../../services/hoja-viaje.service';
import { HojaViaje } from '../../models/hoja-viaje.model';

@Component({
  selector: 'app-hoja-viaje-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hoja-viaje-detail.component.html',
  styleUrl: './hoja-viaje-detail.component.css'
})
export class HojaViajeDetailComponent implements OnInit {
  hojaViaje: HojaViaje | null = null;
  loading: boolean = false;
  error: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hojaViajeService: HojaViajeService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cargarDetalle(Number(id));
    }
  }

  cargarDetalle(id: number): void {
    this.loading = true;
    this.hojaViajeService.obtenerHojaViaje(id).subscribe({
      next: (data) => {
        this.hojaViaje = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar el detalle de la hoja de viaje';
        this.loading = false;
        console.error(err);
      }
    });
  }

  descargarExcel(): void {
    if (!this.hojaViaje) return;
    
    this.hojaViajeService.descargarExcel(this.hojaViaje.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `hoja-viaje-${this.hojaViaje!.codigo}.xlsx`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('Error al descargar Excel:', err);
        alert('Error al descargar el archivo Excel. Por favor, intente nuevamente.');
      }
    });
  }

  descargarPDF(): void {
    if (!this.hojaViaje) return;
    
    this.hojaViajeService.descargarPDF(this.hojaViaje.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `hoja-viaje-${this.hojaViaje!.codigo}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('Error al descargar PDF:', err);
        alert('Error al descargar el archivo PDF. Por favor, intente nuevamente.');
      }
    });
  }

  cambiarEstado(nuevoEstado: string): void {
    if (!this.hojaViaje) return;

    const mensajes: { [key: string]: string } = {
      'EN_RUTA': '¿Marcar esta hoja de viaje como EN RUTA?',
      'COMPLETADO': '¿Marcar esta hoja de viaje como COMPLETADA?',
      'PENDIENTE': '¿Marcar esta hoja de viaje como PENDIENTE?'
    };

    if (!confirm(mensajes[nuevoEstado] || '¿Cambiar el estado?')) {
      return;
    }

    this.hojaViajeService.cambiarEstado(this.hojaViaje.id, nuevoEstado).subscribe({
      next: (response) => {
        alert('Estado actualizado correctamente');
        this.cargarDetalle(this.hojaViaje!.id);
      },
      error: (err) => {
        console.error('Error al cambiar estado:', err);
        alert('Error al cambiar el estado. Por favor, intente nuevamente.');
      }
    });
  }

  volver(): void {
    this.router.navigate(['/hojas-viaje']);
  }
}
