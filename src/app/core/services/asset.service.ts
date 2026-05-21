import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Asset, CreateAssetDto, UpdateAssetDto } from '../../models';
import { MockDataStore } from './mock-data.store';

@Injectable({ providedIn: 'root' })
export class AssetService {
  private readonly http = inject(HttpClient);
  private readonly mock = inject(MockDataStore);
  private readonly baseUrl = `${environment.apiUrl}/assets`;

  getAll(): Observable<Asset[]> {
    if (environment.useMockApi) {
      return of(this.mock.assets).pipe(delay(200));
    }
    return this.http.get<Asset[]>(this.baseUrl);
  }

  getByLocation(locationId: number): Observable<Asset[]> {
    if (environment.useMockApi) {
      return of(
        this.mock.assets.filter((a) => a.locationId === locationId)
      ).pipe(delay(150));
    }
    return this.http.get<Asset[]>(`${this.baseUrl}?locationId=${locationId}`);
  }

  getById(id: number): Observable<Asset> {
    if (environment.useMockApi) {
      const asset = this.mock.getAsset(id);
      return asset
        ? of(asset).pipe(delay(150))
        : throwError(() => new Error('Asset not found'));
    }
    return this.http.get<Asset>(`${this.baseUrl}/${id}`);
  }

  create(dto: CreateAssetDto): Observable<Asset> {
    if (environment.useMockApi) {
      if (!this.mock.isTagUnique(dto.tag)) {
        return throwError(() => new Error('Tag must be unique'));
      }
      return of(this.mock.addAsset(dto)).pipe(delay(200));
    }
    return this.http.post<Asset>(this.baseUrl, dto);
  }

  update(id: number, dto: UpdateAssetDto): Observable<Asset> {
    if (environment.useMockApi) {
      if (!this.mock.isTagUnique(dto.tag, id)) {
        return throwError(() => new Error('Tag must be unique'));
      }
      const updated = this.mock.updateAsset(id, dto);
      return updated
        ? of(updated).pipe(delay(200))
        : throwError(() => new Error('Asset not found'));
    }
    return this.http.put<Asset>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    if (environment.useMockApi) {
      this.mock.deleteAsset(id);
      return of(void 0).pipe(delay(200));
    }
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
