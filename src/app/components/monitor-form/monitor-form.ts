import { Component, input, OnInit, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Monitor } from '../../models/monitor';
import { BotonesFormulario } from '../botones-formulario/botones-formulario';

@Component({
  imports: [ReactiveFormsModule, BotonesFormulario],
  selector: 'app-monitor-form',
  styleUrl: './monitor-form.scss',
  templateUrl: './monitor-form.html',
})
export class MonitorForm implements OnInit {
  // Si llega un monitor, se está editando. Si llega null, se está creando uno nuevo.
  monitor = input<Monitor | null>(null);

  guardar = output<Monitor>();
  cancelar = output<void>();

  monitorForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', Validators.required)
  });

  get name() {
    return this.monitorForm.get('name');
  }

  get email() {
    return this.monitorForm.get('email');
  }

  get phone() {
    return this.monitorForm.get('phone');
  }

  ngOnInit() {
    const monitor = this.monitor();
    if (monitor) {
      this.monitorForm.patchValue({ name: monitor.name, email: monitor.email, phone: monitor.phone });
    }
  }

  enviar() {
    if (this.monitorForm.invalid) {
      this.monitorForm.markAllAsTouched();
      return;
    }

    this.guardar.emit({
      id: this.monitor()?.id,
      name: this.monitorForm.value.name!,
      email: this.monitorForm.value.email!,
      phone: this.monitorForm.value.phone!,
      photo: this.monitor()?.photo ?? ''
    });
  }
}
