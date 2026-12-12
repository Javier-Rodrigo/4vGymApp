import { Component, computed, OnInit, signal } from '@angular/core';
import { Monitor } from '../../models/monitor';
import { MonitorService } from '../../services/monitor-service';
import { Buscador } from '../../components/buscador/buscador';
import { Flechas } from '../../components/flechas/flechas';
import { MonitorCard } from '../../components/monitor-card/monitor-card';
import { Modal } from '../../components/modal/modal';
import { MonitorForm } from '../../components/monitor-form/monitor-form';

@Component({
  imports: [Buscador, Flechas, MonitorCard, Modal, MonitorForm],
  selector: 'app-monitors',
  styleUrl: './monitors.scss',
  templateUrl: './monitors.html',
})
export class Monitors implements OnInit {
  // Cuántas cards se ven a la vez en el carrusel
  static readonly porPagina = 3;

  monitores = signal<Monitor[]>([]);
  busqueda = signal('');
  inicio = signal(0);

  formularioAbierto = signal(false);
  monitorEditando = signal<Monitor | null>(null);

  // Monitores que cumplen la búsqueda por nombre
  filtrados = computed(() =>
    this.monitores().filter(m => m.name.toLowerCase().includes(this.busqueda().toLowerCase()))
  );

  // Los 3 que se ven en el carrusel
  visibles = computed(() => this.filtrados().slice(this.inicio(), this.inicio() + Monitors.porPagina));

  constructor(private monitorService: MonitorService) {}

  ngOnInit() {
    this.listarMonitores();
  }

  private listarMonitores() {
    this.monitorService.listarMonitores().subscribe({
      next: (monitores) => this.monitores.set(monitores),
      error: (error) => console.error('Error al cargar los monitores', error)
    });
  }

  // Buscador
  buscar(texto: string) {
    this.busqueda.set(texto);
    this.inicio.set(0);
  }

  // Carrusel
  anterior() {
    if (this.inicio() > 0) this.inicio.update(i => i - 1);
  }

  siguiente() {
    if (this.inicio() + Monitors.porPagina < this.filtrados().length) this.inicio.update(i => i + 1);
  }

  // Formulario
  abrirNuevo() {
    this.monitorEditando.set(null);
    this.formularioAbierto.set(true);
  }

  abrirEditar(monitor: Monitor) {
    this.monitorEditando.set(monitor);
    this.formularioAbierto.set(true);
  }

  cerrarFormulario() {
    this.formularioAbierto.set(false);
  }

  guardar(monitor: Monitor) {
    if (monitor.id) {
      this.monitorService.editarMonitor(monitor).subscribe({
        next: (editado) => {
          this.monitores.update(lista => lista.map(m => (m.id === editado.id ? editado : m)));
          this.cerrarFormulario();
        },
        error: (error) => alert('No se ha podido editar el monitor: ' + (error.error?.description ?? error.message))
      });
    } else {
      this.monitorService.anadirMonitor(monitor).subscribe({
        next: (nuevo) => {
          this.monitores.update(lista => [...lista, nuevo]);
          this.cerrarFormulario();
        },
        error: (error) => alert('No se ha podido crear el monitor: ' + (error.error?.description ?? error.message))
      });
    }
  }

  // Borrar
  borrar(monitor: Monitor) {
    if (!confirm(`¿Seguro que quieres borrar a ${monitor.name}?`)) return;

    this.monitorService.borrarMonitor(monitor.id!).subscribe({
      next: () => {
        this.monitores.update(lista => lista.filter(m => m.id !== monitor.id));
        // Si al borrar sobra hueco al final, el carrusel retrocede uno
        if (this.inicio() > 0 && this.inicio() + Monitors.porPagina > this.filtrados().length) {
          this.inicio.update(i => i - 1);
        }
      },
      error: (error) => {
        if (error.status === 400) alert(`No se puede borrar a ${monitor.name}: tiene actividades asignadas.`);
        else alert('No se ha podido borrar el monitor: ' + error.message);
      }
    });
  }
}
