import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AssetService } from '../../../core/services/asset.service';
import { LocationService } from '../../../core/services/location.service';
import { StockTakingService } from '../../../core/services/stock-taking.service';
import { Asset, Location, StockTakingWithDetails } from '../../../models';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';

@Component({
  selector: 'app-stock-taking-details',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    RouterLink,
    DateFormatPipe,
  ],
  templateUrl: './stock-taking-details.component.html',
  styleUrl: './stock-taking-details.component.css',
})
export class StockTakingDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly stockTakingService = inject(StockTakingService);
  private readonly assetService = inject(AssetService);
  private readonly locationService = inject(LocationService);

  session: StockTakingWithDetails | null = null;
  locationName = '—';
  rows: { asset: Asset; isFound: boolean }[] = [];

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    forkJoin({
      session: this.stockTakingService.getById(id),
      assets: this.assetService.getAll(),
      locations: this.locationService.getAll(),
    }).subscribe(({ session, assets, locations }) => {
      this.session = session;
      this.locationName =
        locations.find((l) => l.id === session.locationId)?.description ??
        '—';
      this.rows = session.details.map((d) => ({
        asset: assets.find((a) => a.id === d.assetId)!,
        isFound: d.isFound,
      })).filter((r) => r.asset);
    });
  }
}
