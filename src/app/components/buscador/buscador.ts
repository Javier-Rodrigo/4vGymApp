import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-buscador',
  styleUrl: './buscador.scss',
  templateUrl: './buscador.html',
})
export class Buscador {
  buscar = output<string>();
}
