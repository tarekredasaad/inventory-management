import { DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AssetService } from '../../core/services/asset.service';
import { LocationService } from '../../core/services/location.service';
import { StockTakingService } from '../../core/services/stock-taking.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatCardModule, MatIconModule, RouterLink, DatePipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  private readonly locations = inject(LocationService);
  private readonly assets = inject(AssetService);
  private readonly stockTakings = inject(StockTakingService);

  locationCount = 0;
  assetCount = 0;
  stockTakingCount = 0;
  recentSessions: { id: number; time: string; locationId: number }[] = [];

  ngOnInit(): void {
    forkJoin({
      locations: this.locations.getAll(),
      assets: this.assets.getAll(),
      sessions: this.stockTakings.getAll(),
    }).subscribe(({ locations, assets, sessions }) => {
      this.locationCount = locations.length;
      this.assetCount = assets.length;
      this.stockTakingCount = sessions.length;
      this.recentSessions = sessions.slice(0, 5);
    });
  }
}
