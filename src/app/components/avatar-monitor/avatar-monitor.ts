import { Component, input } from '@angular/core';
import { Monitor } from '../../models/monitor';

@Component({
  imports: [],
  selector: 'app-avatar-monitor',
  styleUrl: './avatar-monitor.scss',
  templateUrl: './avatar-monitor.html',
})
export class AvatarMonitor {
  monitor = input.required<Monitor>();
}
