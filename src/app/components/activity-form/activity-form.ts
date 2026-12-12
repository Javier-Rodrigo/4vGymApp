import { Component, input, OnInit, output, signal } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Activity } from '../../models/activity';
import { ActivityType } from '../../models/activity-type';
import { Monitor } from '../../models/monitor';
import { BotonesFormulario } from '../botones-formulario/botones-formulario';

@Component({
  imports: [ReactiveFormsModule, BotonesFormulario],
  selector: 'app-activity-form',
  styleUrl: './activity-form.scss',
  templateUrl: './activity-form.html',
})
export class ActivityForm implements OnInit {
  // Si llega una actividad, se está editando. Si llega null, se está creando una nueva.
  actividad = input<Activity | null>(null);
  tipos = input.required<ActivityType[]>();
  monitores = input.required<Monitor[]>();

  guardar = output<{ activity_type_id: number, monitors_id: number[] }>();
  cancelar = output<void>();

  monitoresRepetidos = signal(false);

  activityForm = new FormGroup({
    tipo: new FormControl<number | null>(null, Validators.required),
    monitores: new FormArray<FormControl<number | null>>([])
  });

  get tipo() {
    return this.activityForm.controls.tipo;
  }

  get monitoresArray() {
    return this.activityForm.controls.monitores;
  }

  ngOnInit() {
    // Cada vez que cambia el tipo, se preparan tantos selects de monitor como pida
    this.tipo.valueChanges.subscribe(idTipo => this.prepararMonitores(idTipo));

    const actividad = this.actividad();
    if (actividad) {
      this.tipo.setValue(actividad.activity_type.id ?? null);
      actividad.monitors.forEach((monitor, i) => this.monitoresArray.at(i)?.setValue(monitor.id ?? null));
    }
  }

  prepararMonitores(idTipo: number | null) {
    const tipo = this.tipos().find(t => t.id == idTipo);
    const numero = tipo ? tipo['number-monitors'] : 0;

    this.monitoresArray.clear();
    for (let i = 0; i < numero; i++) {
      this.monitoresArray.push(new FormControl<number | null>(null, Validators.required));
    }
    this.monitoresRepetidos.set(false);
  }

  enviar() {
    if (this.activityForm.invalid) {
      this.activityForm.markAllAsTouched();
      return;
    }

    const ids = this.monitoresArray.value as number[];
    if (new Set(ids).size !== ids.length) {
      this.monitoresRepetidos.set(true);
      return;
    }

    this.guardar.emit({ activity_type_id: this.tipo.value!, monitors_id: ids });
  }
}
