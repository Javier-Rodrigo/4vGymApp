import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivityType } from '../models/activity-type';

@Injectable({
  providedIn: 'root'
})
export class ActivityTypeService {

  static readonly urlActivityTypes = 'http://localhost:3000/activity-types';

  constructor(private http: HttpClient) { }

  // GET /activity-types
  listarTiposActividad(): Observable<ActivityType[]> {
    return this.http.get<ActivityType[]>(ActivityTypeService.urlActivityTypes);
  }

}
