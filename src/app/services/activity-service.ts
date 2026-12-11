import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Activity } from '../models/activity';
import { ActivityNew } from '../models/activity-new';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {

  static readonly urlActivities = 'http://localhost:3000/activities';

  constructor(private http: HttpClient) { }

  listarActividades(fecha: string): Observable<Activity[]> {
    return this.http.get<Activity[]>(ActivityService.urlActivities, { params: { date: fecha } });
  }

  anadirActividad(actividad: ActivityNew): Observable<Activity> {
    return this.http.post<Activity>(ActivityService.urlActivities, actividad);
  }

  editarActividad(id: number, actividad: ActivityNew): Observable<Activity> {
    return this.http.put<Activity>(`${ActivityService.urlActivities}/${id}`, actividad);
  }

  borrarActividad(id: number): Observable<any> {
    return this.http.delete(`${ActivityService.urlActivities}/${id}`);
  }

}
