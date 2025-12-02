import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HojaPreliquidacionService } from '../../services/hoja-preliquidacion.service';
import { HojaPreliquidacion } from '../../models/hoja-preliquidacion.model';

@Component({
  selector: 'app-preliquidacion-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './preliquidacion-list.component.html',
  styleUrl: './preliquidacion-list.component.css'
})
export class PreliquidacionListComponent implements OnInit {
  preliquidaciones: HojaPreliquidacion[] = [];
  filtros = {
    codigo: '',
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
    private preliquidacionService: HojaPreliquidacionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarPreliquidaciones();
  }

  cargarPreliquidaciones(): void {
    this.loading = true;
    this.error = '';

    const params = {
      ...this.filtros,
      page: this.paginaActual,
      size: this.tamanioPagina
    };

    this.preliquidacionService.listarPreliquidaciones(params).subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.preliquidaciones = response;
          this.totalElementos = response.length;
          this.totalPaginas = 1;
        } else {
          this.preliquidaciones = response.content || [];
          this.totalPaginas = response.totalPages || 1;
          this.totalElementos = response.totalElements || 0;
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar preliquidaciones:', err);
        if (err.status === 0) {
          this.error = 'No se puede conectar al servidor. Verifica que el backend esté corriendo.';
        } else if (err.status === 500) {
          this.error = 'Error en el servidor. Es posible que no haya datos disponibles.';
          this.preliquidaciones = [];
        } else {
          this.error = 'Error al cargar las preliquidaciones';
        }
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
    this.cargarPreliquidaciones();
  }

  limpiarFiltros(): void {
    this.filtros = {
      codigo: '',
      fechaInicio: '',
      fechaFin: ''
    };
    this.buscar();
  }

  cambiarPagina(nuevaPagina: number): void {
    if (nuevaPagina >= 0 && nuevaPagina < this.totalPaginas) {
      this.paginaActual = nuevaPagina;
      this.cargarPreliquidaciones();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  verDetalles(id: number): void {
    this.router.navigate(['/preliquidaciones', id]);
  }

  generarNueva(): void {
    this.router.navigate(['/preliquidaciones/nueva']);
  }

  descargarExcel(id: number, event?: Event): void {
    if (event) event.stopPropagation();
    
    const preliq = this.preliquidaciones.find(p => p.id === id);
    
    this.preliquidacionService.descargarExcel(id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `preliquidacion-${preliq?.codigo || id}.xlsx`;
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

  descargarPDF(id: number, event?: Event): void {
    if (event) event.stopPropagation();
    
    const preliq = this.preliquidaciones.find(p => p.id === id);
    
    this.preliquidacionService.descargarPDF(id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `preliquidacion-${preliq?.codigo || id}.pdf`;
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
}
