import { Component, computed, OnInit, signal } from '@angular/core';
import { Activity } from '../../models/activity';
import { ActivityNew } from '../../models/activity-new';
import { ActivityType } from '../../models/activity-type';
import { Franja } from '../../models/franja';
import { Monitor } from '../../models/monitor';
import { ActivityService } from '../../services/activity-service';
import { ActivityTypeService } from '../../services/activity-type-service';
import { MonitorService } from '../../services/monitor-service';
import { Flechas } from '../../components/flechas/flechas';
import { ActivityCard } from '../../components/activity-card/activity-card';
import { Modal } from '../../components/modal/modal';
import { ActivityForm } from '../../components/activity-form/activity-form';

const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio',
  'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

// Pone un 0 delante si hace falta: 7 -> "07"
function dosCifras(numero: number): string {
  return numero.toString().padStart(2, '0');
}

@Component({
  imports: [Flechas, ActivityCard, Modal, ActivityForm],
  selector: 'app-activities',
  styleUrl: './activities.scss',
  templateUrl: './activities.html',
})
export class Activities implements OnInit {
  // Los 3 bloques de cada día, siempre fijos
  static readonly franjas: Franja[] = [
    { inicio: '10:00', fin: '11:30' },
    { inicio: '13:30', fin: '15:00' },
    { inicio: '17:30', fin: '19:00' }
  ];

  fecha = signal(new Date());
  actividades = signal<Activity[]>([]);
  tipos = signal<ActivityType[]>([]);
  monitores = signal<Monitor[]>([]);

  formularioAbierto = signal(false);
  franjaElegida = signal<Franja | null>(null);
  actividadEditando = signal<Activity | null>(null);

  // "7 Diciembre 2026"
  fechaTexto = computed(() => {
    const f = this.fecha();
    return `${f.getDate()} ${MESES[f.getMonth()]} ${f.getFullYear()}`;
  });

  // "2026-12-07", el formato del <input type="date">
  fechaInput = computed(() => this.fechaIso(this.fecha()));

  // Cada franja con su actividad, o null si está libre
  bloques = computed(() =>
    Activities.franjas.map(franja => ({
      franja: franja,
      actividad: this.actividades().find(a => this.hora(a.date_start) === franja.inicio) ?? null
    }))
  );

  constructor(
    private activityService: ActivityService,
    private activityTypeService: ActivityTypeService,
    private monitorService: MonitorService
  ) {}

  ngOnInit() {
    this.listarActividades();
    this.activityTypeService.listarTiposActividad().subscribe({
      next: (tipos) => this.tipos.set(tipos),
      error: (error) => console.error('Error al cargar los tipos de actividad', error)
    });
    this.monitorService.listarMonitores().subscribe({
      next: (monitores) => this.monitores.set(monitores),
      error: (error) => console.error('Error al cargar los monitores', error)
    });
  }

  private listarActividades() {
    this.activityService.listarActividades(this.fechaApi(this.fecha())).subscribe({
      next: (actividades) => this.actividades.set(actividades),
      error: (error) => console.error('Error al cargar las actividades', error)
    });
  }

  // Cambiar de día
  cambiarDia(dias: number) {
    const nueva = new Date(this.fecha());
    nueva.setDate(nueva.getDate() + dias);
    this.fecha.set(nueva);
    this.listarActividades();
  }

  elegirFecha(valor: string) {
    if (!valor) return;
    const [anio, mes, dia] = valor.split('-').map(Number);
    this.fecha.set(new Date(anio, mes - 1, dia));
    this.listarActividades();
  }

  // Formulario
  abrirNueva(franja: Franja) {
    this.franjaElegida.set(franja);
    this.actividadEditando.set(null);
    this.formularioAbierto.set(true);
  }

  abrirEditar(franja: Franja, actividad: Activity) {
    this.franjaElegida.set(franja);
    this.actividadEditando.set(actividad);
    this.formularioAbierto.set(true);
  }

  cerrarFormulario() {
    this.formularioAbierto.set(false);
  }

  guardar(datos: { activity_type_id: number, monitors_id: number[] }) {
    const franja = this.franjaElegida()!;
    const nueva: ActivityNew = {
      activity_type_id: datos.activity_type_id,
      monitors_id: datos.monitors_id,
      date_start: this.fechaHoraIso(this.fecha(), franja.inicio),
      date_end: this.fechaHoraIso(this.fecha(), franja.fin)
    };

    const editando = this.actividadEditando();
    if (editando) {
      this.activityService.editarActividad(editando.id!, nueva).subscribe({
        next: (editada) => {
          this.actividades.update(lista => lista.map(a => (a.id === editada.id ? editada : a)));
          this.cerrarFormulario();
        },
        error: (error) => alert('No se ha podido editar la actividad: ' + (error.error?.description ?? error.message))
      });
    } else {
      this.activityService.anadirActividad(nueva).subscribe({
        next: (creada) => {
          this.actividades.update(lista => [...lista, creada]);
          this.cerrarFormulario();
        },
        error: (error) => alert('No se ha podido crear la actividad: ' + (error.error?.description ?? error.message))
      });
    }
  }

  // Borrar
  borrar(actividad: Activity) {
    if (!confirm(`¿Seguro que quieres borrar la actividad de ${actividad.activity_type.name}?`)) return;

    this.activityService.borrarActividad(actividad.id!).subscribe({
      next: () => this.actividades.update(lista => lista.filter(a => a.id !== actividad.id)),
      error: (error) => alert('No se ha podido borrar la actividad: ' + error.message)
    });
  }

  // Fechas

  // "2026-12-07T10:00:00+01:00" -> "10:00"
  private hora(fechaHora: string): string {
    const f = new Date(fechaHora);
    return `${dosCifras(f.getHours())}:${dosCifras(f.getMinutes())}`;
  }

  // Date -> "07-12-2026", el formato que pide la API
  private fechaApi(f: Date): string {
    return `${dosCifras(f.getDate())}-${dosCifras(f.getMonth() + 1)}-${f.getFullYear()}`;
  }

  // Date -> "2026-12-07"
  private fechaIso(f: Date): string {
    return `${f.getFullYear()}-${dosCifras(f.getMonth() + 1)}-${dosCifras(f.getDate())}`;
  }

  // Date + "10:00" -> "2026-12-07T10:00:00+01:00", con la zona horaria del navegador
  private fechaHoraIso(f: Date, hora: string): string {
    const minutos = -f.getTimezoneOffset();
    const signo = minutos >= 0 ? '+' : '-';
    const zona = `${signo}${dosCifras(Math.floor(Math.abs(minutos) / 60))}:${dosCifras(Math.abs(minutos) % 60)}`;
    return `${this.fechaIso(f)}T${hora}:00${zona}`;
  }
}
