import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { InventoryReport, ReportAssetItem } from '../../models';
import { AssetService } from './asset.service';
import { LocationService } from './location.service';
import { StockTakingService } from './stock-taking.service';
import { Asset, StockTakingDetail } from '../../models';

@Injectable({ providedIn: 'root' })
export class ReportService {
  private readonly http = inject(HttpClient);
  private readonly stockTakingService = inject(StockTakingService);
  private readonly assetService = inject(AssetService);
  private readonly locationService = inject(LocationService);

  getReport(stockTakingId: number): Observable<InventoryReport> {
    if (environment.useMockApi) {
      return this.buildReportLocally(stockTakingId).pipe(delay(250));
    }
    return this.http.get<InventoryReport>(
      `${environment.apiUrl}/StockTakings/${stockTakingId}/report`
    );
  }

  private buildReportLocally(
    stockTakingId: number
  ): Observable<InventoryReport> {
    return forkJoin({
      session: this.stockTakingService.getById(stockTakingId),
      assets: this.assetService.getAll(),
      locations: this.locationService.getAll(),
    }).pipe(
      map(({ session, assets, locations }) => {
        const location = locations.find((l) => l.id === session.locationId);
        const locationName = location?.description ?? 'Unknown';
        const locMap = new Map(locations.map((l) => [l.id, l.description]));

        const expectedAtLocation = assets.filter(
          (a) => a.locationId === session.locationId
        );
        const detailMap = new Map(
          session.details.map((d) => [d.assetId, d.isFound])
        );

        const toItem = (a: Asset): ReportAssetItem => ({
          id: a.id,
          description: a.description,
          tag: a.tag,
          expectedLocation: locMap.get(a.locationId),
          actualLocation: locationName,
        });

        const foundInCorrectLocation: ReportAssetItem[] = [];
        const missingAssets: ReportAssetItem[] = [];
        const unexpectedAssets: ReportAssetItem[] = [];
        const assetsFromOtherLocations: ReportAssetItem[] = [];

        for (const asset of expectedAtLocation) {
          const isFound = detailMap.get(asset.id) ?? false;
          const item = toItem(asset);
          if (isFound) {
            foundInCorrectLocation.push(item);
          } else {
            missingAssets.push(item);
          }
        }

        for (const detail of session.details) {
          const asset = assets.find((a) => a.id === detail.assetId);
          if (!asset || !detail.isFound) continue;

          if (asset.locationId !== session.locationId) {
            assetsFromOtherLocations.push({
              ...toItem(asset),
              expectedLocation: locMap.get(asset.locationId),
              actualLocation: locationName,
            });
          } else if (
            !expectedAtLocation.some((e) => e.id === asset.id)
          ) {
            unexpectedAssets.push(toItem(asset));
          }
        }

        return {
          stockTakingId,
          locationName,
          sessionTime: session.time,
          foundInCorrectLocation,
          missingAssets,
          unexpectedAssets,
          assetsFromOtherLocations,
        };
      })
    );
  }
}
