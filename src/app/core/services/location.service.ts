import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import {
  CreateLocationDto,
  Location,
  UpdateLocationDto,
} from '../../models';
import { MockDataStore } from './mock-data.store';

@Injectable({ providedIn: 'root' })
export class LocationService {
  private readonly http = inject(HttpClient);
  private readonly mock = inject(MockDataStore);
  private readonly baseUrl = `${environment.apiUrl}/Locations`;

  getAll(): Observable<Location[]> {
    if (environment.useMockApi) {
      return of(this.mock.locations).pipe(delay(200));
    }
    return this.http.get<Location[]>(this.baseUrl);
  }

  getById(id: number): Observable<Location> {
    if (environment.useMockApi) {
      const loc = this.mock.getLocation(id);
      return loc
        ? of(loc).pipe(delay(150))
        : throwError(() => new Error('Location not found'));
    }
    return this.http.get<Location>(`${this.baseUrl}/${id}`);
  }

  create(dto: CreateLocationDto): Observable<Location> {
    // if (environment.useMockApi) {
    //   return of(this.mock.addLocation(dto.description)).pipe(delay(200));
    // }
    console.log(this.baseUrl)
    return this.http.post<Location>(this.baseUrl, dto);
  }

  update(id: number, dto: UpdateLocationDto): Observable<Location> {
    if (environment.useMockApi) {
      const updated = this.mock.updateLocation(id, dto.description);
      return updated
        ? of(updated).pipe(delay(200))
        : throwError(() => new Error('Location not found'));
    }
    return this.http.put<Location>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    if (environment.useMockApi) {
      const ok = this.mock.deleteLocation(id);
      return ok
        ? of(void 0).pipe(delay(200))
        : throwError(
            () =>
              new Error(
                'Cannot delete location with assigned assets'
              )
          );
    }
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
