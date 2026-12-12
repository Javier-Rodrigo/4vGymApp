import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-botones-formulario',
  styleUrl: './botones-formulario.scss',
  templateUrl: './botones-formulario.html',
})
export class BotonesFormulario {
  aceptar = output<void>();
  cancelar = output<void>();
}
