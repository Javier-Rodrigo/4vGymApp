import { Routes } from '@angular/router';
import { Activities } from './paginas/activities/activities';
import { Monitors } from './paginas/monitors/monitors';

export const routes: Routes = [
  { path: 'actividades', component: Activities },
  { path: 'monitores', component: Monitors },
  { path: '', redirectTo: 'actividades', pathMatch: 'full' }
];
