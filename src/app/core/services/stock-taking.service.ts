import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import {
  CreateStockTakingDto,
  StockTaking,
  StockTakingWithDetails,
} from '../../models';
import { MockDataStore } from './mock-data.store';

@Injectable({ providedIn: 'root' })
export class StockTakingService {
  private readonly http = inject(HttpClient);
  private readonly mock = inject(MockDataStore);
  private readonly baseUrl = `${environment.apiUrl}/StockTakings`;

  getAll(): Observable<StockTaking[]> {
    if (environment.useMockApi) {
      return of(
        [...this.mock.stockTakings].sort(
          (a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()
        )
      ).pipe(delay(200));
    }
    return this.http.get<StockTaking[]>(this.baseUrl);
  }

  getById(id: number): Observable<StockTakingWithDetails> {
    if (environment.useMockApi) {
      const session = this.mock.getStockTaking(id);
      if (!session) {
        return throwError(() => new Error('Stock taking session not found'));
      }
      return of({
        ...session,
        details: this.mock.getDetailsForStockTaking(id),
      }).pipe(delay(150));
    }
    return this.http.get<StockTakingWithDetails>(`${this.baseUrl}/${id}`);
  }

  create(dto: CreateStockTakingDto): Observable<StockTaking> {
    if (environment.useMockApi) {
      const created = this.mock.addStockTaking(dto.locationId, dto.details);
      return of(created).pipe(delay(250));
    }
    return this.http.post<StockTaking>(this.baseUrl, dto);
  }
}
