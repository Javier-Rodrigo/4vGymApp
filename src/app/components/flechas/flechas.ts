import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-flechas',
  styleUrl: './flechas.scss',
  templateUrl: './flechas.html',
})
export class Flechas {
  anterior = output<void>();
  siguiente = output<void>();
}
