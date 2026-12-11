import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Monitor } from '../models/monitor';

@Injectable({
  providedIn: 'root'
})
export class MonitorService {

  static readonly urlMonitors = 'http://localhost:3000/monitors';

  constructor(private http: HttpClient) { }

  // GET /monitors
  listarMonitores(): Observable<Monitor[]> {
    return this.http.get<Monitor[]>(MonitorService.urlMonitors);
  }

  // POST /monitors
  anadirMonitor(monitor: Monitor): Observable<Monitor> {
    return this.http.post<Monitor>(MonitorService.urlMonitors, monitor);
  }

  // PUT /monitors/:monitorId
  editarMonitor(monitor: Monitor): Observable<Monitor> {
    return this.http.put<Monitor>(`${MonitorService.urlMonitors}/${monitor.id}`, monitor);
  }

  // DELETE /monitors/:monitorId
  borrarMonitor(id: number): Observable<any> {
    return this.http.delete(`${MonitorService.urlMonitors}/${id}`);
  }

}
