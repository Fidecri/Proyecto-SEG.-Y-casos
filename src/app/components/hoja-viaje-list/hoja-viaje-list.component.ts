import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HojaViajeService } from '../../services/hoja-viaje.service';
import { HojaViaje } from '../../models/hoja-viaje.model';

@Component({
  selector: 'app-hoja-viaje-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hoja-viaje-list.component.html',
  styleUrl: './hoja-viaje-list.component.css'
})
export class HojaViajeListComponent implements OnInit {
  hojasViaje: HojaViaje[] = [];
  filtros = {
    codigoViaje: '',
    chofer: '',
    estado: '',
    fechaInicio: '',
    fechaFin: ''
  };
  paginaActual = 0;
  tamanioPagina = 10;
  totalPaginas = 0;
  totalElementos = 0;
  loading: boolean = false;
  error: string = '';
  searchTimeout: any;

  constructor(
    private hojaViajeService: HojaViajeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarHojasViaje();
  }

  cargarHojasViaje(): void {
    this.loading = true;
    this.error = '';
    
    const params = {
      ...this.filtros,
      page: this.paginaActual,
      size: this.tamanioPagina
    };

    this.hojaViajeService.listarHojasViaje(params).subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.hojasViaje = response;
          this.totalElementos = response.length;
          this.totalPaginas = 1;
        } else {
          this.hojasViaje = response.content || [];
          this.totalPaginas = response.totalPages || 1;
          this.totalElementos = response.totalElements || 0;
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar hojas de viaje:', err);
        this.error = 'Error al cargar las hojas de viaje';
        this.loading = false;
      }
    });
  }

  buscarConDebounce(): void {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.buscar();
    }, 500);
  }

  buscar(): void {
    this.paginaActual = 0;
    this.cargarHojasViaje();
  }

  limpiarFiltros(): void {
    this.filtros = {
      codigoViaje: '',
      chofer: '',
      estado: '',
      fechaInicio: '',
      fechaFin: ''
    };
    this.buscar();
  }

  cambiarPagina(nuevaPagina: number): void {
    if (nuevaPagina >= 0 && nuevaPagina < this.totalPaginas) {
      this.paginaActual = nuevaPagina;
      this.cargarHojasViaje();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  verDetalles(id: number): void {
    this.router.navigate(['/hojas-viaje', id]);
  }

  generarNuevaHoja(): void {
    this.router.navigate(['/hojas-viaje/nueva']);
  }

  cambiarEstado(viaje: HojaViaje, nuevoEstado: string, event: Event): void {
    event.stopPropagation();
    
    const mensajes: { [key: string]: string } = {
      'EN_RUTA': `¿Marcar ${viaje.codigo} como EN RUTA?`,
      'COMPLETADO': `¿Marcar ${viaje.codigo} como COMPLETADA?`,
      'PENDIENTE': `¿Marcar ${viaje.codigo} como PENDIENTE?`
    };

    if (!confirm(mensajes[nuevoEstado] || '¿Cambiar el estado?')) {
      return;
    }

    this.hojaViajeService.cambiarEstado(viaje.id, nuevoEstado).subscribe({
      next: () => {
        this.cargarHojasViaje();
      },
      error: (err) => {
        console.error('Error al cambiar estado:', err);
        alert('Error al cambiar el estado. Por favor, intente nuevamente.');
      }
    });
  }
}
