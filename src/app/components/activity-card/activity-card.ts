import { Component, input, output } from '@angular/core';
import { Activity } from '../../models/activity';
import { Franja } from '../../models/franja';
import { AvatarMonitor } from '../avatar-monitor/avatar-monitor';

@Component({
  imports: [AvatarMonitor],
  selector: 'app-activity-card',
  styleUrl: './activity-card.scss',
  templateUrl: './activity-card.html',
})
export class ActivityCard {
  franja = input.required<Franja>();
  // Si no hay actividad, el bloque está libre (FREE)
  actividad = input<Activity | null>(null);

  crear = output<void>();
  editar = output<void>();
  borrar = output<void>();

  icono(tipo: string): string {
    switch (tipo) {
      case 'Spinning': return 'directions_bike';
      case 'BodyPump': return 'fitness_center';
      case 'Pilates': return 'self_improvement';
      case 'Zumba': return 'music_note';
      default: return 'sports_gymnastics';
    }
  }
}
